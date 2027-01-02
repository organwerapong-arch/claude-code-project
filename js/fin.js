/* Accounting: today, checklists, income, expenses, bills, approvals, reports, documents and settings.
   These records are private. They are fetched through finCall(), and what comes back is already cut down to what this
   person may see: accounting and the owner get everything, managers get the checklists, nobody else gets anything.
   Every figure and every rule comes from js/fin-core.js. */
const FIN = {};           /* what this device has loaded, by place: { m, set, C, r, rev, open, bal, year } */
const FV0 = { tab: 'now', ck: 'd', ym: '', d: '', bt: 'ap', af: '', rep: 'month', rd: '', y: '', cat: '', dq: '', sf: null, dr: {}, err: '', going: 0, all: 0 }, FV = { ...FV0 };
const FTABS = ['now', 'ck', 'day', 'exp', 'bill', 'ask', 'rep', 'docs', 'set'], FVIEW = {};
const fF = p => FIN[p || ST.prop] || { m: new Map(), set: {}, C: FINC.conf(), r: {}, open: {} };
const fC = () => fF().C, fOwn = () => !!fF().r.own, fk = (g, id) => g + '/' + ST.prop + '_' + id, fget = k => fF().m.get(k) || null;
const flist = (g, p) => { const out = []; fF(p).m.forEach((v, k) => { if (k.startsWith(g + '/')) out.push({ id: FINC.tail(k), ...v }); }); return out; };
const fLive = (g, p) => flist(g, p).filter(x => x.st !== 'void');
const fYm = () => FV.ym || today().slice(0, 7), fA = ym => HRC.addM(ym || fYm(), -1) + '-01', inYm = (d, ym) => String(d || '').slice(0, 7) === (ym || fYm());
const fShut = ym => (fget(fk('close', String(ym).slice(0, 7))) || {}).st === 'ok';
const fLines = (g, all) => fC()[g].filter(x => (all || !x.off) && (!x.only || x.only === ST.prop)), fCat = (g, k) => { const x = fC()[g].find(y => y.k === k); return x ? L(x.n) : k; };
const mny = n => (+n || 0).toLocaleString('en-US', { maximumFractionDigits: 2 }), curN = c => c === 'LAK' || !c ? tr('kip') : c, amtOf = v => mny(v.amt) + ' ' + curN(v.cur), minus = n => (n < 0 ? '−' : '') + money(Math.abs(n)), plus = n => n > 0 ? '+' + money(n) : minus(n);
/** An amount as typed. Empty is 0, something that is not a number is null. */
const fNum = s => { s = String(s ?? '').trim(); return s ? num(s.replace(/[,\s](?=\d{3}\b)/g, '')) : 0; };
/** The rates of the last day that has any. */
const fRates = () => flist('day').filter(x => Object.keys(x.rate || {}).length).sort((a, b) => a.d.localeCompare(b.d)).reduce((o, x) => ({ ...o, ...x.rate }), {});

/* ---------- to and from the private records ---------- */
const finCall = (a, q) => GS ? Sync.call('apiFin', { t: Sync.tok, a, ...q }) : finDemo(a, q || {});
function finTake(p, r) {
  const F = FIN[p] = FIN[p] || { m: new Map(), set: {}, C: FINC.conf(), r: {}, rev: 0, open: {}, bal: null, year: {} };
  (r.rows || []).forEach(([k, v]) => { F.m.set(k, v); Object.keys(F.open).forEach(a => { if (!r.open && /^(day|exp|mv)/.test(k) && v.d < a) delete F.open[a]; }); });
  if (r.set) { F.set = r.set; F.C = FINC.conf(r.set); if (!r.open) F.open = {}; } if (r.r) F.r = r.r; if (r.open) Object.assign(F.open, r.open); if (r.bal) F.bal = r.bal; if (r.rev) { if (r.rev !== F.rev) F.year = {}; F.rev = r.rev; } return F;
}
const finForget = () => { PK.forEach(p => { delete FIN[p]; }); Object.assign(FV, FV0, { dr: {} }); };
const finMay = () => !!ST.user && (isFin() || can('mgr'));
async function finLoad(p, ym, quiet) {
  const F = FIN[p], who = ST.user && ST.user.id;
  try { const r = await finCall('load', { p, ym, since: quiet && F ? F.rev : undefined }); if ((ST.user && ST.user.id) !== who || r.same) return false; if (quiet && F) F.open = {}; finTake(p, r); return true; }
  catch (e) { if (!quiet) FV.err = e.code || 'NET'; return false; }
}
const finNew = x => { if (x && ST.user) { Sync.stale = true; Sync.refresh(); } };
const finWarm = () => { const p = ST.prop; if (finMay() && !FIN[p]) finLoad(p, undefined, 1).then(finNew); };
const finPoll = () => { if (finMay() && FIN[ST.prop] && !HBUSY) finLoad(ST.prop, FV.ym || undefined, 1).then(finNew); };
Object.assign(HERR, { SHUT: 'feShut', LIMIT: 'feLimit', OVER: 'feOver', ASK: 'feAsk', BILL: 'feBill', DONE: 'feDone', DAY: 'feDay', OLD: 'feOld', OWNER: 'feOwner', PAID: 'fePaid', DUP: 'feDup' });
/** Saves records: [[key, whole new value], …]. Only what changed is sent. */
async function finSave(list, msg) {
  const p = ST.prop, F = FIN[p], ops = list.map(([k, v]) => [k, diffOp(k, F.m.has(k) ? JSON.stringify(F.m.get(k)) : k === 'set/main' ? JSON.stringify(F.set) : undefined, JSON.stringify(v), true)]).filter(x => x[1]);
  return hrDo(async () => { if (ops.length) { const r = await finCall('save', { p, ops }); finTake(p, r); if (r.bad.length) throw Object.assign(new Error(), { code: (r.why || {})[r.bad[0]] || 'DENIED' }); } if (msg !== '') toast(tr(msg || 'saved'), 'ok'); });
}
/** The id of the record on the form. It stays the same when Save is pressed again after a lost connection, so nothing is recorded twice. */
const fNew = () => DL.id || (DL.nid = DL.nid || uid());
const fDone = async (list, msg) => { if (await finSave(list, msg)) { closeDlg(); redraw(); return true; } return false; };

/* ---------- page ---------- */
const fHead = more => `<div class="ph"><h1>${t(isFin() ? 'fnT' : 'tab_finCk')}</h1>${more || ''}</div>`;
VIEW.fin = () => {
  const p = ST.prop, F = FIN[p];
  if (!F || F.r.fin && !F.open[fA()]) {
    if (!FV.err) { if (!FV.going) { FV.going = 1; finLoad(p, fYm()).then(() => { FV.going = 0; if (ST.user && ST.tab === 'fin') redraw(); }); } return `<div class="w pg">${fHead()}<p class="empty" role="status">${ic('refresh')}<span>${t('loading')}</span></p></div>`; }
    const e = FV.err; return `<div class="w pg">${fHead()}<p class="tip bad">${ic('wifi-off')}<span>${esc(hrWhy({ code: e }))}</span>${btn('finAgain', '', ic('refresh') + t('tryAgain'), 'btn')}</p></div>`;
  }
  if (!F.r.fin) return `<div class="w pg">${fHead()}<p class="tip">${ic('eye')}<span>${t('fkMgrS')}</span></p>${FVIEW.ck()}</div>`;
  const n = fBadge(); return `<div class="w pg">${fHead()}<div class="chips scroll" role="group" aria-label="${t('tab_fin')}">${FTABS.map(k => btn('finTab', k, t('ft_' + k) + (k === (fOwn() ? 'ask' : 'now') && n ? `<i class="bn">${n}</i>` : ''), 'chip', `aria-pressed="${k === FV.tab}"`)).join('')}</div>${FVIEW[FV.tab]()}</div>`;
};
A.finAgain = () => { FV.err = ''; FV.going = 0; delete FIN[ST.prop]; redraw(); };
A.finTab = k => { FV.tab = k; FV.sf = null; redraw(); document.querySelector('.chips [aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' }); };
A.finCk = k => { FV.tab = 'ck'; FV.d = ''; FV.ck = k[0]; redraw(); scrollTo(0, 0); };
A.finGo = x => { const [k, v] = String(x || 'now').split('|'); FV.tab = k; if (k === 'bill' && v) FV.bt = v; if (k === 'ask') FV.af = ''; if (k === 'ck') { FV.d = v || ''; FV.ck = 'd'; } A.go('fin'); };
const fNav = () => { const ym = fYm(); return `<div class="mnav">${btn('fYm', -1, ic('arrow-left'), 'ib', `aria-label="${t('hPrevM')}"`)}<b class="num">${esc(monName(ym))}${fShut(ym) ? `<small>${t('fnShut')}</small>` : ''}</b>${btn('fYm', 1, ic('arrow-right'), 'ib', `aria-label="${t('hNextM')}" ${ym >= today().slice(0, 7) ? 'disabled' : ''}`)}</div>`; };
A.fYm = n => { FV.ym = HRC.addM(fYm(), +n); if (FV.ym >= today().slice(0, 7)) FV.ym = ''; redraw(); };
const fCard = (title, n, body, more) => `<section class="card"><div class="ch"><h2>${title}${n == null ? '' : ` <small>${n}</small>`}</h2>${more || ''}</div>${body}</section>`;
const fRw = (a, b, c) => `<div class="rw ${c || ''}"><span>${a}</span><b class="num">${b}</b></div>`;

