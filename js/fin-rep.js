/* Accounting reports, budget, month lock, documents and settings.
   Every report is one plain list of tables, so the screen, the printed page and the CSV file always show the same figures. */
const FREPS = ['day', 'month', 'year', 'petty', 'exp', 'bill', 'ask', 'ck'];
const pct = (a, b) => b ? Math.round(a / b * 1000) / 10 + '%' : '–', fRows = () => [...fF().m];
/** Money on hand at the end of a day. */
const fBalAt = d => { const O = fF().open, a = Object.keys(O).sort().reverse().find(x => addD(x, -1) <= d && d.slice(0, 7) <= HRC.addM(x.slice(0, 7), 1)), b = O[a]; return b ? FINC.balance(fRows(), ST.prop, b, a, d) : null; };
const fMon = ym => FINC.month(fC(), fRows(), ST.prop, ym), fBud = ym => fget(fk('bud', ym)) || { inc: {}, exp: {} };
const fRd = () => FV.rd || addD(today(), -1), fY = () => FV.y || today().slice(0, 4);
/** A table of a report: head, columns (a leading # marks a figure), rows, and a last line of totals. */
const tb = (hd, cols, rows2, foot, note) => ({ hd, cols, rows: rows2, foot, note });
const num0 = n => n ? money(n) : '–', keysOf = (g, a, b) => fC()[g].filter(x => !x.off && (!x.only || x.only === ST.prop) || a[x.k] || b && b[x.k]);