/* ---------- what needs doing ---------- */
const fDue = b => diffD(today(), b.due), fLeft = b => Math.round((b.amt - (b.paid || 0)) * 100) / 100;
const fOpenBills = (ty, p) => flist('bill', p).filter(b => b.st === 'open' && b.t === ty).sort((a, b) => a.due.localeCompare(b.due));
const fAsks = (f, p) => flist('ask', p).filter(f).sort((a, b) => String(b.at).localeCompare(a.at)), fToPay = x => x.st === 'ok' && FINC.kip(x) > (x.paid || 0);
/** Days of the last week whose income was never entered. Nothing is missing before the first entry. */
const fMissing = p => { const have = new Set(flist('day', p).map(x => x.d)), first = [...have].sort()[0]; return first ? lastDays(8).slice(0, 7).filter(d => d > first && !have.has(d)) : []; };
const fFlags = p => flist('chk', p).filter(c => !c.rv && c.d >= addD(today(), -7) && Object.values(c.t || {}).some(x => x.v === 'n'));
const fBadge = p => { const F = FIN[p || ST.prop]; if (!F) return 0; if (!F.r.fin) return fFlags(p).length; return F.r.own ? fAsks(x => x.st === 'wait', p).length : fAsks(x => x.st === 'back', p).length + fMissing(p).length + fOpenBills('ap', p).filter(b => fDue(b) < 0).length; };
/** Lines for the home page and the bell. */
function fTodo(p) {
  const F = FIN[p]; if (!F || !finMay()) return []; const out = [], put = (i, tt, ts, x) => out.push({ i, tt, ts, a: 'finGo', x });
  if (!F.r.fin) { const l = fFlags(p); if (l.length) put('checklist', t('fdFlag', l.length), l.map(c => fds(c.d)).join(' · '), 'ck|' + l[0].d); return out; }
  const w = fAsks(x => x.st === 'wait', p), k = fAsks(x => x.st === 'back', p), ok = fAsks(fToPay, p), miss = fMissing(p), ap = fOpenBills('ap', p).filter(b => fDue(b) <= 7), ar = fOpenBills('ar', p).filter(b => fDue(b) < 0), first = l => l.slice(0, 3).map(x => esc(x.tt || x.who)).join(' · ');
  if (w.length && F.r.own) put('signature', t('fdAsk', w.length), first(w), 'ask'); if (k.length) put('arrow-left', t('fdBack', k.length), first(k), 'ask'); if (F.r.own) return out;
  if (ok.length) put('circle-check', t('fdPay', ok.length), first(ok), 'ask'); if (miss.length) put('chart-bar', t('fdMiss', miss.length), miss.map(fds).join(' · '), 'day'); if (ap.length) put('wallet', t('fdAp', ap.length), first(ap), 'bill|ap'); if (ar.length) put('wallet', t('fdAr', ar.length), first(ar), 'bill|ar'); return out;
}
FVIEW.now = () => {
  const F = fF(), C = F.C, td = today(), y = addD(td, -1), D = fget(fk('day', y)), M = FINC.month(C, [...F.m], ST.prop, td.slice(0, 7)), B = F.bal, R = fRates(), wait = Object.entries(B.cash).reduce((n, [c, v]) => n + v * (c === 'LAK' ? 1 : R[c] || 0), 0), own = fOwn();
  const asks = fAsks(x => own ? x.st === 'wait' : x.st === 'back' || x.st === 'wait' || fToPay(x)), miss = fMissing(), odd = flist('day').filter(x => x.st !== 'ok' && x.d >= addD(td, -14)).map(x => [x, FINC.dayOf(x)]).filter(x => own || x[1].diff).sort((a, b) => b[0].d.localeCompare(a[0].d)), low = B.petty < (C.fund[ST.prop] || 0) * .3, cap = FV.all ? 99 : 5;
  const ap = fOpenBills('ap').filter(b => fDue(b) <= 7), ar = fOpenBills('ar').filter(b => fDue(b) <= 0), cut = (l, f) => l.slice(0, cap).map(f).join('') + (l.length > 5 ? btn('fAll', '', FV.all ? t('less') : t('showAll', l.length), 'lnk') : '');
  return `<div class="kpis k5 kf"><div><small>${t('fkYest')}</small><b class="num">${D ? money(FINC.dayOf(D).inc) : '–'}</b><span>${t('kip')}</span></div><div><small>${t('fkInc')}</small><b class="num">${money(M.incT)}</b><span>${t('kip')}</span></div><div><small>${t('fkExp')}</small><b class="num">${money(M.expT)}</b><span>${t('kip')}</span></div><div><small>${t('fkPetty')}</small><b class="num">${minus(B.petty)}</b><span>${t('kip')}</span></div><div><small>${t('fkCash')}</small><b class="num">${minus(wait)}</b><span>${t('kip')}</span></div></div>
  ${miss.length ? `<p class="tip bad">${ic('alert-triangle')}<span>${t('fdMiss', miss.length)} · ${miss.map(fds).join(' · ')}</span>${btn('fDay', miss[miss.length - 1], t('fnEnter'), 'btn pri')}</p>` : ''}
  ${low ? `<p class="tip">${ic('wallet')}<span>${t('fnLow', money(B.petty), money(C.fund[ST.prop]))}</span>${btn('fMv', 'top', t('fm_top'), 'btn')}</p>` : ''}
  ${asks.length ? fCard(t(own ? 'fnAskOwn' : 'fnAskAcc'), asks.length, cut(asks, fAskRow)) : ''}
  <div class="info two gap">${fCard(t('fnCkToday'), null, FINC.LISTS.map(k => { const s = ckStat(k, td); return btn('finCk', k, `<span>${h(FCK[k].n)}<small class="num">${s.done}/${s.all}${s.bad ? ' · ' + t('fkBadN', s.bad) : ''}</small></span>${ckPill(s)}`, 'rw'); }).join(''))}
  ${fCard(t('fnDueSoon'), ap.length + ar.length, cut([...ap, ...ar], fBillRow) || empty(t('fnNoDue')))}</div>
  ${odd.length ? fCard(t(own ? 'fnToCheck' : 'fnOdd'), odd.length, `<p class="mut">${t(own ? 'fnToCheckS' : 'fnOddS')}</p>` + cut(odd, ([x, c]) => btn('fDay', x.d, `<span>${esc(longDate(x.d))}<small>${t('fnInc')} ${money(c.inc)}${x.n ? ' · ' + esc(x.n) : ''}</small></span>${fDiff(c.diff)}`, 'rw'))) : ''}`;
};
A.fAll = () => { FV.all = !FV.all; redraw(); };
const fDiff = n => n ? pill('bad', t('fnDiff') + ' ' + plus(n)) : pill('ok', t('fnEven'));

/* ================= checklists ================= */
/** The lines of a list: the standard ones that are switched on, then the house's own. */
const ckItems = k => { const c = fC().ck[k] || {}; return [...FCK[k].items.filter(i => !(c.off || []).includes(i.k)), ...(c.add || []).map(a => ({ k: a.k, n: a.n, crit: !!a.crit, day: '' }))]; };
/** The day a list is filed under. */
const ckDay = (k, d) => k === 'w' ? monday(d) : k === 'm' ? d.slice(0, 7) + '-01' : k === 'y' ? d.slice(0, 4) + '-01-01' : d;
const ckKey = (k, d) => fk('chk', k + '_' + ckDay(k, d));
/** The last day for one line, for the lists that run over more than a day. */
const ckDue = (k, i, d) => { const at = ckDay(k, d); if (k === 'w') return addD(at, 4); if (k === 'm') { const n = +(fC().day[i.day] || i.day || 28); return d.slice(0, 8) + p2(Math.min(28, Math.max(1, n || 28))); } return k === 'y' ? d.slice(0, 5) + (i.day || '12-31') : at; };
function ckStat(k, d) {
  const I = ckItems(k), v = fget(ckKey(k, d)) || {}, T2 = v.t || {}, done = I.filter(i => T2[i.k]).length, bad = I.filter(i => (T2[i.k] || {}).v === 'n').length, now = today(), due = FCK[k].due;
  const late = I.some(i => !T2[i.k] && (due ? d < now || d === now && nowHM() > due : ckDue(k, i, d) < now)); return { v, done, all: I.length, bad, late, full: done === I.length };
}
const ckPill = s => s.bad ? pill('bad', t('fkBadN', s.bad)) : s.full ? pill('ok', t('fkFull')) : s.late ? pill('warn', t('fkLate')) : s.done ? pill('soon', t('fkSome')) : pill('idle', t('fkNone'));
const fDate = () => FV.d || today(), YNX = ['y', 'n', 'x'];
function ckCard(k, d, ed) {
  const s = ckStat(k, d), key = ckKey(k, d), dr = FV.dr[key], T2 = dr ? dr.t : s.v.t || {}, rv = s.v.rv, multi = !FCK[k].due, who = s.v.at ? t('fkBy', nm(s.v.by), fdt(s.v.at)) : t('fkNobody');
  const row = i => { const x = T2[i.k] || {}, due = multi ? ckDue(k, i, d) : '', late = due && !x.v && due < today(), name = `<div>${i.crit ? `<span class="cr">${ic('star')}<span class="sr">${t('critical')}</span></span>` : ''}${h(i.n)}${due ? `<small class="${late ? 'mor' : ''}"> ${t('fkDue', fds(due))}</small>` : ''}${!ed && x.n ? `<small class="fkn">${esc(x.n)}</small>` : ''}</div>`;
    return ed ? `<div class="it" id="ck_${k}_${i.k}">${name}<div class="yn">${YNX.map(v => `<button type="button" class="${v === 'x' ? 'z' : v}" data-a="fTick" data-x="${k}|${i.k}|${v}" aria-pressed="${x.v === v}">${v === 'x' ? '' : ic(v === 'y' ? 'check' : 'x')}${t('fk_' + v)}</button>`).join('')}</div>${x.v === 'n' ? `<div class="ex"><input id="ckn_${k}_${i.k}" data-live="fTickN" data-k="${k}|${i.k}" value="${esc(x.n || '')}" placeholder="${t('fkWhy')}" maxlength="300"></div>` : ''}</div>` : `<div class="it ro">${name}${x.v ? pill({ y: 'ok', n: 'bad', x: 'idle' }[x.v], t('fk_' + x.v)) : pill('idle', '–')}</div>`; };
  return `<section class="card" id="ckc_${k}"><div class="ch"><h2>${h(FCK[k].n)} <small class="num">${s.done}/${s.all}</small></h2>${ckPill(s)}</div><p class="mut">${FCK[k].due ? t('due') + ' ' + FCK[k].due + ' · ' : ''}${esc(who)}</p>${ckItems(k).map(row).join('')}
  ${ed ? `${field(t('note'), `<input id="ckN_${k}" data-live="fTickN" data-k="${k}|" value="${esc(dr ? dr.n : s.v.n || '')}" maxlength="600">`)}<div class="acts">${dr ? btn('fCkUndo', k, t('cancel'), 'btn') : ''}${btn('fCkSave', k, t('save'), 'btn pri', dr ? '' : 'disabled')}</div>` : s.v.n ? `<p class="mut">${t('note')}: ${esc(s.v.n)}</p>` : ''}
  <div class="rvb">${rv ? `<span>${ic('eye')}${t('fkRvBy', nm(rv.by), fdt(rv.at))}${s.v.at > rv.at ? ' ' + pill('warn', t('fkAfter')) : ''}${rv.n ? `<small>${esc(rv.n)}</small>` : ''}</span>` : `<span class="mut">${t('fkNoRv')}</span>`}${!isFin() || fOwn() ? btn('fRv', k, t(rv ? 'fkRvAgain' : 'fkRv'), 'btn') : ''}</div></section>`;
}
FVIEW.ck = () => {
  const d = fDate(), ed = isFin(), ds = lastDays(14);
  return `<div class="ch"><div class="mnav">${btn('fD', -1, ic('arrow-left'), 'ib', `aria-label="${t('fPrevD')}"`)}<b class="num">${esc(longDate(d))}</b>${btn('fD', 1, ic('arrow-right'), 'ib', `aria-label="${t('fNextD')}" ${d >= today() ? 'disabled' : ''}`)}</div>${d === today() ? '' : btn('fD', 0, t('fToday'), 'btn')}</div>
  ${ed ? `<p class="mut">${t('fkSeen')}</p>` : ''}
  <section class="card"><h2>${t('fk14')}</h2><div class="scroll" data-end><table class="heat"><thead><tr><th class="name"></th>${ds.map(x => `<th class="num">${+x.slice(8)}</th>`).join('')}</tr></thead><tbody>${['d1', 'd2'].map(k => `<tr><th class="name" scope="row">${t('fkr_' + k)}</th>${ds.map(x => { const s = ckStat(k, x), pc = Math.round(s.done / (s.all || 1) * 100); return `<td><button type="button" class="hb" data-a="fDset" data-x="${x}" aria-label="${fds(x)} ${s.done}/${s.all}"><i class="${s.bad ? 'hx' : s.full ? 'h4' : s.done ? 'h' + Math.min(3, Math.floor(pc / 25)) : 'ht'}">${s.bad ? '!' : s.full ? '' : s.done || ''}</i></button></td>`; }).join('')}</tr>`).join('')}</tbody></table></div><p class="mut">${t('fk14S')}</p></section>
  ${seg('fCkT', FV.ck, [['d', ['d1', 'd2']], ['w', ['w']], ['m', ['m']], ['y', ['y']]].map(([k, l]) => { const s = l.map(x => ckStat(x, d)); return [k, t('fkt_' + k) + ` <small class="num">${s.reduce((n, x) => n + x.done, 0)}/${s.reduce((n, x) => n + x.all, 0)}</small>`]; }))}
  ${(FV.ck === 'd' ? ['d1', 'd2'] : [FV.ck]).map(k => ckCard(k, d, ed)).join('')}`;
};
A.fCkT = k => { FV.ck = k; redraw(); };
A.fD = n => { n = +n; FV.d = n ? addD(fDate(), n) : ''; if (FV.d >= today()) FV.d = ''; redraw(); }; A.fDset = d => { FV.d = d === today() ? '' : d; redraw(); };
const ckDraft = k => { const key = ckKey(k, fDate()), v = fget(key) || {}; return FV.dr[key] = FV.dr[key] || { t: JSON.parse(JSON.stringify(v.t || {})), n: v.n || '' }; };
A.fTick = x => { const [k, i, v] = x.split('|'), d = ckDraft(k), was = d.t[i]; if (was && was.v === v) delete d.t[i]; else d.t[i] = { ...was, v }; redraw(); if (v === 'n' && d.t[i]) $('ckn_' + k + '_' + i)?.focus({ preventScroll: true }); };
A.fTickN = (v, e) => { const [k, i] = e.dataset.k.split('|'), d = ckDraft(k); if (i) d.t[i].n = v; else d.n = v; document.querySelector(`[data-a="fCkSave"][data-x="${k}"]`).disabled = false; };
A.fCkUndo = k => { delete FV.dr[ckKey(k, fDate())]; redraw(); };
A.fCkSave = async k => { const key = ckKey(k, fDate()), d = FV.dr[key]; if (!d) return; for (const i of ckItems(k)) { const x = d.t[i.k]; if (x && x.v === 'n' && !(x.n || '').trim()) return err('ckn_' + k + '_' + i.k, tr('fkWhyE')); if (x && x.v !== 'n') delete x.n; } if (await finSave([[key, { ...(fget(key) || {}), d: ckDay(k, fDate()), t: d.t, n: d.n.trim() }]])) { delete FV.dr[key]; redraw(); } };
A.fRv = k => { const v = fget(ckKey(k, fDate())) || {}; DL = { n: (v.rv || {}).n || '' }; dlg(t('fkRv'), `<p>${h(FCK[k].n)} · ${fd(ckDay(k, fDate()))}</p>${field(t('noteOpt'), `<textarea id="rvN" rows="3" maxlength="300" data-m="D.n">${esc(DL.n)}</textarea>`)}<p class="mut">${t('fkRvS')}</p>`, btn('fRvOk', k, t('fkRv'), 'btn pri')); };
A.fRvOk = k => { const key = ckKey(k, fDate()), v = fget(key) || { d: ckDay(k, fDate()), t: {} }; fDone([[key, { ...v, rv: { n: (DL.n || '').trim(), at: stamp() } }]]); };