const FREP = {
  day() {
    const d = fRd(), v = fget(fk('day', d)), C = fC(), x = v ? FINC.dayOf(v) : { inc: 0, cash: 0, need: 0, got: 0, diff: 0 }, E = fLive('exp').filter(e => e.d === d), M = fLive('mv').filter(e => e.d === d), B = fBalAt(d), pay = v ? v.pay || {} : {}, T = [];
    T.push(tb(tr('fnIncL'), [tr('item'), '#' + tr('kip')], keysOf('inc', v ? v.in : {}).map(k => [L(k.n), money(v ? (v.in || {})[k.k] : 0)]), [tr('hTotal'), money(x.inc)], v ? '' : tr('fnNoDay')));
    T.push(tb(tr('fnPayL'), [tr('fnWay'), '#' + tr('fnAmtC'), '#' + tr('kip')], [...C.cur.filter(c => v && (v.cash || {})[c]).map(c => [tr('fnCashC', curN(c)), mny(v.cash[c]) + (c === 'LAK' ? '' : ' × ' + mny(v.rate[c])), money(v.cash[c] * (c === 'LAK' ? 1 : v.rate[c]))]), ...FINC.PAY.filter(k => pay[k]).map(k => [tr('fpl_' + k), '', money(pay[k])])], [tr('hTotal'), '', money(x.got)]));
    T.push(tb(tr('fnCheckL'), [tr('item'), '#' + tr('kip')], [[tr('fnIncL'), money(x.inc)], [tr('fnAdv'), money(v ? v.adv : 0)], [tr('fnUsed'), v && v.used ? '−' + money(v.used) : '0'], [tr('fnNeed'), money(x.need)], [tr('fnGot'), money(x.got)]], [tr('fnDiff'), plus(x.diff)], v && v.n ? tr('note') + ': ' + v.n : ''));
    T.push(tb(tr('ft_exp'), [tr('fnWhat'), tr('category'), tr('fnHow'), '#' + tr('kip')], E.map(e => [e.tx, fCat('exp', e.cat), tr('fh_' + e.how), money(FINC.kip(e))]), [tr('hTotal'), '', '', money(E.reduce((n, e) => n + FINC.kip(e), 0))]));
    if (M.length) T.push(tb(tr('fnMoves'), [tr('item'), tr('note'), '#' + tr('hAmt')], M.map(m => [tr('fm_' + m.k), m.n || '', amtOf(m)])));
    if (B) T.push(tb(tr('fnEnd'), [tr('item'), '#' + tr('hAmt')], [[tr('fkPetty') + ' (' + tr('kip') + ')', minus(B.petty)], ...C.cur.map(c => [tr('fnSafe') + ' (' + curN(c) + ')', mny(B.cash[c] || 0)])]));
    return { title: tr('fr_day') + ' · ' + longDate(d), T, sign: 1, by: v && v.st === 'ok' ? tr('fnSeen') : '' };
  },
  month() {
    const ym = fYm(), C = fC(), m = fMon(ym), l = fMon(HRC.addM(ym, -1)), B = fBud(ym), cols = [tr('item'), '#' + tr('frNow'), '#%', '#' + tr('frBud'), '#' + tr('frVs'), '#' + tr('frLast')], has = FINC.sum(B.inc) + FINC.sum(B.exp);
    const line = (g, tot) => keysOf(g, m[g], l[g]).map(k => { const a = m[g][k.k] || 0, b = B[g][k.k] || 0; return [L(k.n), money(a), pct(a, tot), num0(b), b ? plus(a - b) : '–', num0(l[g][k.k])]; }), ft = (n, a, b, z, tot) => [n, money(a), pct(a, tot), num0(b), b ? plus(a - b) : '–', num0(z)], bi = FINC.sum(B.inc), be = FINC.sum(B.exp);
    const T = [tb(tr('ft_day'), cols, line('inc', m.incT), ft(tr('hTotal'), m.incT, bi, l.incT, m.incT)), tb(tr('ft_exp'), cols, line('exp', m.incT), ft(tr('hTotal'), m.expT, be, l.expT, m.incT), tr('frPctS'))];
    T.push(tb(tr('frNet'), [tr('item'), '#' + tr('frNow'), '#' + tr('frBud'), '#' + tr('frLast')], [[tr('ft_day'), money(m.incT), num0(bi), num0(l.incT)], [tr('ft_exp'), money(m.expT), num0(be), num0(l.expT)]], [tr('frNet'), minus(m.net), has ? minus(bi - be) : '–', minus(l.net)], tr('frNetS')));
    T.push(tb(tr('fnPayL'), [tr('fnWay'), '#' + tr('kip'), '#%'], ['cash', ...FINC.PAY].map(k => [tr('fpl_' + k), money(m.pay[k]), pct(m.pay[k] || 0, FINC.sum(m.pay))]), [tr('hTotal'), money(FINC.sum(m.pay)), '']));
    if (C.vat) T.push(tb(tr('frVat', C.vat), [tr('item'), '#' + tr('kip')], [[tr('frVatOut'), money(m.vatOut)], [tr('frVatIn'), money(m.vatIn)]], [tr('frVatNet'), minus(m.vatOut - m.vatIn)], tr('frVatS')));
    T.push(tb(tr('frOther'), [tr('item'), '#' + tr('kip')], [[tr('frAdvIn'), money(m.adv)], [tr('frAdvUse'), money(m.used)], [tr('frRec'), money(m.rec)], [tr('frDiff'), plus(m.diff)], [tr('frDays'), String(m.n)]]));
    return { title: tr('fr_month') + ' · ' + monName(ym), T, sign: 1, by: fShut(ym) ? tr('fnShut') : '', m, ym };
  },
  year() {
    const y = fY(), Y = fF().year[y]; if (!Y) return null; const ms = Object.keys(Y), sumAll = g => ms.reduce((o, k) => { Object.entries(Y[k][g]).forEach(([a, n]) => { o[a] = (o[a] || 0) + n; }); return o; }, {}), I = sumAll('inc'), E = sumAll('exp'), iT = FINC.sum(I), eT = FINC.sum(E);
    return { title: tr('fr_year') + ' · ' + y, sign: 1, T: [tb(tr('frByMonth'), [tr('frMonth'), '#' + tr('ft_day'), '#' + tr('ft_exp'), '#' + tr('frNet'), '#%'], ms.filter(k => k <= today().slice(0, 7)).map(k => [monName(k), money(Y[k].incT), money(Y[k].expT), minus(Y[k].net), pct(Y[k].net, Y[k].incT)]), [tr('hTotal'), money(iT), money(eT), minus(iT - eT), pct(iT - eT, iT)], tr('frNetS')),
      tb(tr('ft_day'), [tr('item'), '#' + tr('kip'), '#%'], keysOf('inc', I).map(k => [L(k.n), money(I[k.k]), pct(I[k.k] || 0, iT)]), [tr('hTotal'), money(iT), '']), tb(tr('ft_exp'), [tr('item'), '#' + tr('kip'), '#%'], keysOf('exp', E).map(k => [L(k.n), money(E[k.k]), pct(E[k.k] || 0, iT)]), [tr('hTotal'), money(eT), ''], tr('frPctS'))], Y };
  },
  petty() {
    const ym = fYm(), a = ym + '-01', B = fBalAt(addD(a, -1)) || { petty: 0 }; let bal = B.petty; const l = [...fLive('exp').filter(x => x.how === 'petty').map(x => ({ d: x.d, at: x.at, tx: x.tx, no: x.no, o: FINC.kip(x), i: 0 })), ...fLive('mv').filter(x => x.k === 'top' || x.k === 'cnt').map(x => ({ d: x.d, at: x.at, tx: tr('fm_' + x.k) + (x.k === 'cnt' ? ' ' + money(x.amt) + ' (' + tr('fnDiff') + ' ' + plus(x.amt - x.sys) + ')' : ''), no: '', o: 0, i: x.k === 'top' ? x.amt : 0 }))].filter(x => inYm(x.d, ym)).sort((x, y) => x.d.localeCompare(y.d) || String(x.at).localeCompare(y.at));
    return { title: tr('fr_petty') + ' · ' + monName(ym), sign: 1, T: [tb('', [tr('date'), tr('item'), tr('fnRcNo'), '#' + tr('frIn'), '#' + tr('frOut'), '#' + tr('frBal')], [[fd(a), tr('frOpen'), '', '', '', minus(B.petty)], ...l.map(x => { bal += x.i - x.o; return [fd(x.d), x.tx, x.no, x.i ? money(x.i) : '', x.o ? money(x.o) : '', minus(bal)]; })], [tr('hTotal'), '', '', money(l.reduce((n, x) => n + x.i, 0)), money(l.reduce((n, x) => n + x.o, 0)), minus(bal)])] };
  },
  exp() {
    const ym = fYm(), l = fLive('exp').filter(x => inYm(x.d, ym)).sort((a, b) => a.d.localeCompare(b.d)), tot = l.reduce((n, x) => n + FINC.kip(x), 0);
    return { title: tr('fr_exp') + ' · ' + monName(ym), wide: 1, T: [tb('', [tr('date'), tr('fnWhat'), tr('category'), tr('fnPayee'), tr('fnRcNo'), tr('fnHow'), '#' + tr('hAmt'), '#' + tr('kip'), '#' + tr('fnVatIn')], l.map(x => [fd(x.d), x.tx, fCat('exp', x.cat), x.to, x.no, tr('fh_' + x.how), amtOf(x), money(FINC.kip(x)), x.vat ? mny(x.vat) : '']), [tr('hTotal'), '', '', '', '', '', '', money(tot), ''])] };
  },
  bill() {
    const tab = ty => { const l = fOpenBills(ty), g = fAge(l), k = b => fLeft(b) * (b.cur === 'LAK' ? 1 : b.rate); return tb(tr('fb_' + ty), [tr(ty === 'ap' ? 'fnSeller' : 'fnDebtor'), tr('fnBillNo'), tr('fnBillD'), tr('fnBillDue'), '#' + tr('frLateC'), '#' + tr('fnLeft'), '#' + tr('kip')], l.map(b => [b.who, b.no, fd(b.d), fd(b.due), String(Math.max(0, -fDue(b))), mny(fLeft(b)) + ' ' + curN(b.cur), money(k(b))]), [tr('hTotal'), '', '', '', '', '', money(FINC.sum(g))], Object.entries(g).map(([a, n]) => tr('fg_' + a) + ' ' + money(n)).join(' · ')); };
    return { title: tr('fr_bill') + ' · ' + fd(today()), wide: 1, T: [tab('ap'), tab('ar')] };
  },
  ask() {
    const ym = fYm(), l = flist('ask').filter(x => inYm(x.at, ym)).sort((a, b) => a.at.localeCompare(b.at)), end = x => (x.hist || []).filter(e => e.a === x.st).pop(), n = s => l.filter(x => x.st === s).length;
    return { title: tr('fr_ask') + ' · ' + monName(ym), wide: 1, T: [tb('', [tr('date'), tr('fnAskTt'), tr('fnAskK'), tr('fnAskWho'), '#' + tr('hAmt'), tr('hState'), tr('frWho'), '#' + tr('fnPaid')], l.map(x => { const e = x.st === 'wait' ? null : end(x); return [fd(x.at.slice(0, 10)), x.tt, tr('fq_' + x.k), x.who || nm(x.by), x.amt ? amtOf(x) : '–', tr('fs_' + x.st), e ? nm(e.by) + ' ' + fd(e.at.slice(0, 10)) + (e.n ? ' · ' + e.n : '') : '–', num0(x.paid)]; }), null, ['ok', 'wait', 'back', 'no'].map(s => tr('fs_' + s) + ' ' + n(s)).join(' · '))] };
  },
  ck() {
    const ym = fYm(), ds = HRC.range(ym + '-01', ym === today().slice(0, 7) ? today() : addD(HRC.addM(ym, 1) + '-01', -1)), c = (k, d) => { const s = ckStat(k, d); return s.done + '/' + s.all; }, bad = [];
    ds.forEach(d => ['d1', 'd2'].forEach(k => { const v = fget(ckKey(k, d)) || {}; ckItems(k).forEach(i => { const x = (v.t || {})[i.k]; if (x && x.v === 'n') bad.push([fd(d), L(i.n), x.n || '', nm(x.by)]); }); }));
    return { title: tr('fr_ck') + ' · ' + monName(ym), T: [tb(tr('frCkDay'), [tr('date'), tr('fkr_d1'), tr('fkr_d2'), tr('frCkBy'), tr('frRvBy')], ds.map(d => { const a = fget(ckKey('d1', d)) || {}, b = fget(ckKey('d2', d)) || {}, r = [a.rv, b.rv].filter(Boolean); return [fd(d), c('d1', d), c('d2', d), [...new Set([a, b].filter(x => x.at).map(x => nm(x.by)))].join(', ') || '–', [...new Set(r.map(x => nm(x.by)))].join(', ') || '–']; })), tb(tr('frCkBad'), [tr('date'), tr('item'), tr('fkWhy'), tr('frWho')], bad, null, bad.length ? '' : tr('frNone'))] };
  },
};
const fTable = (x, paper) => `${x.hd ? `<h2>${esc(x.hd)}</h2>` : ''}${x.rows.length || x.foot ? `<div class="scroll"><table class="frt"><thead><tr>${x.cols.map(c => c[0] === '#' ? `<th class="n">${esc(c.slice(1))}</th>` : `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${x.rows.map(r => `<tr>${r.map((c, i) => x.cols[i][0] === '#' ? `<td class="n">${esc(c)}</td>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>${x.foot ? `<tfoot><tr>${x.foot.map((c, i) => `<th${x.cols[i][0] === '#' ? ' class="n"' : ''}>${esc(c)}</th>`).join('')}</tr></tfoot>` : ''}</table></div>` : ''}${x.note ? `<p class="mut">${esc(x.note)}</p>` : ''}`;
/** Daily income of a month as thin columns. The table under it holds the same figures. */
function fDays(m, ym) {
  const n = +addD(HRC.addM(ym, 1) + '-01', -1).slice(8), all = Array.from({ length: n }, (_x, i) => { const d = ym + '-' + p2(i + 1); return [d, (m.days[d] || {}).inc || 0]; }), mx = Math.max(1, ...all.map(x => x[1])), best = all.reduce((a, b) => b[1] > a[1] ? b : a, all[0]), avg = m.n ? m.incT / m.n : 0;
  return fCard(t('frDaily'), null, `<p class="mut">${t('frAvg', money(avg))}${best[1] ? ' · ' + t('frBest', fds(best[0]), money(best[1])) : ''}</p><div class="dbars" role="img" aria-label="${t('frDaily')}">${all.map(([d, v]) => `<button type="button" data-a="fRdGo" data-x="${d}" title="${fds(d)}: ${money(v)}" aria-label="${fds(d)}: ${money(v)}"><i style="height:${v / mx * 100}%"></i><small>${+d.slice(8) % 5 === 0 || d.endsWith('01') ? +d.slice(8) : ''}</small></button>`).join('')}</div>`);
}
FVIEW.rep = () => {
  const k = FV.rep, R = FREP[k](), y = fY(), nav = k === 'day' ? `<div class="mnav">${btn('fRd', -1, ic('arrow-left'), 'ib', `aria-label="${t('fPrevD')}"`)}<b class="num">${esc(longDate(fRd()))}</b>${btn('fRd', 1, ic('arrow-right'), 'ib', `aria-label="${t('fNextD')}" ${fRd() >= today() ? 'disabled' : ''}`)}</div>` : k === 'year' ? `<div class="mnav">${btn('fYr', -1, ic('arrow-left'), 'ib', `aria-label="${t('fPrevY')}"`)}<b class="num">${y}</b>${btn('fYr', 1, ic('arrow-right'), 'ib', `aria-label="${t('fNextY')}" ${y >= today().slice(0, 4) ? 'disabled' : ''}`)}</div>` : k === 'bill' ? `<b class="num">${esc(longDate(today()))}</b>` : fNav();
  if (!R) { const F = fF(); if (!FV.going) { FV.going = 1; finCall('year', { p: ST.prop, y }).then(r => { F.year[r.y] = r.m; }).catch(e => { F.year[y] = {}; toast(hrWhy(e), 'bad'); }).finally(() => { FV.going = 0; if (ST.user && ST.tab === 'fin') redraw(); }); } }
  return `<div class="ch"><select id="frK" data-c="fRep" aria-label="${t('ft_rep')}">${opts(FREPS.map(x => [x, tr('fr_' + x)]), k)}</select>${nav}<div class="acts">${k === 'month' ? btn('fBudE', '', t('frBudE'), 'btn') + (fShut(fYm()) ? (fOwn() ? btn('fShutQ', 'open', t('fnReopen'), 'btn') : '') : fYm() < today().slice(0, 7) ? btn('fShutQ', 'ok', ic('lock') + t('fnShutDo'), 'btn') : '') : ''}${R ? btn('fRepCsv', '', ic('download') + 'CSV', 'btn outb') + btn('fRepPrint', '', ic('printer') + t('print'), 'btn pri outb') : ''}</div></div>
  ${!R ? `<p class="empty" role="status">${ic('refresh')}<span>${t('loading')}</span></p>` : `${k === 'month' ? `<div class="kpis kf"><div><small>${t('ft_day')}</small><b class="num">${money(R.m.incT)}</b><span>${t('kip')}</span></div><div><small>${t('ft_exp')}</small><b class="num">${money(R.m.expT)}</b><span>${t('kip')}</span></div><div><small>${t('frNet')}</small><b class="num">${minus(R.m.net)}</b><span>${t('kip')}</span></div><div><small>${t('frMargin')}</small><b class="num">${pct(R.m.net, R.m.incT)}</b><span>${t('frMarginS')}</span></div></div>${fDays(R.m, R.ym)}` : ''}${R.T.map(x => `<section class="card np"><div class="frc">${fTable(x)}</div></section>`).join('')}`}`;
};
A.fRep = k => { FV.rep = k; redraw(); }; A.fRd = n => { FV.rd = addD(fRd(), +n); const a = fA(FV.rd.slice(0, 7)); if (!fF().open[a]) { finLoad(ST.prop, FV.rd.slice(0, 7)).then(() => { if (ST.user && ST.tab === 'fin') redraw(); }); } redraw(); }; A.fRdGo = d => { FV.rep = 'day'; FV.rd = d; redraw(); scrollTo(0, 0); }; A.fYr = n => { FV.y = String(+fY() + +n); redraw(); };
A.fRepPrint = () => { const R = FREP[FV.rep](); if (R) printOut(esc(R.title), `<style>.pp h2{font-size:14px;margin:14px 0 4px;break-after:avoid}.pp tr{break-inside:avoid}.pp tfoot{display:table-row-group}.pp tfoot th{border-top:2px solid #333}.pp .mut{color:#444;margin:4px 0}.pp .n{text-align:right;white-space:nowrap}</style>${R.by ? `<p><b>${esc(R.by)}</b></p>` : ''}${R.T.map(x => fTable(x, 1)).join('')}${R.sign ? `<div class="sg"><div>${t('fnSgMake')}</div><div>${t('fnSgOwn')}</div></div>` : ''}`, R.wide); };
/** Figures in a CSV file carry no separators, so a spreadsheet can add them up. */
const plain = c => /^[+−-]?[\d,]+(\.\d+)?$/.test(c) && /\d/.test(c) ? c.replace(/[+,]/g, '').replace('−', '-') : c;
A.fRepCsv = () => { const R = FREP[FV.rep](); if (!R) return; const l = [[PROPS[ST.prop].full], [R.title], []]; R.T.forEach(x => { if (x.hd) l.push([x.hd]); l.push(x.cols.map(c => c.replace(/^#/, ''))); x.rows.forEach(r => l.push(r.map((c, i) => x.cols[i][0] === '#' ? plain(c) : c))); if (x.foot) l.push(x.foot.map((c, i) => x.cols[i][0] === '#' ? plain(c) : c)); if (x.note) l.push([x.note]); l.push([]); }); saveFile(`${FV.rep}-${ST.prop}-${FV.rep === 'day' ? fRd() : FV.rep === 'year' ? fY() : FV.rep === 'bill' ? today() : fYm()}.csv`, csv(l)); };

/* ---------- budget and month lock ---------- */
A.fBudE = () => { const ym = fYm(), B = fBud(ym); DL = { inc: { ...B.inc }, exp: { ...B.exp }, ym }; fBudForm(); };
function fBudForm() { const part = g => `<p class="sg">${t(g === 'inc' ? 'ft_day' : 'ft_exp')}</p><div class="g3 nu">${keysOf(g, DL[g]).map(x => field(h(x.n), fIn('bu_' + g + '_' + x.k, g + '.' + x.k, DL[g][x.k], 'fBudL'))).join('')}</div>`; dlg(t('frBudE') + ' · ' + esc(monName(DL.ym)), `<p class="mut">${t('frBudS')}</p>${part('inc')}${part('exp')}<div class="slip" id="buS">${fBudSum()}</div>`, btn('fBudLast', '', t('frBudLast'), 'btn') + btn('fBudSave', '', t('save'), 'btn pri'), 'wide'); }
const fBudRead = () => { const o = { inc: {}, exp: {} }; let bad = ''; ['inc', 'exp'].forEach(g => Object.keys(DL[g]).forEach(k => { const v = fNum(DL[g][k]); if (v == null || v < 0) bad = bad || 'bu_' + g + '_' + k; else if (v) o[g][k] = v; })); return { o, bad }; };
const fBudSum = () => { const { o } = fBudRead(), a = FINC.sum(o.inc), b = FINC.sum(o.exp); return fRw(t('ft_day'), money(a)) + fRw(t('ft_exp'), money(b)) + fRw(t('frNet'), minus(a - b), 'sum'); };
A.fBudL = () => { $('buS').innerHTML = fBudSum(); };
A.fBudLast = () => { const ym = DL.ym, M = fMon(HRC.addM(ym, -1)), r = o => Object.fromEntries(Object.entries(o).filter(x => x[1] > 0).map(([k, v]) => [k, Math.round(v / 1e5) * 1e5])); DL = { ym, inc: r(M.inc), exp: r(M.exp) }; fBudForm(); };
A.fBudSave = () => { const { o, bad } = fBudRead(); if (bad) return err(bad, tr('heNum')); const k = fk('bud', DL.ym); fDone([[k, { ...(fget(k) || {}), ...o }]]); };
A.fShutQ = st => {
  const ym = fYm(), M = fMon(ym), ds = HRC.range(ym + '-01', addD(HRC.addM(ym, 1) + '-01', -1)), miss = ds.filter(d => !fget(fk('day', d))).length, sent = flist('day').filter(x => inYm(x.d, ym) && x.st !== 'ok').length, nr = fLive('exp').filter(x => inYm(x.d, ym) && !x.no && !x.ph.length).length, warn = [miss && t('fnShutMiss', miss), sent && t('fnShutSent', sent), nr && t('fnShutRc', nr)].filter(Boolean);
  dlg(t(st === 'ok' ? 'fnShutDo' : 'fnReopen') + ' · ' + esc(monName(ym)), st === 'ok' ? `<div>${fRw(t('ft_day'), money(M.incT))}${fRw(t('ft_exp'), money(M.expT))}${fRw(t('frNet'), minus(M.net), 'sum')}</div>${warn.length ? `<p class="tip bad">${ic('alert-triangle')}<span>${warn.join('<br>')}</span></p>` : ''}<p class="mut">${t('fnShutS')}</p>` : `<p>${t('fnReopenS')}</p>`, btn('close', '', t('cancel')) + btn('fShutOk', st, t(st === 'ok' ? 'fnShutDo' : 'fnReopen'), 'btn ' + (st === 'ok' ? 'pri' : 'dan')));
};
A.fShutOk = st => { const k = fk('close', fYm()); fDone([[k, { ...(fget(k) || {}), st }]]); };

/* ---------- the department's documents ---------- */
const fDocRes = () => { const q = FV.dq.trim(), all = grpDocs('fin'), l = q ? docHits(all, q, 0) : all; return !l.length ? empty(t('noDoc'), 'search') : q ? `<div class="docs">${l.map(docCard).join('')}</div>` : docGroups(l, 'fin'); };
FVIEW.docs = () => `<p class="tip">${ic('lock')}<span>${t('fnDocsS')}</span></p><div class="hdb"><label class="srch">${ic('search')}<span class="sr">${t('search')}</span><input type="search" id="fdq" value="${esc(FV.dq)}" placeholder="${t('fnDocsPh')}" data-live="fDocQ" autocomplete="off"></label>${btn('grpSet', 'fin|', ic('printer') + t('docSet'), 'btn outb')}</div><div id="findocs">${fDocRes()}</div>`;
A.fDocQ = v => { FV.dq = v; $('findocs').innerHTML = fDocRes(); };

/* ================= settings ================= */
FVIEW.set = () => {
  const p = ST.prop, C = fC(), own = fOwn(); if (!FV.sf || FV.sfp !== p) { FV.sfp = p; FV.sf = JSON.parse(JSON.stringify({ lim: C.lim, fund: C.fund[p], open: { petty: 0, ...Object.fromEntries(C.cur.map(c => [c, 0])), ...C.open[p] }, vat: C.vat, vatIn: C.vatIn, day: C.day, inc: C.inc, exp: C.exp, ck: Object.fromEntries(FINC.LISTS.map(k => [k, { off: (C.ck[k] || {}).off || [], add: (C.ck[k] || {}).add || [] }])) })); }
  const S = FV.sf, N = (k, l, u, dis) => { const v = k.split('.').reduce((a, b) => a[b], S); return field(l + (u ? ` <small>(${u})</small>` : ''), `<input id="s_${k.replace(/\./g, '_')}" inputmode="decimal" data-m="S.${k}" value="${typeof v === 'number' ? mny(v) : esc(v ?? '')}" ${dis ? 'disabled' : ''}>`); }, lock = !own && C.open[p];
  const line = g => `${S[g].map((x, i) => x.only && x.only !== p ? '' : `<div class="rw"><span class="${x.off ? 'mut' : ''}">${h(x.n)}</span>${btn('fLnE', g + '|' + i, ic('edit'), 'ib', `aria-label="${t('edit')} ${h(x.n)}"`)}${btn('fLnOff', g + '|' + i, t(x.off ? 'fnOn' : 'fnOff'), 'btn', `aria-pressed="${!x.off}"`)}</div>`).join('')}${btn('fLnE', g + '|', ic('plus') + t('fnLnAdd'), 'btn')}`;
  return `<section class="card"><h2>${t('fsMoney')}</h2><div class="g3">${N('lim', t('fsLim'), t('kip'), !own)}${N('fund', t('fsFund'), t('kip'))}</div><p class="mut">${t('fsLimS')}</p></section>
  <section class="card"><h2>${t('fsOpen')}</h2><p class="mut">${t(lock ? 'fsOpenL' : 'fsOpenS', PROPS[p].name)}</p><div class="g3">${N('open.petty', t('fkPetty'), t('kip'), lock)}${C.cur.map(c => N('open.' + c, t('fnSafe'), esc(curN(c)), lock)).join('')}</div></section>
  <section class="card"><h2>${t('fsTax')}</h2><p class="tip">${ic('alert-triangle')}<span>${t('fsTaxS')}</span></p><div class="g3">${N('vat', t('fsVat'), '%')}${['close', 'pay', 'ss', 'vat', 'tax'].map(k => N('day.' + k, t('fsd_' + k), t('fsDay'))).join('')}</div><label class="cb"><input type="checkbox" data-m="S.vatIn" ${S.vatIn ? 'checked' : ''}><span>${t('fsVatIn')}</span></label></section>
  <div class="info two gap"><section class="card"><h2>${t('fsInc')}</h2>${line('inc')}</section><section class="card"><h2>${t('fsExp')}</h2>${line('exp')}</section></div>
  <section class="card"><h2>${t('fsCk')}</h2><p class="mut">${t('fsCkS')}</p>${FINC.LISTS.map(k => `<details class="fck"><summary>${h(FCK[k].n)} <small>${FCK[k].items.length - S.ck[k].off.length + S.ck[k].add.length}</small></summary>${FCK[k].items.map(i => `<label class="cb"><input type="checkbox" data-c="fCkOff" data-k="${k}|${i.k}" ${S.ck[k].off.includes(i.k) ? '' : 'checked'}><span>${i.crit ? '★ ' : ''}${h(i.n)}</span></label>`).join('')}${S.ck[k].add.map((a, i) => `<div class="rw"><span>${h(a.n)}</span>${btn('fCkDel', k + '|' + i, ic('trash'), 'ib', `aria-label="${t('remove')}"`)}</div>`).join('')}<div class="cf"><input id="ca_${k}" maxlength="200" aria-label="${t('fsCkAdd')}" placeholder="${t('fsCkAdd')}">${btn('fCkAdd', k, ic('plus') + t('add'), 'btn')}</div></details>`).join('')}</section>
  <div class="savebar">${btn('fSetUndo', '', t('cancel'), 'btn')}${btn('fSetSave', '', t('hSetSave'), 'btn pri big')}</div>`;
};
A.fSetUndo = () => { FV.sf = null; redraw(); };
A.fLnOff = x => { const [g, i] = x.split('|'), l = FV.sf[g][i]; l.off = l.off ? 0 : 1; redraw(); };
A.fLnE = x => { const [g, i] = x.split('|'), l = i === '' ? null : FV.sf[g][i], n = l ? (Array.isArray(l.n) ? l.n : [l.n, l.n, l.n]) : ['', '', '']; DL = { n: [...n] }; dlg(t(l ? 'edit' : 'fnLnAdd'), ['ไทย', 'ລາວ', 'English'].map((w, j) => field(w, `<input id="ln${j}" maxlength="60" data-m="D.n.${j}" value="${esc(n[j])}">`, !j)).join('') + `<p class="mut">${t('fsLnS')}</p>`, btn('fLnOk', x, t('fsUse'), 'btn pri')); };
A.fLnOk = x => { const [g, i] = x.split('|'), n = DL.n.map(s => s.trim()), one = n[LPOS[ST.lang]] || n.find(Boolean); if (!one) return err('ln0', tr('eTx')); const v = n.map(s => s || one); if (i === '') FV.sf[g].push({ k: 'u' + uid().slice(-7), n: v }); else FV.sf[g][i].n = v; closeDlg(); redraw(); };
A.fCkOff = (v, e) => { const [k, i] = e.dataset.k.split('|'), l = FV.sf.ck[k].off; if (e.checked) l.splice(l.indexOf(i), 1); else l.push(i); };
A.fCkDel = x => { const [k, i] = x.split('|'); FV.sf.ck[k].add.splice(+i, 1); fKeepOpen(k); }; A.fCkAdd = k => { const v = $('ca_' + k).value.trim(); if (!v) return err('ca_' + k, tr('eTx')); FV.sf.ck[k].add.push({ k: 'u' + uid().slice(-7), n: v }); fKeepOpen(k); };
const fKeepOpen = k => { redraw(); const e = $('ca_' + k); if (e) { e.closest('details').open = true; e.focus({ preventScroll: true }); } };
A.fSetSave = async () => {
  const S = FV.sf, F = fF(), C = F.C, p = ST.prop, O = {}, g = (k, v, lo, hi) => { const n = fNum(v); if (n == null || n < lo || n > hi) { err('s_' + k, tr('heRange', money(lo), money(hi))); return null; } return n; };
  if (fOwn()) { O.lim = g('lim', S.lim, 0, 1e12); if (O.lim == null) return; } const fund = g('fund', S.fund, 0, 1e12); if (fund == null) return; O.fund = { ...C.fund, [p]: fund };
  if (fOwn() || !C.open[p]) { const o = {}; for (const k of ['petty', ...C.cur]) { const v = g('open_' + k, S.open[k], 0, 1e13); if (v == null) return; if (v) o[k] = v; } if (Object.keys(o).length || C.open[p]) O.open = { ...C.open, [p]: o }; }
  O.vat = g('vat', S.vat, 0, 50); if (O.vat == null) return; O.vatIn = S.vatIn ? 1 : 0; O.day = {}; for (const k of Object.keys(C.day)) { const v = g('day_' + k, S.day[k], 1, 28); if (v == null) return; O.day[k] = v; } O.inc = S.inc; O.exp = S.exp;
  O.ck = {}; FINC.LISTS.forEach(k => { const x = S.ck[k]; if (x.off.length || x.add.length) O.ck[k] = { off: x.off, add: x.add }; });
  const next = { ...F.set }; Object.keys(O).forEach(k => { if (JSON.stringify(O[k]) !== JSON.stringify(C[k])) next[k] = O[k]; }); if (await finSave([['set/main', next]])) { FV.sf = null; redraw(); }
};