/* ================= income of a day ================= */
const fIn = (id, path, v, live, more) => `<input id="${id}" inputmode="decimal" data-m="D.${path}" ${live ? `data-live="${live}"` : ''} value="${v || v === 0 ? esc(typeof v === 'number' ? mny(v) : v) : ''}" ${more || ''}>`;
const fPh = () => `<div id="fPv">${thumbs(DL.ph, 'fPhX')}</div>${photoIn('fPh', t('fnPh'))}`;
PHOTO.fPh = u => { if (DL.ph.length >= 6) return toast(tr('photoMax'), 'bad'); DL.ph.push(u); $('fPv').innerHTML = thumbs(DL.ph, 'fPhX'); }; A.fPhX = i => { DL.ph.splice(+i, 1); $('fPv').innerHTML = thumbs(DL.ph, 'fPhX'); };
FVIEW.day = () => {
  const C = fC(), ym = fYm(), td = today(), all = HRC.range(ym + '-01', ym === td.slice(0, 7) ? td : addD(HRC.addM(ym, 1) + '-01', -1)).reverse(), M = FINC.month(C, [...fF().m], ST.prop, ym), B = fF().bal, R = fRates(), first = flist('day').map(x => x.d).sort()[0] || td;
  return `<div class="ch">${fNav()}<div class="acts">${btn('fDay', fget(fk('day', addD(td, -1))) ? td : addD(td, -1), ic('plus') + t('fnEnter'), 'btn pri', fShut(ym) ? 'disabled' : '')}</div></div>
  ${fCard(t('fnSafe'), null, `<p class="mut">${t('fnSafeS')}</p>${C.cur.map(c => fRw(esc(curN(c)) + (c !== 'LAK' && B.cash[c] && R[c] ? `<small>≈ ${money(B.cash[c] * R[c])} ${t('kip')}</small>` : ''), (B.cash[c] < 0 ? '−' : '') + mny(Math.abs(B.cash[c] || 0)))).join('')}`, btn('fMv', 'dep', ic('building') + t('fm_dep'), 'btn'))}
  <section class="card np"><div class="scroll"><table class="frt"><thead><tr><th>${t('date')}</th><th class="n">${t('fnInc')}</th><th class="n">${t('fp_cash')}</th><th class="n">${t('fp_card')}</th><th class="n">${t('fp_qr')}</th><th class="n">${t('fp_ota')}</th><th class="n">${t('fp_ar')}</th><th>${t('fnDiff')}</th><th></th></tr></thead><tbody>${all.map(d => { const v = fget(fk('day', d)); if (!v) return d < first && ym <= first.slice(0, 7) ? '' : `<tr><td>${btn('fDay', d, h(DOW[dparse(d).getDay()]) + ' ' + fds(d), 'lnk')}</td><td colspan="7" class="mut">${t('fnNoDay')}</td><td></td></tr>`; const x = FINC.dayOf(v), y = k => (v.pay || {})[k] ? money(v.pay[k]) : '–'; return `<tr><td>${btn('fDay', d, h(DOW[dparse(d).getDay()]) + ' ' + fds(d), 'lnk')}</td><td class="n"><b>${money(x.inc)}</b></td><td class="n">${money(x.cash)}</td><td class="n">${y('card')}</td><td class="n">${y('qr')}</td><td class="n">${y('ota')}</td><td class="n">${y('ar')}</td><td>${fDiff(x.diff)}</td><td>${v.st === 'ok' ? pill('ok', t('fnSeen')) : pill('soon', t('fnSent'))}</td></tr>`; }).join('')}</tbody><tfoot><tr><th>${t('hTotal')}</th><th class="n">${money(M.incT)}</th><th class="n">${money(M.pay.cash)}</th>${['card', 'qr', 'ota', 'ar'].map(k => `<th class="n">${money(M.pay[k])}</th>`).join('')}<th>${M.diff ? plus(M.diff) : ''}</th><th></th></tr></tfoot></table></div></section>${fMoves('dep')}`;
};
const fMoves = k => { const l = fLive('mv').filter(x => x.k === k && inYm(x.d)).sort((a, b) => b.d.localeCompare(a.d)); return l.length ? `<section class="card"><details ${l.length < 6 ? 'open' : ''}><summary>${t('fms_' + k)} <small>${l.length}</small></summary>${l.map(x => btn('fSee', 'mv|' + x.id, `<span>${fds(x.d)} ${x.k === 'top' ? t('fmf_' + x.from) : ''}<small>${esc(nm(x.by))}${x.n ? ' · ' + esc(x.n) : ''}</small></span>${x.k === 'cnt' ? fDiff(x.amt - x.sys) : ''}<b class="num">${esc(amtOf(x))}</b>`, 'rw')).join('')}</details></section>` : ''; };
/** The typed day as numbers, or the field that is wrong. */
function fDayRead() {
  const o = { d: DL.d, in: {}, cash: {}, rate: {}, pay: {}, ph: DL.ph, n: (DL.n || '').trim() }, C = fC(); let wrong = '';
  const take = (to, k, s, id, neg) => { const v = fNum(s); if (v == null || !neg && v < 0) wrong = wrong || id; else if (v) to[k] = v; };
  Object.keys(DL.in).forEach(k => take(o.in, k, DL.in[k], 'fi_' + k, 1)); C.cur.forEach(c => { take(o.cash, c, DL.cash[c], 'fc_' + c); if (c !== 'LAK') take(o.rate, c, DL.rate[c], 'fr_' + c); }); FINC.PAY.forEach(k => take(o.pay, k, DL.pay[k], 'fp_' + k));
  ['adv', 'used'].forEach(k => take(o, k, DL[k], 'fd_' + k)); o.adv = o.adv || 0; o.used = o.used || 0; return { o, wrong, rate: C.cur.find(c => c !== 'LAK' && o.cash[c] && !o.rate[c]) };
}
const fDaySum = () => { const { o } = fDayRead(), x = FINC.dayOf(o); return `${fRw(t('fnNeed'), money(x.need))}${fRw(t('fnGot'), money(x.got))}<div class="rw sum"><span>${t('fnDiff')}</span>${x.diff ? `<b class="num">${plus(x.diff)}</b>` : pill('ok', t('fnEven'))}</div>`; };
A.fDayL = () => { $('fdS').innerHTML = fDaySum(); };
A.fDay = d => {
  const C = fC(), v = fget(fk('day', d)) || {}, lock = fShut(d) ? 'feShut' : v.st === 'ok' ? 'fnSeenS' : '', dis = lock ? 'disabled' : '', lines = C.inc.filter(x => (!x.off && (!x.only || x.only === ST.prop)) || (v.in || {})[x.k]);
  DL = { d, in: Object.fromEntries(lines.map(x => [x.k, (v.in || {})[x.k] ?? ''])), cash: { ...v.cash }, rate: { ...(v.d ? v.rate : fRates()) }, pay: { ...v.pay }, adv: v.adv || '', used: v.used || '', n: v.n || '', ph: [...(v.ph || [])] };
  Object.keys(DL.in).forEach(k => { if (typeof DL.in[k] === 'number') DL.in[k] = String(DL.in[k]); });
  const I = (id, path, x) => fIn(id, path, x === '' || x == null ? '' : +x, 'fDayL', dis);
  dlg(t('fnDayT') + ' · ' + esc(longDate(d)), `${lock ? `<p class="tip">${ic('lock')}<span>${t(lock)}</span></p>` : `<div class="g2">${field(t('date'), `<input type="date" id="fdD" max="${today()}" value="${d}" data-c="fDayD">`)}</div>`}
  <p class="sg">${t('fnIncL')}</p><p class="mut">${t('fnIncS')}</p><div class="g3 nu">${lines.map(x => field(h(x.n), I('fi_' + x.k, 'in.' + x.k, DL.in[x.k]))).join('')}</div>
  <p class="sg">${t('fnPayL')}</p><div class="g3 nu">${C.cur.map(c => field(t('fnCashC', curN(c)), I('fc_' + c, 'cash.' + c, DL.cash[c])) + (c === 'LAK' ? '' : field(t('fnRate', c), I('fr_' + c, 'rate.' + c, DL.rate[c])))).join('')}${FINC.PAY.map(k => field(t('fpl_' + k), I('fp_' + k, 'pay.' + k, DL.pay[k]))).join('')}</div>
  <p class="sg">${t('fnDepL')}</p><div class="g2">${field(t('fnAdv'), I('fd_adv', 'adv', DL.adv))}${field(t('fnUsed'), I('fd_used', 'used', DL.used))}</div>
  <div class="slip" id="fdS">${fDaySum()}</div>${field(t('fnDayN'), `<textarea id="fdN" rows="2" maxlength="600" data-m="D.n" ${dis}>${esc(DL.n)}</textarea>`)}${lock ? thumbs(DL.ph) : fPh()}${fHist(v)}`,
  lock ? (v.st === 'ok' && fOwn() && !fShut(d) ? btn('fDaySt', d + '|sent', t('fnUnsee'), 'btn') : '') : (v.d && fOwn() ? btn('fDaySt', d + '|ok', ic('check') + t('fnSee'), 'btn') : '') + btn('fDaySave', d, t('save'), 'btn pri'), 'wide');
};
A.fDayD = d => { if (HRC.isDay(d) && d <= today()) A.fDay(d); };
A.fDaySave = d => { const { o, wrong, rate } = fDayRead(); if (wrong) return err(wrong, tr('heNum')); if (rate) return err('fr_' + rate, tr('feRate')); if (!Object.keys(o.in).length && !o.adv) return err('fi_' + Object.keys(DL.in)[0], tr('feInc')); if (FINC.dayOf(o).diff && !o.n) return err('fdN', tr('feWhy')); const k = fk('day', d); fDone([[k, { ...(fget(k) || {}), ...o, st: 'sent' }]]); };
A.fDaySt = x => { const [d, st] = x.split('|'), k = fk('day', d); fDone([[k, { ...fget(k), st }]], st === 'ok' ? 'fnSeenOk' : 'saved'); };

/* ---------- who did what ---------- */
const fName = (f, x) => isObj(x) ? Object.entries(x).map(([k, n]) => (f === 'in' ? fCat('inc', k) : f === 'pay' ? tr('fp_' + k) : curN(k)) + ' ' + mny(n)).join(', ') : f === 'cat' ? fCat('exp', x) : ['amt', 'rate', 'vat', 'adv', 'used'].includes(f) ? mny(x) : f === 'how' ? tr('fh_' + x) : /^\d{4}-\d\d-\d\d$/.test(x) ? fd(x) : String(x);
const fHist = v => { const l = (v.hist || []); return l.length ? `<details class="fhs"><summary>${t('fnHist', l.length)}</summary>${l.slice().reverse().map(e => `<div class="rw"><span>${t('fa_' + e.a)} · ${esc(nm(e.by))}<small>${fdt(e.at)}${e.n ? ' · ' + esc(e.n) : ''}${e.was ? ' · ' + t('fnWas') + ' ' + esc(Object.entries(e.was).filter(([k]) => tr('ff_' + k) !== 'ff_' + k).map(([k, x]) => tr('ff_' + k) + ' ' + (fName(k, x) || '–')).join(' / ')) : ''}</small></span></div>`).join('')}</details>` : ''; };

/* ================= cash to the bank, petty cash ================= */
A.fMv = x => { const [k, bill] = x.split('|'), b = bill && fget(fk('bill', bill)); DL = { k, d: today(), cur: b ? b.cur : 'LAK', rate: b ? b.rate : '', amt: b ? fLeft(b) : '', from: 'bank', n: '', ph: [], bill }; fMvForm(); };
function fMvForm() {
  const B = fF().bal, k = DL.k, b = DL.bill && fget(fk('bill', DL.bill)), fx = DL.cur !== 'LAK'; if (fx && !DL.rate) DL.rate = fRates()[DL.cur] || '';
  const have = k === 'dep' ? fRw(t('fnHave', curN(DL.cur)), mny(B.cash[DL.cur] || 0)) : k === 'rec' ? fRw(esc(b.who), esc(mny(fLeft(b)) + ' ' + curN(b.cur))) : fRw(t('fkPetty'), minus(B.petty));
  dlg(t('fm_' + k), `<div>${have}</div><div class="g2">${field(t('date'), `<input type="date" id="mvD" max="${today()}" data-m="D.d" value="${DL.d}">`)}${k === 'dep' ? field(t('fnCur'), `<select id="mvC" data-c="fMvC">${opts(fC().cur.map(c => [c, curN(c)]), DL.cur)}</select>`) : ''}${field(t(k === 'cnt' ? 'fnCounted' : 'hAmt') + ' (' + esc(curN(DL.cur)) + ')', fIn('mvA', 'amt', DL.amt, k === 'cnt' ? 'fMvL' : ''), 1)}${fx ? field(t('fnRate', DL.cur), fIn('mvR', 'rate', DL.rate), 1) : ''}${k === 'top' || k === 'rec' ? field(t(k === 'top' ? 'fnFrom' : 'fnTo'), `<select id="mvF" data-m="D.from">${opts([['bank', tr('fmf_bank')], ['cash', tr('fmf_cash')]], DL.from)}</select>`) : ''}</div>${k === 'cnt' ? `<div id="mvS"></div><p class="mut">${t('fnCntS')}</p>` : ''}${field(t('note'), `<input id="mvN" data-m="D.n" value="${esc(DL.n)}" maxlength="300">`)}${fPh()}`, btn('fMvSave', '', t('save'), 'btn pri'));
}
A.fMvC = c => { DL.cur = c; DL.rate = ''; fMvForm(); };
A.fMvL = () => { const v = fNum(DL.amt); $('mvS').innerHTML = v == null ? '' : `<div class="rw sum"><span>${t('fnDiff')}</span>${fDiff(v - fF().bal.petty)}</div>`; };
A.fMvSave = () => { const a = fNum(DL.amt), r = DL.cur === 'LAK' ? 1 : fNum(DL.rate), cnt = DL.k === 'cnt'; if (!HRC.isDay(DL.d) || DL.d > today()) return err('mvD', tr('feDay')); if (a == null || a < 0 || !a && !cnt || cnt && String(DL.amt).trim() === '') return err('mvA', tr('heNum')); if (!r) return err('mvR', tr('feRate')); if (cnt && a !== fF().bal.petty && DL.d === today() && !(DL.n || '').trim()) return err('mvN', tr('feWhy')); if ((DL.k === 'dep' || DL.k === 'top' && DL.from === 'cash') && a > (fF().bal.cash[DL.cur] || 0) && !(DL.n || '').trim()) return err('mvN', tr('feNoCash')); fDone([[fk('mv', fNew()), { k: DL.k, d: DL.d, cur: DL.cur, rate: r, amt: a, from: DL.from, n: DL.n.trim(), ph: DL.ph, bill: DL.bill || '', st: 'ok' }]]); };

/* ================= expenses ================= */
const fExpRow = x => btn('fSee', 'exp|' + x.id, `<span>${esc(x.tx)}<small>${fds(x.d)} · ${esc(fCat('exp', x.cat))} · ${t('fh_' + x.how)}${x.to ? ' · ' + esc(x.to) : ''}</small></span>${x.st === 'void' ? pill('idle', t('fs_void')) : x.ph.length || x.no ? '' : pill('warn', t('fnNoRc'))}<b class="num">${esc(amtOf(x))}</b>`, 'rw' + (x.st === 'void' ? ' voi' : ''));
FVIEW.exp = () => {
  const C = fC(), B = fF().bal, ym = fYm(), l = flist('exp').filter(x => inYm(x.d, ym) && (!FV.cat || x.cat === FV.cat || x.how === FV.cat)).sort((a, b) => b.d.localeCompare(a.d) || String(b.at).localeCompare(a.at)), sum = l.reduce((n, x) => n + (x.st === 'void' ? 0 : FINC.kip(x)), 0), fund = C.fund[ST.prop] || 0;
  return `<div class="ch">${fNav()}<div class="acts">${btn('fExp', '', ic('plus') + t('fnExpNew'), 'btn pri')}</div></div>
  ${fCard(t('fkPetty'), null, `<div class="otp"><span class="bar ${B.petty < fund * .3 ? 'lowb' : ''}"><i style="width:${Math.max(0, Math.min(100, fund ? B.petty / fund * 100 : 0))}%"></i></span><b class="num">${minus(B.petty)} / ${money(fund)}</b></div><p class="mut">${t('fnPettyS', money(C.lim))}</p>`, `<span class="acts">${btn('fMv', 'cnt', t('fm_cnt'), 'btn')}${btn('fMv', 'top', t('fm_top'), 'btn')}</span>`)}
  <section class="card"><div class="ch"><h2>${t('ft_exp')} <small>${l.length}</small></h2><select id="fxC" data-c="fExpF" aria-label="${t('category')}">${opts([['', tr('allCat')], ...['petty', 'cash', 'bank'].map(k => [k, tr('fh_' + k)]), ...C.exp.map(x => [x.k, L(x.n)])], FV.cat)}</select></div>${l.map(fExpRow).join('') || empty(t('fnNoExp'))}${l.length ? fRw(t('hTotal') + ' (' + t('kip') + ')', money(sum), 'sum') : ''}</section>${fMoves('top')}${fMoves('cnt')}`;
};
A.fExpF = v => { FV.cat = v; redraw(); };
A.fExp = x => {
  const [g, id] = String(x || '').split('|'), v = g === 'exp' ? fget(fk('exp', id)) : null, b = g === 'bill' ? fget(fk('bill', id)) : null, a = g === 'ask' ? fget(fk('ask', id)) : null;
  DL = v ? { id, ...v, ph: [...v.ph] } : { id: '', d: today(), cat: b ? b.cat : a && a.k === 'ref' ? 'ret' : a && a.k === 'asset' ? 'asset' : '', tx: b ? tr('fnPayBill', b.no || b.tx || b.who) : a ? a.tt : '', amt: b ? fLeft(b) : a && a.cur === 'LAK' ? a.amt - (a.paid || 0) : a ? a.amt : '', cur: b ? b.cur : a ? a.cur : 'LAK', rate: b ? b.rate : a ? a.rate : '', how: b || a ? 'bank' : 'petty', to: b ? b.who : a ? a.sup : '', no: '', vat: b && !b.paid ? b.vat || '' : '', ask: a ? id : b ? (fBillAsk(b, 'ok') || {}).id || '' : '', bill: b ? id : '', ph: [] }; fExpForm();
};
function fExpForm() {
  const C = fC(), fx = DL.cur !== 'LAK', asks = fAsks(x => x.st === 'ok' && x.k !== 'disc' && (fToPay(x) || x.id === DL.ask)), who = [...new Set([...flist('exp').map(x => x.to), ...flist('bill').map(x => x.who)].filter(Boolean))].slice(0, 60); if (fx && !DL.rate) DL.rate = fRates()[DL.cur] || '';
  dlg(t(DL.id ? 'fnExpEdit' : 'fnExpNew'), `<div class="g2">${field(t('date'), `<input type="date" id="exD" max="${today()}" data-m="D.d" value="${DL.d}">`)}${field(t('category'), `<select id="exC" data-m="D.cat">${opts([['', '–'], ...fLines('exp').map(x => [x.k, L(x.n)])], DL.cat)}</select>`, 1)}</div>${field(t('fnWhat'), `<input id="exT" data-m="D.tx" maxlength="300" value="${esc(DL.tx)}" placeholder="${t('fnWhatPh')}">`, 1)}
  <div class="g2">${field(t('hAmt'), fIn('exA', 'amt', DL.amt, 'fExpL'), 1)}${field(t('fnCur'), `<select id="exU" data-c="fExpU" ${DL.bill ? 'disabled' : ''}>${opts(C.cur.map(c => [c, curN(c)]), DL.cur)}</select>`)}${fx ? field(t('fnRate', DL.cur), fIn('exR', 'rate', DL.rate, 'fExpL'), 1) : ''}${field(t('fnHow'), `<select id="exH" data-m="D.how">${opts((fx ? ['cash', 'bank'] : ['petty', 'cash', 'bank']).map(k => [k, tr('fh_' + k)]), DL.how)}</select>`)}</div><div id="exS">${fExpTip()}</div>
  ${asks.length || DL.ask ? field(t('fnUnder'), `<select id="exK" data-c="fExpK">${opts([['', tr('fnUnderNo')], ...asks.map(x => [x.id, x.tt + ' · ' + tr('fnLeft') + ' ' + money(FINC.kip(x) - (x.paid || 0))])], DL.ask)}</select>`) : ''}
  <div class="g3">${field(t('fnPayee'), `<input id="exP" list="exW" data-m="D.to" maxlength="120" value="${esc(DL.to)}">`)}${field(t('fnRcNo'), `<input id="exN" data-m="D.no" maxlength="60" value="${esc(DL.no)}">`)}${field(t('fnVatIn'), fIn('exV', 'vat', DL.vat))}</div><datalist id="exW">${who.map(w => `<option value="${esc(w)}"></option>`).join('')}</datalist>${fPh()}`, btn('fExpSave', '', t('save'), 'btn pri'), 'wide');
}
/** What the approval limit looks at: the payment, or the whole bill when it pays one. */
const fBig = k => { const b = DL.bill && fget(fk('bill', DL.bill)); return Math.max(k, b ? FINC.kip(b) : 0); };
/** The request that covers a bill, if there is one. */
const fBillAsk = (b, st) => fAsks(x => x.st === st && x.sup === b.who && x.cur === b.cur && x.amt - (x.paid || 0) >= fLeft(b))[0];
const fExpTip = () => { const a = fNum(DL.amt), r = DL.cur === 'LAK' ? 1 : fNum(DL.rate), k = Math.round((a || 0) * (r || 0)), over = fBig(k) > fC().lim && !DL.ask; return `${DL.cur !== 'LAK' && k ? `<p class="mut">≈ ${money(k)} ${t('kip')}</p>` : ''}${over ? `<p class="tip ${fOwn() ? '' : 'bad'}">${ic('alert-triangle')}<span>${t(fOwn() ? 'fnOverOwn' : 'feLimit2', money(fC().lim))}</span></p>` : ''}`; };
A.fExpL = () => { $('exS').innerHTML = fExpTip(); }; A.fExpU = c => { DL.cur = c; DL.rate = ''; if (c !== 'LAK' && DL.how === 'petty') DL.how = 'bank'; fExpForm(); }; A.fExpK = v => { DL.ask = v; A.fExpL(); };
A.fExpSave = () => {
  const a = fNum(DL.amt), r = DL.cur === 'LAK' ? 1 : fNum(DL.rate), v = fNum(DL.vat); if (!HRC.isDay(DL.d) || DL.d > today()) return err('exD', tr('feDay')); if (fShut(DL.d)) return err('exD', tr('feShut')); if (!DL.cat) return err('exC', tr('feCat')); if (!DL.tx.trim()) return err('exT', tr('eTx')); if (!a || a < 0) return err('exA', tr('heNum')); if (!r) return err('exR', tr('feRate')); if (v == null || v < 0 || v > a) return err('exV', tr('heNum'));
  if (fBig(Math.round(a * r)) > fC().lim && !DL.ask && !fOwn()) { const was = DL.id && fget(fk('exp', DL.id)); if (!was || was.ask || FINC.kip(was) !== Math.round(a * r)) return err('exA', tr('feLimit2', money(fC().lim))); }
  const k = fk('exp', fNew()), o = { ...(fget(k) || {}), d: DL.d, cat: DL.cat, tx: DL.tx.trim(), amt: a, cur: DL.cur, rate: r, how: DL.how, to: DL.to.trim(), no: DL.no.trim(), vat: v, ask: DL.ask || '', bill: DL.bill || '', ph: DL.ph, st: 'ok' }; fDone([[k, o]]);
};

/* ================= one record on the screen ================= */
A.fSee = x => {
  const [g, id] = x.split('|'), v = fget(fk(g, id)); if (!v) return; if (g === 'ask') return fAskSee(id, v); const R = [], add = (a, b) => { if (b || b === 0) R.push(fRw(a, b)); }, live = v.st !== 'void' && !fShut(v.d), ap = v.t === 'ap';
  if (g === 'exp') { add(t('date'), fd(v.d)); add(t('category'), esc(fCat('exp', v.cat))); add(t('hAmt'), esc(amtOf(v))); if (v.cur !== 'LAK') add(t('fnKip', mny(v.rate)), money(FINC.kip(v))); add(t('fnHow'), t('fh_' + v.how)); add(t('fnPayee'), esc(v.to)); add(t('fnRcNo'), esc(v.no)); add(t('fnVatIn'), v.vat ? mny(v.vat) : ''); const a = v.ask && fget(fk('ask', v.ask)); if (a) add(t('fnUnder'), esc(a.tt)); }
  if (g === 'mv') { add(t('date'), fd(v.d)); add(t('hAmt'), esc(amtOf(v))); if (v.k === 'cnt') { add(t('fnSys'), money(v.sys)); add(t('fnDiff'), plus(v.amt - v.sys)); } if (v.k === 'top' || v.k === 'rec') add(t(v.k === 'top' ? 'fnFrom' : 'fnTo'), t('fmf_' + v.from)); if (v.n) add(t('note'), esc(v.n)); }
  if (g === 'bill') { add(t('fnBillNo'), esc(v.no)); add(t('fnBillD'), fd(v.d)); add(t('fnBillDue'), fd(v.due)); if (ap) add(t('category'), esc(fCat('exp', v.cat))); add(t('hAmt'), esc(amtOf(v))); add(t('fnPaid'), v.paid ? mny(v.paid) : ''); add(t('fnLeft'), v.st === 'open' ? mny(fLeft(v)) : ''); if (v.tx) add(t('note'), esc(v.tx)); const l = [...fLive('exp').map(e => ({ ...e, g: 'exp' })), ...fLive('mv').map(e => ({ ...e, g: 'mv' }))].filter(e => e.bill === id); if (l.length) R.push(`<p class="sg">${t(ap ? 'fnPays' : 'fnRecs')}</p>${l.map(e => btn('fSee', e.g + '|' + e.id, `<span>${fd(e.d)}</span><b class="num">${mny(e.amt)}</b>`, 'rw')).join('')}`); }
  const need = g === 'bill' && ap && !fOwn() && FINC.kip(v) > fC().lim && !fBillAsk(v, 'ok'), sent = need && fBillAsk(v, 'wait');
  const f = g === 'bill' ? (v.st === 'open' ? (v.paid ? '' : btn('fVoid', x, t('fnVoid'), 'btn dan')) + btn('fBill', id, t('edit'), 'btn') + (need ? (sent ? btn('fSee', 'ask|' + sent.id, t('fs_wait'), 'btn') : btn('fAsk', x, ic('send') + t('ft_ask'), 'btn pri')) : btn(ap ? 'fExp' : 'fMv', (ap ? 'bill|' : 'rec|') + id, t(ap ? 'fnPayIt' : 'fm_rec'), 'btn pri')) : '') : live ? btn('fVoid', x, t('fnVoid'), 'btn dan') + (g === 'exp' ? btn('fExp', x, t('edit'), 'btn pri') : '') : '';
  dlg(esc(g === 'exp' ? v.tx : g === 'bill' ? v.who : tr('fm_' + v.k)), `${v.st === 'void' ? `<p class="tip">${ic('x')}<span>${t('fnVoided')}</span></p>` : fShut(v.d) && g !== 'bill' ? `<p class="tip">${ic('lock')}<span>${t('feShut')}</span></p>` : ''}<div>${R.join('')}</div>${thumbs(v.ph)}${fHist(v)}`, f);
};
A.fVoid = x => { DL = { n2: '' }; dlg(t('fnVoid'), `<p>${t('fnVoidS')}</p>${field(t('fnWhy'), '<textarea id="vdN" rows="2" maxlength="300" data-m="D.n2"></textarea>', 1)}`, btn('close', '', t('cancel')) + btn('fVoidOk', x, t('fnVoid'), 'btn dan')); };
A.fVoidOk = x => { const [g, id] = x.split('|'), k = fk(g, id); if (!DL.n2.trim()) return err('vdN', tr('eTx')); fDone([[k, { ...fget(k), st: 'void', n2: DL.n2.trim() }]], 'fnVoided'); };

/* ================= bills: what we owe and what is owed to us ================= */
const fBillPill = b => b.st === 'paid' ? pill('ok', t('fs_paid')) : b.st === 'void' ? pill('idle', t('fs_void')) : fDue(b) < 0 ? pill('bad', t('fnLateD', -fDue(b))) : fDue(b) <= 7 ? pill('warn', fDue(b) ? t('fnInD', fDue(b)) : t('fnDueT')) : pill('idle', fds(b.due));
const fBillRow = b => btn('fSee', 'bill|' + b.id, `<span>${esc(b.who)}<small>${t(b.t === 'ap' ? 'fnWeOwe' : 'fnOwed')}${b.no ? ' · ' + esc(b.no) : ''}${b.paid && b.st === 'open' ? ' · ' + t('fnPaid') + ' ' + mny(b.paid) : ''}</small></span>${fBillPill(b)}<b class="num">${esc(mny(b.st === 'open' ? fLeft(b) : b.amt) + ' ' + curN(b.cur))}</b>`, 'rw');
/** What is still open, by how late it is. */
const fAge = l => { const o = { soon: 0, d0: 0, d30: 0, d60: 0 }; l.forEach(b => { const n = -fDue(b), v = fLeft(b) * (b.cur === 'LAK' ? 1 : b.rate); o[n <= 0 ? 'soon' : n <= 30 ? 'd0' : n <= 60 ? 'd30' : 'd60'] += v; }); return o; };
FVIEW.bill = () => {
  const ty = FV.bt, l = fOpenBills(ty), g = fAge(l), done = flist('bill').filter(b => b.t === ty && b.st !== 'open').sort((a, b) => b.d.localeCompare(a.d)).slice(0, 30);
  return `<div class="ch">${seg('fBt', ty, [['ap', t('fb_ap')], ['ar', t('fb_ar')]])}<div class="acts">${btn('fBill', '', ic('plus') + t('fbNew_' + ty), 'btn pri')}</div></div><p class="mut">${t('fbS_' + ty)}</p>
  <div class="kpis kf">${Object.entries(g).map(([k, v]) => `<div><small>${t('fg_' + k)}</small><b class="num">${money(v)}</b><span>${t('kip')}</span></div>`).join('')}</div>
  ${fCard(t('fnOpen'), l.length, l.map(fBillRow).join('') || empty(t('fnNoBill')))}${done.length ? fCard(t('fnClosed'), done.length, done.map(fBillRow).join('')) : ''}`;
};
A.fBt = k => { FV.bt = k; redraw(); };
A.fBill = id => { const v = id && fget(fk('bill', id)); DL = v ? { id, ...v, ph: [...v.ph] } : { id: '', t: FV.bt, who: '', no: '', d: today(), due: addD(today(), 30), cat: '', amt: '', cur: 'LAK', rate: '', vat: '', tx: '', ph: [] }; fBillForm(); };
function fBillForm() {
  const ap = DL.t === 'ap', fx = DL.cur !== 'LAK', who = [...new Set(flist('bill').filter(x => x.t === DL.t).map(x => x.who))]; if (fx && !DL.rate) DL.rate = fRates()[DL.cur] || '';
  dlg(t(DL.id ? 'edit' : 'fbNew_' + DL.t), `<div class="g2">${field(t(ap ? 'fnSeller' : 'fnDebtor'), `<input id="blW" list="blL" data-m="D.who" maxlength="120" value="${esc(DL.who)}">`, 1)}${field(t('fnBillNo'), `<input id="blN" data-m="D.no" maxlength="60" value="${esc(DL.no)}">`)}${field(t('fnBillD'), `<input type="date" id="blD" data-m="D.d" value="${DL.d}">`)}${field(t('fnBillDue'), `<input type="date" id="blE" data-m="D.due" value="${DL.due}">`)}${ap ? field(t('category'), `<select id="blC" data-m="D.cat">${opts([['', '–'], ...fLines('exp').map(x => [x.k, L(x.n)])], DL.cat)}</select>`, 1) : ''}${field(t('hAmt'), fIn('blA', 'amt', DL.amt), 1)}${field(t('fnCur'), `<select id="blU" data-c="fBillU" ${DL.paid ? 'disabled' : ''}>${opts(fC().cur.map(c => [c, curN(c)]), DL.cur)}</select>`)}${fx ? field(t('fnRate', DL.cur), fIn('blR', 'rate', DL.rate), 1) : ''}${field(t('fnVatIn'), fIn('blV', 'vat', DL.vat))}</div><datalist id="blL">${who.map(w => `<option value="${esc(w)}"></option>`).join('')}</datalist>${field(t('note'), `<input id="blT" data-m="D.tx" maxlength="300" value="${esc(DL.tx)}">`)}${fPh()}`, btn('fBillSave', '', t('save'), 'btn pri'), 'wide');
}
A.fBillU = c => { DL.cur = c; DL.rate = ''; fBillForm(); };
A.fBillSave = () => { const a = fNum(DL.amt), r = DL.cur === 'LAK' ? 1 : fNum(DL.rate), v = fNum(DL.vat); if (!DL.who.trim()) return err('blW', tr('eTx')); if (!HRC.isDay(DL.d)) return err('blD', tr('heDate')); if (!HRC.isDay(DL.due) || DL.due < DL.d) return err('blE', tr('feDue')); if (DL.t === 'ap' && !DL.cat) return err('blC', tr('feCat')); if (!a || a < 0 || a < (DL.paid || 0)) return err('blA', tr('heNum')); if (!r) return err('blR', tr('feRate')); if (v == null || v < 0 || v > a) return err('blV', tr('heNum')); const k = fk('bill', fNew()); fDone([[k, { ...(fget(k) || {}), t: DL.t, who: DL.who.trim(), no: DL.no.trim(), d: DL.d, due: DL.due, cat: DL.t === 'ap' ? DL.cat : '', amt: a, cur: DL.cur, rate: r, vat: v, tx: DL.tx.trim(), ph: DL.ph, st: (fget(k) || {}).st || 'open' }]]); };

/* ================= asking the owner ================= */
const ASKC = { wait: 'warn', back: 'bad', ok: 'ok', no: 'bad', off: 'idle' }, fAskPill = x => x.st === 'ok' && FINC.kip(x) && !fToPay(x) ? pill('ok', t('fs_paid')) : pill(ASKC[x.st], t('fs_' + x.st));
const fAskRow = x => btn('fSee', 'ask|' + x.id, `<span class="rqi">${ic('signature')}</span><span class="rqt"><b>${esc(x.tt)}</b><small>${t('fq_' + x.k)}${x.dep ? ' · ' + esc(dn(x.dep)) : ''}${x.need ? ' · ' + t('fnNeedBy', fds(x.need)) : ''} · ${esc(nm(x.by))} ${fdt(x.at)}</small></span><span class="rqa">${x.amt ? `<b class="num">${esc(amtOf(x))}</b>` : ''}${fAskPill(x)}</span>`, 'rq');
FVIEW.ask = () => {
  const own = fOwn(), all = fAsks(() => true), F = { '': x => own ? x.st === 'wait' : x.st === 'wait' || x.st === 'back', ok: fToPay, all: () => true }, l = all.filter(F[FV.af]), n = k => all.filter(F[k]).length;
  return `<div class="ch">${seg('fAf', FV.af, [['', t('fsg_wait') + ' ' + n('')], ['ok', t('fsg_ok') + ' ' + n('ok')], ['all', t('fsg_all')]])}<div class="acts">${btn('fAsk', '', ic('plus') + t('fnAskNew'), 'btn pri')}</div></div><p class="mut">${t('fnAskS', money(fC().lim))}</p>${fCard(t('ft_ask'), l.length, l.map(fAskRow).join('') || empty(t('fnNoAsk')))}`;
};
A.fAf = k => { FV.af = k; redraw(); };
A.fAsk = id => { const b = String(id).startsWith('bill|') && fget(fk(...id.split('|'))), v = !b && id && fget(fk('ask', id)); DL = b ? { id: '', k: 'pay', tt: tr('fnPayBill', b.no || b.tx || b.who), dep: '', who: '', sup: b.who, amt: fLeft(b), cur: b.cur, rate: b.rate, need: b.due < today() ? today() : b.due, why: b.tx, q: '', ph: [...b.ph] } : v ? { id, ...v, ph: [...v.ph] } : { id: '', k: 'pay', tt: '', dep: '', who: '', sup: '', amt: '', cur: 'LAK', rate: '', need: '', why: '', q: '', ph: [] }; fAskForm(); };
function fAskForm() {
  const fx = DL.cur !== 'LAK', back = DL.id && DL.st === 'back' && (DL.hist || []).filter(x => x.a === 'back').pop(); if (fx && !DL.rate) DL.rate = fRates()[DL.cur] || '';
  dlg(t('fnAskNew'), `${back ? `<p class="tip bad">${ic('arrow-left')}<span>${t('fnBackBy', nm(back.by))} ${esc(back.n || '')}</span></p>` : ''}<div class="g2">${field(t('fnAskK'), `<select id="aqK" data-m="D.k">${opts(FINC.KINDS.map(k => [k, tr('fq_' + k)]), DL.k)}</select>`)}${field(t('dept'), `<select id="aqD" data-m="D.dep">${opts([['', tr('fnDep')], ...DKEYS[ST.prop].map(k => [k, dn(k)])], DL.dep)}</select>`)}</div>${field(t('fnAskTt'), `<input id="aqT" data-m="D.tt" maxlength="160" value="${esc(DL.tt)}" placeholder="${t('fnAskTtPh')}">`, 1)}
  <div class="g2">${field(t('hAmt'), fIn('aqA', 'amt', DL.amt))}${field(t('fnCur'), `<select id="aqU" data-c="fAskU">${opts(fC().cur.map(c => [c, curN(c)]), DL.cur)}</select>`)}${fx ? field(t('fnRate', DL.cur), fIn('aqR', 'rate', DL.rate), 1) : ''}${field(t('fnAskWho'), `<input id="aqW" data-m="D.who" maxlength="120" value="${esc(DL.who)}">`)}${field(t('fnPayee'), `<input id="aqS" data-m="D.sup" maxlength="160" value="${esc(DL.sup)}">`)}${field(t('fnNeedD'), `<input type="date" id="aqN" data-m="D.need" value="${DL.need}">`)}</div>
  ${field(t('fnWhy'), `<textarea id="aqY" rows="3" maxlength="1000" data-m="D.why">${esc(DL.why)}</textarea>`, 1)}${field(t('fnQuote'), `<textarea id="aqQ" rows="2" maxlength="1000" data-m="D.q" placeholder="${t('fnQuotePh')}">${esc(DL.q)}</textarea>`)}${fPh()}`, (fOwn() ? btn('fAskSave', 'ok', t('fnAskOkNow'), 'btn') : '') + btn('fAskSave', 'wait', ic('send') + t('fnAskSend'), 'btn pri'), 'wide');
}
A.fAskU = c => { DL.cur = c; DL.rate = ''; fAskForm(); };
A.fAskSave = async st => { const a = fNum(DL.amt), r = DL.cur === 'LAK' ? 1 : fNum(DL.rate), free = DL.k === 'disc' || DL.k === 'oth'; if (!DL.tt.trim()) return err('aqT', tr('eTx')); if (a == null || a < 0 || !a && !free) return err('aqA', tr('heNum')); if (!r) return err('aqR', tr('feRate')); if (!DL.why.trim()) return err('aqY', tr('eTx')); const k = fk('ask', fNew()), o = { ...(fget(k) || {}), k: DL.k, tt: DL.tt.trim(), dep: DL.dep, who: DL.who.trim(), sup: DL.sup.trim(), amt: a, cur: DL.cur, rate: r, need: DL.need, why: DL.why.trim(), q: DL.q.trim(), ph: DL.ph, st: 'wait' }; if (!await finSave([[k, o]], st === 'ok' ? '' : 'fnAskSent')) return; if (st === 'ok' && !await finSave([[k, { ...fget(k), st: 'ok' }]], 'fnAskOkd')) return; closeDlg(); redraw(); };
function fAskSteps(v) {
  const of = a => (v.hist || []).filter(x => x.a === a).pop(), by = x => x ? [esc(nm(x.by)), fdt(x.at), x.n ? esc(x.n) : ''].filter(Boolean).join(' · ') : '–', li2 = (c, n, a, b) => `<li class="${c}"><i>${c === 'ok' ? ic('check') : c === 'bad' ? ic('x') : n}</i><span><b>${a}</b><small>${b}</small></span></li>`, pc = { wait: 50, back: 25, ok: 100 }[v.st], no = v.st === 'no', amt = FINC.kip(v);
  return `<div class="otw">${pc ? `<div class="otp"><span class="bar ${pc === 100 ? 'full' : ''}"><i style="width:${pc}%"></i></span><b class="num">${pc}%</b></div>` : ''}<ol class="sts">${li2('ok', 1, t('fnStep1'), by({ by: v.by, at: v.at }))}${v.st === 'ok' ? li2('ok', 2, t('fnStep2'), by(of('ok'))) : no ? li2('bad', 2, t('fnStep2'), t('fs_no') + ' · ' + by(of('no'))) : v.st === 'back' ? li2('bad', 2, t('fnStep2'), t('fs_back') + ' · ' + by(of('back'))) : li2(v.st === 'wait' ? 'cur' : '', 2, t('fnStep2'), v.st === 'off' ? t('fs_off') + ' · ' + by(of('off')) : t('fs_wait'))}${amt ? li2(v.st === 'ok' && !fToPay(v) ? 'ok' : v.st === 'ok' ? 'cur' : '', 3, t('fnStep3'), t('fnPaidOf', money(v.paid || 0), money(amt))) : ''}</ol></div>`;
}
function fAskSee(id, v) {
  const R = [], add = (a, b) => { if (b) R.push(fRw(a, b)); }, own = fOwn(), x = 'ask|' + id; DL = { n2: '' };
  add(t('fnAskK'), t('fq_' + v.k)); add(t('hAmt'), v.amt ? esc(amtOf(v)) : ''); if (v.cur !== 'LAK' && v.amt) add(t('fnKip', mny(v.rate)), money(FINC.kip(v))); add(t('dept'), v.dep ? esc(dn(v.dep)) : ''); add(t('fnAskWho'), esc(v.who)); add(t('fnPayee'), esc(v.sup)); add(t('fnNeedD'), fd(v.need));
  const pays = fLive('exp').filter(e => e.ask === id), act = v.st === 'wait' && own, mine = v.st === 'wait' || v.st === 'back', B = fC(), M = FINC.month(B, [...fF().m], ST.prop, today().slice(0, 7));
  dlg(esc(v.tt), `<div>${R.join('')}</div>${v.why ? `<div><p class="sg">${t('fnWhy')}</p><p class="pre">${esc(v.why)}</p></div>` : ''}${v.q ? `<div><p class="sg">${t('fnQuote')}</p><p class="pre">${esc(v.q)}</p></div>` : ''}${thumbs(v.ph)}${act && v.amt ? `<p class="mut">${t('fnSoFar', money(M.incT), money(M.expT))}</p>` : ''}${fAskSteps(v)}${pays.length ? `<div><p class="sg">${t('fnPays')}</p>${pays.map(e => fExpRow(e)).join('')}</div>` : ''}${act ? field(t('fnAskNote'), '<input id="aqZ" data-m="D.n2" maxlength="300">') : ''}${fHist(v)}`,
    btn('fAskPrint', id, ic('printer') + t('print'), 'btn outb') + (act ? btn('fAskDo', id + '|no', t('hRefuse'), 'btn') + btn('fAskDo', id + '|back', t('fnAskBack'), 'btn') + btn('fAskDo', id + '|ok', ic('check') + t('fnAskOk'), 'btn pri') : (mine || v.st === 'ok' && !v.paid ? btn('fAskDo', id + '|off', t('hTakeBack'), 'btn') : '') + (mine ? btn('fAsk', id, t(v.st === 'back' ? 'fnFixSend' : 'edit'), 'btn pri') : fToPay(v) ? btn('fExp', x, t('fnPayIt'), 'btn pri') : '')), 'wide');
}
A.fAskDo = x => { const [id, st] = x.split('|'), k = fk('ask', id), n2 = (DL.n2 || '').trim(); if ((st === 'no' || st === 'back') && !n2) return err('aqZ', tr('fkWhyE')); fDone([[k, { ...fget(k), st, n2: n2 || undefined }]], { ok: 'fnAskOkd', no: 'fnAskNod', back: 'fnAskBackd', off: 'saved' }[st]); };
/** Day and time in full: on paper "10:05" alone says nothing. */
const fAt = s => s ? fd(s.slice(0, 10)) + ' ' + s.slice(11, 16) : '';
A.fAskPrint = id => { const v = fget(fk('ask', id)), of = a => (v.hist || []).filter(x => x.a === a).pop(), ok = of('ok'), r = (a, b) => b ? `<tr><th>${a}</th><td>${b}</td></tr>` : ''; printOut(t('fnAskForm'), `<h2>${esc(v.tt)}</h2><table>${r(t('fnRef'), esc(id.toUpperCase()))}${r(t('fnAskK'), t('fq_' + v.k))}${r(t('date'), fAt(v.at))}${r(t('dept'), v.dep ? esc(dn(v.dep)) : '')}${r(t('fnAskWho'), esc(v.who))}${r(t('fnPayee'), esc(v.sup))}${r(t('hAmt'), v.amt ? esc(amtOf(v)) + (v.cur !== 'LAK' ? ` (${money(FINC.kip(v))} ${t('kip')})` : '') : '')}${r(t('fnNeedD'), fd(v.need))}${r(t('fnWhy'), esc(v.why).replace(/\n/g, '<br>'))}${r(t('fnQuote'), esc(v.q).replace(/\n/g, '<br>'))}${r(t('hState'), t('fs_' + v.st) + (ok ? ' · ' + esc(nm(ok.by)) + ' ' + fAt(ok.at) + (ok.n ? ' · ' + esc(ok.n) : '') : ''))}</table><div class="sg"><div>${t('fnSgAsk')}</div><div>${t('fnSgAcc')}</div><div>${t('fnSgOwn')}</div></div>`); };
