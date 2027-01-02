/* Page frame: sign-in, header, menus, dialogs, home page. */
const $ = id => document.getElementById(id);
const A = {};       /* click actions: data-a="name" data-x="argument" */
const VIEW = {};    /* one drawing function per tab */
const btn = (a, x, inner, cls, more) => `<button type="button" class="${cls || 'btn'}" data-a="${a}" data-x="${esc(x == null ? '' : x)}" ${more || ''}>${inner}</button>`;
const pill = (c, tx) => `<span class="pill ${c}">${tx}</span>`;
const STC = { none: 'idle', on_time: 'ok', early: 'ok', late: 'warn', overdue: 'bad', missed: 'bad', soon: 'soon', pending: 'idle' };
const stPill = s => pill(STC[s], t('st_' + s));
const empty = (tx, i) => `<p class="empty">${ic(i || 'circle-check')}<span>${tx}</span></p>`;
const seg = (a, cur, list) => `<div class="seg" role="group">${list.map(([v, n]) => `<button type="button" data-a="${a}" data-x="${esc(v)}" aria-pressed="${v === cur}">${n}</button>`).join('')}</div>`;
const opts = (list, cur) => list.map(([v, n]) => `<option value="${esc(v)}"${String(v) === String(cur ?? '') ? ' selected' : ''}>${esc(n)}</option>`).join('');
const field = (label, inner, req) => `<label class="fl"><span>${label}${req ? ' <em>*</em>' : ''}</span>${inner}</label>`;

let toastT;
function toast(tx, c) { const e = $('toast'); e.textContent = tx; e.className = 'toast ' + (c || ''); try { e.hidePopover(); } catch (x) { /* not open */ } try { e.showPopover(); } catch (x) { e.style.display = 'block'; } clearTimeout(toastT); toastT = setTimeout(() => { try { e.hidePopover(); } catch (x) { e.style.display = ''; } }, 3000); }
function dlg(title, body, foot, cls) { const d = $('dlg'); d.className = cls || ''; d.innerHTML = `<div class="dh"><h2 id="dlgT">${title}</h2>${btn('close', '', ic('x'), 'ib', `aria-label="${t('close')}"`)}</div><div class="db">${body}</div>${foot ? `<div class="df">${foot}</div>` : ''}`; if (!d.open) d.showModal(); d.querySelector('.db').scrollTop = 0; }
const closeDlg = () => { const d = $('dlg'); if (d.open) d.close(); DL = {}; };
let DL = {};        /* values typed in the open dialog */
A.close = closeDlg;
/** Mark a field as wrong and say why, next to the field. */
function err(id, tx) { const e = $(id); if (!e) return toast(tx, 'bad'); const w = e.closest('.fl') || e.parentElement; w.classList.add('wrong'); let m = w.querySelector('.em'); if (!m) { m = document.createElement('span'); m.className = 'em'; w.append(m); } m.textContent = tx; e.focus(); e.scrollIntoView({ block: 'center' }); }

/* ---------- files and printing ---------- */
const FRAMED = !GS && (window.self !== window.top || !!window.claude);   /* Google's own frame lets the page print and save */
let DOWN = null, ASKAI = null;
if (FRAMED) { window.claude?.use('downloads').then(d => { DOWN = d; if (d) document.body.classList.add('out'); }).catch(() => {}); window.claude?.use('sample').then(s => { ASKAI = s; document.body.classList.toggle('ai', !!s); }).catch(() => {}); } else document.body.classList.add('out');
async function saveFile(name, data) {
  if (FRAMED) { try { await DOWN.save({ filename: name, data }); return true; } catch (e) { if (e && e.code !== 'declined') toast(tr('saveFail'), 'bad'); return false; } }
  const u = URL.createObjectURL(new Blob([data])), a = document.createElement('a'); a.href = u; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); return true;
}
/** Print directly when possible; inside the Claude viewer, save a print-ready page instead. */
async function printOut(title, body, wide) {
  const P = PROPS[ST.prop], css = `@page{size:A4 ${wide ? 'landscape' : 'portrait'};margin:12mm}.pp{font:12px/1.5 'Noto Sans Thai','Noto Sans Lao',Tahoma,sans-serif;color:#111;--logo1:#1F3B2C;--logo2:#D9A520;--logo3:#5FA093;--logo4:#8A6A1C}.pp .plogo{height:70px;color:${ST.prop === 'davoni' ? '#8A6530' : '#1F3B2C'}}.pp header{display:flex;gap:18px;align-items:center;border-bottom:2px solid #333;padding-bottom:8px;margin-bottom:12px}.pp h1{font-size:18px;margin:0}.pp table{width:100%;border-collapse:collapse;margin:8px 0}.pp td,.pp th{border:1px solid #999;padding:4px 6px;text-align:left}.pp th{background:#eee}.pp .n{text-align:right}.pp .x{color:#B02A1E;font-weight:700}.pp .sg{display:flex;gap:30px;margin-top:36px}.pp .sg div{flex:1;border-top:1px solid #333;padding-top:4px}.pp img{max-height:60px}`;
  const inner = `<div class="pp"><header>${logo(ST.prop, 'plogo')}<div><h1>${title}</h1>${esc(P.full)}<br>${t('printedOn')} ${fd(today())} ${nowHM()} · ${ST.user ? esc(nm(ST.user.id)) : ''}</div></header>${body}</div>`;
  if (!FRAMED) { $('print').innerHTML = `<style>${css}</style>${inner}`; window.print(); return; }
  if (await saveFile('print-' + today() + '.html', `<!DOCTYPE html><html lang="${ST.lang}"><meta charset="utf-8"><title>${title}</title><style>${css}</style><body>${inner}</body></html>`)) toast(tr('printSaved'));
}
const csv = rowsA => '\uFEFF' + rowsA.map(r => r.map(c => { let s = String(c ?? ''); if (/^[=+@\t]|^-\D/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; }).join(',')).join('\r\n');

/* ---------- photos: kept small so they fit in this browser ---------- */
async function shrink(file, max) {
  const bmp = await createImageBitmap(file), k = Math.min(1, (max || (GS ? 1100 : 560)) / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .62);
}
const photoIn = (id, tx) => `<label class="btn photo">${ic('camera')}<span>${tx || t('addPhoto')}</span><input type="file" accept="image/*" id="${id}" data-photo="${id}"></label>`;
const thumbs = (list, rm) => list && list.length ? `<div class="thumbs">${list.map((p, i) => `<span><img ${pic(p)} alt="${t('photo')} ${i + 1}">${rm ? btn(rm, i, ic('x'), 'rm', `aria-label="${t('remove')}"`) : ''}</span>`).join('')}</div>` : '';
const PHOTO = {};   /* where a chosen photo goes, by input id */

/* ---------- sign-in ---------- */
let LX = { p: ST.prop, msg: '' };
function loginView() {
  return `<div class="login" data-sel="${LX.p}">${PK.map(p => `<section class="lp" data-p="${p}">${scene(p)}
    <button type="button" class="lpick" data-a="lpick" data-x="${p}" aria-pressed="${p === LX.p}">${logo(p, 'llogo')}<span class="lgo">${p === LX.p ? ic('check') + t('chosen') : t('enterProp', PROPS[p].kind)}</span></button></section>`).join('')}
    <form class="lcard" id="lform" data-p="${LX.p}"><div class="ltop"><h1>${t('signIn')}</h1>${langSeg()}</div>
      <p>${t('signInSub', PROPS[LX.p].full)}</p>
      ${field(t('code'), `<input id="code" type="password" inputmode="numeric" autocomplete="off" placeholder="${t('codePh')}">`)}
      ${LX.msg ? `<p class="em" role="alert">${esc(LX.msg)}</p>` : ''}
      <button class="btn pri big" type="submit" ${LX.busy ? 'disabled' : ''}>${t(LX.busy ? 'signingIn' : 'signIn')}</button>
      ${phoneBtn('btn outb inst')}
      ${GS ? '' : `<div class="ldemo"><span>${t('demoPick')}</span>${Object.entries(USERS).map(([c, u]) => btn('demo', c, `<b>${h(LEVELS[u.lv])}</b><i>${c}</i>`, 'dchip')).join('')}${btn('demoMe', '', `<b>${t('meStaff')}</b>`, 'dchip')}${btn('demoKio', '', `<b>${t('kioShort')}</b>`, 'dchip')}</div>`}</form></div>`;
}
const langSeg = () => `<div class="seg lang" role="group" aria-label="${t('language')}">${[['lo', 'ລາວ'], ['th', 'ไทย'], ['en', 'EN']].map(([k, n]) => `<button type="button" lang="${k}" data-a="lang" data-x="${k}" aria-pressed="${k === ST.lang}">${n}</button>`).join('')}</div>`;
A.lang = k => { ST.lang = k; saveUI(); render(); };
A.lpick = p => { if (LX.busy) return; LX = { p, msg: '' }; ST.prop = p; saveUI(); render(); $('code')?.focus({ preventScroll: true }); };
A.demo = c => signIn(c);
let fails = LS.get('fails', { n: 0, until: 0 });
function signIn(code) {
  if (GS && String(code).trim()) return Sync.signIn(String(code).trim());
  if (Date.now() < fails.until) { LX.msg = tr('eLocked', Math.ceil((fails.until - Date.now()) / 6e4)); return render(); }
  code = String(code).trim(); if (!code) { LX.msg = tr('eCodeEmpty'); return render(); }
  const me = /^\d{8}$/.test(code) ? demoCode(code) : null; if (me) return meIn('demo', me.id, me.place);
  const u = Object.prototype.hasOwnProperty.call(USERS, code) ? USERS[code] : null;
  if (!u) { fails.n++; if (fails.n >= 6) fails = { n: 0, until: Date.now() + 9e5 }; LS.set('fails', fails); LX.msg = tr('eCodeBad'); return render(); }
  fails = { n: 0, until: 0 }; LS.set('fails', fails);
  ST.user = { id: u.id, lv: u.lv }; ST.prop = LX.p; ST.tab = tabsFor()[0][0]; LX.msg = ''; saveUI(); log('login'); render(); scrollTo(0, 0); hrWarm(); finWarm();
}
A.logout = () => { if (GS && Sync.tok) { const n = Sync.pending(); if (n && !Sync.sure) { Sync.sure = 1; setTimeout(() => { Sync.sure = 0; }, 6000); PK.forEach(p => Sync.flush(p)); return toast(tr('eUnsent', n), 'bad'); } Sync.forget(); } closeDlg(); LX = { p: ST.prop, msg: '' }; ST.user = null; FM = null; AU = {}; DL = {}; hrForget(); finForget(); CH.msgs = []; Object.assign(DF, { q: '', cat: '', d: '', ph: '', type: '' }); FBN = { kind: 'bug', tx: '', ph: '' }; saveUI(); render(); };
A.prop = p => { if (p === ST.prop || !both()) return; ST.prop = p; FM = null; AU = {}; closeDlg(); FV.sf = null; FV.dr = {}; FV.err = ''; saveUI(); render(); scrollTo(0, 0); hrWarm(); finWarm(); };

/* ---------- frame ---------- */
const TABS = [['home', 'home'], ['checks', 'checklist'], ['dash', 'chart-bar', 'mgr'], ['sop', 'clipboard-check'], ['docs', 'files'], ['staff', 'calendar-week'], ['hr', 'users'], ['fin', 'wallet'], ['fb', 'message-report'], ['stats', 'report-analytics', 'mgr']];
/** HR works with people and accounting with money, so both skip the daily checks. */
const OWNTABS = { hr: ['hr', 'staff', 'docs', 'fb'], acc: ['fin', 'docs', 'fb'] };
const tabsFor = () => OWNTABS[ST.user.lv] ? OWNTABS[ST.user.lv].map(k => TABS.find(x => x[0] === k)) : TABS.filter(x => x[0] === 'hr' ? isHr() : x[0] === 'fin' ? finMay() : !x[2] || can(x[2]));
const phoneTabs = () => OWNTABS[ST.user.lv] || ['home', 'checks', 'sop', 'staff'];
/** Managers find only the accounting checklist behind that tab, so it is called that. */
const tabKey = k => 'tab_' + (k === 'fin' && !isFin() ? 'finCk' : k);
/** Weeks of this property that wait for HR, or that came back to the manager. */
const schTodo = p => Object.entries(db(p).appr).filter(([w, x]) => w >= addD(today(), -7) && (isHr() ? x.st === 'sent' : can('mgr') && x.st === 'back'));
function badge(k) {
  if (k === 'checks') return lanes(ST.prop).bad.length;
  if (k === 'sop' && can('mgr')) return db().audits.filter(a => a.st === 'submitted').length;
  if (k === 'sop') return db().audits.filter(a => a.st === 'returned' && a.by === ST.user.id).length;
  if (k === 'hr') return hWaiting().length;
  if (k === 'fin') return fBadge();
  if (k === 'staff') return schTodo(ST.prop).length + (isHr() ? 0 : hWaiting().length);
  if (k === 'fb' && can('area')) return db().fb.filter(x => x.st === 'open').length;
  return 0;
}
function shell() {
  const tb = tabsFor(), b = k => { const n = badge(k); return n ? `<i class="bn">${n}</i>` : ''; }, u = WHO[ST.user.id], L3 = lanes(ST.prop), nB = L3.bad.length + L3.follow.length;
  const phone = phoneTabs();
  return `<header class="top"><div class="w topin"><button type="button" class="hl" data-a="go" data-x="${tb[0][0]}" aria-label="${esc(PROPS[ST.prop].full)}">${headLogo(ST.prop)}</button>
    ${both() ? `<div class="seg props" role="group" aria-label="${t('property')}">${PK.map(p => `<button type="button" data-a="prop" data-x="${p}" aria-pressed="${p === ST.prop}">${mark(p, 'pm')}<span>${esc(PROPS[p].name)}</span></button>`).join('')}</div>` : ''}
    <div class="tr">${langSeg()}${btn('bell', '', ic('bell') + (nB ? `<i class="bn">${nB}</i>` : ''), 'ib bell', `aria-label="${t('alerts')}"`)}<div class="who"><b>${h(u.n)}</b><span>${h(LEVELS[u.lv])}</span></div>${btn('logout', '', ic('logout'), 'ib lo', `aria-label="${t('logout')}" title="${t('logout')}"`)}</div></div>
    <nav class="w tabs ${tb.length > 9 ? 'many' : ''}" aria-label="${t('menu')}">${tb.map(([k, i]) => `<button type="button" data-a="go" data-x="${k}" ${k === ST.tab ? 'aria-current="page"' : ''}>${ic(i)}<span>${t(tabKey(k))}</span>${b(k)}</button>`).join('')}</nav></header>
  <main id="main"></main>
  <footer class="foot"><div class="w">${mark(ST.prop, 'fm')}<span>${esc(PROPS[ST.prop].full)}</span>${GS ? '' : `<span class="demo">${t('demoNote')}</span>`}${!GS && can('owner') ? btn('resetAsk', '', ic('history') + t('resetDemo'), 'lnk') : ''}</div></footer>
  ${btn('chat', '', ic('message-chatbot') + `<span>${t('askDocs')}</span>`, 'fab')}
  <nav class="bot" style="grid-template-columns:repeat(${phone.length + 1},1fr)" aria-label="${t('menu')}">${phone.map(k => { const x = TABS.find(y => y[0] === k); return `<button type="button" data-a="go" data-x="${k}" ${k === ST.tab ? 'aria-current="page"' : ''}>${ic(x[1])}<span>${t(tabKey(k))}</span>${b(k)}</button>`; }).join('')}<button type="button" data-a="more" data-x="" ${phone.includes(ST.tab) ? '' : 'aria-current="page"'}>${ic('dots')}<span>${t('more')}</span></button></nav>
  <div id="off" class="off" hidden>${ic('wifi-off')}<span></span></div>`;
}
A.more = () => dlg(t('menu'), `<div class="mlist">${tabsFor().filter(x => !phoneTabs().includes(x[0])).map(([k, i]) => btn('go', k, ic(i) + `<span>${t(tabKey(k))}</span>` + ic('chevron-right'), 'mi')).join('')}${phoneBtn('mi')}${btn('logout', '', ic('logout') + `<span>${t('logout')}</span>`, 'mi')}</div><p class="mut">${h(WHO[ST.user.id].n)} · ${h(LEVELS[ST.user.lv])}</p>`);
function draw() { const m = $('main'); if (m) m.innerHTML = (VIEW[ST.tab] || VIEW.home)(); m?.querySelectorAll('canvas[data-sig]').forEach(sigInit); m?.querySelectorAll('.chips.scroll').forEach(e => { const c = e.querySelector('[aria-pressed=true]'); if (c && c.offsetLeft + c.offsetWidth > e.clientWidth) e.scrollLeft = c.offsetLeft - e.offsetLeft - 60; }); m?.querySelectorAll('[data-end]').forEach(e => { e.scrollLeft = e.scrollWidth; }); netBar(); }
function render() {
  document.documentElement.lang = ST.lang; document.body.dataset.p = ST.user ? ST.prop : LX.p; document.body.dataset.v = ST.user ? ST.tab : 'login';
  if (ST.user && !USERS[Object.keys(USERS).find(c => USERS[c].id === ST.user.id)]) ST.user = null;
  if (ST.user && !tabsFor().some(x => x[0] === ST.tab)) ST.tab = tabsFor()[0][0];
  document.title = ST.user ? tr(tabKey(ST.tab)) + ' · ' + PROPS[ST.prop].name : tr('appName');
  if (KIO.on || ME.on) { document.body.dataset.p = ST.prop; document.body.dataset.v = 'self'; document.title = tr(KIO.on ? 'kioT' : 'meTitle') + ' · ' + PROPS[ST.prop].name; }
  $('root').innerHTML = KIO.on ? kioView() : ME.on ? meView() : ST.user ? shell() : loginView();
  if (ST.user) { draw(); const n = document.querySelector('.tabs'), c = n && n.querySelector('[aria-current]'); if (c && n.scrollWidth > n.clientWidth) n.scrollLeft = c.offsetLeft - n.offsetLeft - 60; }
}
/** Redraw after a change without losing the place on the page. */
function redraw() { const y = scrollY, id = document.activeElement?.id; render(); scrollTo(0, y); if (id && id !== 'main') $(id)?.focus({ preventScroll: true }); }
A.go = k => { closeDlg(); FM = null; AU.form = AU.view = null; ST.tab = k; saveUI(); render(); scrollTo(0, 0); };
function netBar() { const e = $('off'); if (!e) return; const n = GS ? Sync.pending() : db().subs.filter(s => s.q).length, off = !navigator.onLine || GS && Sync.down; e.hidden = !off && !n; e.querySelector('span').textContent = off ? tr('offline', n) : tr('sending', n); }
addEventListener('offline', netBar);
addEventListener('online', () => { if (!ST.user || GS) return; let n = 0; PK.forEach(p => { db(p).subs.forEach(s => { if (s.q) { s.q = 0; n++; } }); commit(p); }); netBar(); if (n) toast(tr('sentBack', n), 'ok'); });
A.resetAsk = () => dlg(t('resetDemo'), `<p>${t('resetAsk')}</p>`, btn('close', '', t('cancel')) + btn('reset', '', t('resetDemo'), 'btn dan'));
A.reset = () => { PK.forEach(p => { LS.set('db_' + p); delete DBS[p]; }); demoReset(); closeDlg(); FM = null; AU = {}; render(); toast(tr('resetDone'), 'ok'); };

/* ---------- what needs doing ---------- */
function lanes(p) {
  if (ST.user.lv === 'acc') return { bad: [], soon: [], follow: fTodo(p) };
  const bad = [], soon = [], follow = fTodo(p), D = db(p), d = today();
  FKEYS[p].forEach(k => {
    const f = FORMS[k], s = state(p, k, d);
    if (s.s === 'overdue') bad.push({ i: DEPT[f.d][0], tt: h(f.n), ts: f.kind === 'hourly' ? t('missSlots', s.miss.join(', ')) : t('lateBy', dur(s.late)), a: 'form', x: k + (s.miss ? '|' + d + '|' + s.miss[0] : ''), w: s.late, d: f.d });
    if (s.s === 'soon' || (f.kind === 'hourly' && s.cur && s.left <= 30)) soon.push({ i: DEPT[f.d][0], tt: h(f.n), ts: f.kind === 'hourly' ? t('slotAt', s.cur) : t('dueIn', dur(s.left), f.due), a: 'form', x: k + (s.cur ? '|' + d + '|' + s.cur : ''), w: s.left, d: f.d });
  });
  openAlerts(p).forEach(a => { const u = unitOf(a), late = stamp() > a.due; bad.push({ i: 'alert-triangle', tt: h(u.n) + (a.kind === 'meas' ? ` <b class="num">${a.re.length ? a.re[a.re.length - 1].v : a.val} ${esc(a.u)}</b>` : ''), ts: (a.kind === 'meas' ? t('range') + ' ' + esc(rangeTx(u)) + ' · ' : '') + (late ? t('recheckLate') : t('recheckBy', fdt(a.due))), a: 'alert', x: a.id, w: 900 + (late ? 500 : 0), d: FORMS[a.f].d }); });
  const lo = lowStock(p).filter(i => !D.ordered[i.k]);
  if (lo.length) follow.push({ i: 'package', tt: t('lowN', lo.length), ts: lo.slice(0, 3).map(i => h(i.n)).join(' · '), a: 'tool', x: 'purchase' });
  const rp = D.repairs.filter(x => x.st !== 'done');
  if (rp.length) follow.push({ i: 'tool', tt: t('repN', rp.length), ts: t('oldest', dur(Math.max(...rp.map(x => minsSince(x.at))))), a: 'tool', x: 'repair' });
  const wk = schTodo(p), hw = HR[p] && p === ST.prop ? hWaiting(p).length : 0;
  if (wk.length) follow.push({ i: 'calendar-week', tt: t(isHr() ? 'schAskN' : 'schBackN', wk.length), ts: wk.map(([k]) => fds(k) + ' – ' + fds(addD(k, 6))).join(' · '), a: 'schSee', x: wk[0][0] });
  if (hw) follow.push(isHr() ? { i: 'users', tt: t('hWaitN', hw), ts: t('hWaitNs'), a: 'hrGo', x: 'now' } : { i: 'users', tt: t('hTodoN', hw), ts: t('hTodoS'), a: 'go', x: 'staff' });
  const sub = D.audits.filter(a => a.st === 'submitted'), ret = D.audits.filter(a => a.st === 'returned'), fo = D.audits.filter(a => a.follow && a.follow < d && !D.audits.some(b => b.staff === a.staff && b.d > a.d));
  if (sub.length && can('mgr')) follow.push({ i: 'clipboard-check', tt: t('subN', sub.length), ts: sub.slice(0, 3).map(a => esc(nm(a.staff))).join(' · '), a: 'sopTab', x: 'queue' });
  if (ret.length) follow.push({ i: 'arrow-left', tt: t('retN', ret.length), ts: ret.map(a => esc(nm(a.staff))).join(' · '), a: 'sopTab', x: 'eval' });
  if (fo.length) follow.push({ i: 'refresh', tt: t('foN', fo.length), ts: fo.slice(0, 3).map(a => esc(nm(a.staff))).join(' · '), a: 'sopTab', x: 'stats' });
  if (!D.pub[addD(d, 1)]) follow.push({ i: 'calendar-week', tt: t('schedNo'), ts: t('schedNoS'), a: 'go', x: 'staff' });
  if (ST.user.lv === 'hr') return { bad: [], soon: [], follow: follow.filter(x => x.i === 'calendar-week' || x.a === 'hrGo') };
  bad.sort((a, b) => b.w - a.w); soon.sort((a, b) => a.w - b.w); return { bad, soon, follow };
}
const li = x => `<button type="button" class="li" data-a="${x.a}" data-x="${esc(x.x)}">${ic(x.i)}<span><b>${x.tt}</b><small>${x.ts}</small></span>${ic('chevron-right', 'go')}</button>`;
A.bell = () => { const l = lanes(ST.prop); dlg(t('alerts'), [...l.bad, ...l.follow].map(li).join('') || empty(t('allGood'))); };
const HX = { all: {} };
A.laneAll = k => { HX.all[k] = !HX.all[k]; redraw(); };
A.dept = d => { CKD = d; A.go('checks'); };

VIEW.home = () => {
  const p = ST.prop, D = db(p), d = today(), sc = dayScore(p, d), l = lanes(p), hr = clock().getHours();
  const hot = [...l.bad, ...l.soon, ...l.follow].slice(0, 3);
  const nts = D.notices.filter(n => n.from <= d && n.to >= d).sort((a, b) => (b.pin || 0) - (a.pin || 0)), ho = D.hand.filter(x => minsSince(x.at) < 2160).slice(-4).reverse();
  const y = addD(d, -1), ys = dayScore(p, y), yl = D.subs.filter(s => s.d === y && s.f === 'sto_count')[0], loss = yl ? Object.entries(yl.data.k).filter(([, v]) => num(v.loss) > 0) : [], mo = d.slice(0, 7), au = D.audits.filter(a => a.d.slice(0, 7) === mo), ppl = new Set(au.map(a => a.staff)).size;
  const closing = FKEYS[p].filter(k => FORMS[k].close), sh = onShift(p);
  const lane = (k, c) => { const a = l[k], full = HX.all[k], cap = 4; return `<section class="lane ${c}"><h2>${t('lane_' + k)}<b>${a.length}</b></h2>${(full ? a : a.slice(0, cap)).map(li).join('') || empty(t('laneNone'))}${a.length > cap ? btn('laneAll', k, full ? t('less') : t('showAll', a.length), 'lnk') : ''}</section>`; };
  return `<section class="hero"><div class="hs">${scene(p, p === 'davoni' ? '60 440 840 560' : '0 400 900 600')}</div><div class="w hin"><div class="ht"><p class="hd">${esc(longDate(d))} · ${t(hr < 15 ? 'shiftM' : hr < 23 ? 'shiftA' : 'shiftN')}</p>
    <h1>${t('heroT', sc.done, sc.all)}</h1>
    <div class="tiles" aria-label="${t('heroTiles')}">${FKEYS[p].map(k => { const s = state(p, k, d); return `<button type="button" class="${STC[s.s]}" data-a="form" data-x="${k}" title="${h(FORMS[k].n)} · ${t('st_' + s.s)}" aria-label="${h(FORMS[k].n)} ${t('st_' + s.s)}"></button>`; }).join('')}</div>
    <p class="key"><span class="ok">${t('st_on_time')}</span><span class="bad">${t('st_overdue')}</span><span class="idle">${t('st_pending')}</span></p>
    <div class="todo">${hot.map(x => `<button type="button" data-a="${x.a}" data-x="${esc(x.x)}">${ic(x.i)}<span><b>${x.tt}</b><small>${x.ts}</small></span></button>`).join('') || `<p>${t('allGood')}</p>`}</div></div></div></section>
  <div class="w">
  <div class="tools">${[['handover', 'notes'], ['repair', 'tool'], ['purchase', 'shopping-cart'], ['issue', 'package'], ['templog', 'temperature'], ...(can('mgr') ? [['notice', 'speakerphone']] : [])].map(([k, i]) => btn('tool', k, ic(i) + `<span>${t('tool_' + k)}</span>`, 'tl')).join('')}</div>
  ${nts.length || ho.length ? `<div class="notes">${nts.map(n => `<article class="nt">${ic(n.pin ? 'pin' : 'speakerphone')}<div><h3>${h(n.n)}</h3><p>${h(n.tx)}</p><small>${esc(nm(n.by))} · ${t('until', fd(n.to))}</small></div>${can('mgr') ? btn('hideNote', n.id, ic('x'), 'ib', `aria-label="${t('hide')}"`) : ''}</article>`).join('')}${ho.map(x => `<article class="nt ho">${ic('notes')}<div><h3>${t('tool_handover')} · ${esc(x.d ? dn(x.d) : tr('allDept'))}</h3><p>${h(x.tx)}</p><small>${esc(nm(x.by))} · ${fdt(x.at)}</small></div>${btn('hideHand', x.id, ic('x'), 'ib', `aria-label="${t('hide')}"`)}</article>`).join('')}</div>` : ''}
  <div class="lanes">${lane('bad', 'bad')}${lane('soon', 'soon')}${lane('follow', 'fol')}</div>
  <h2 class="sh">${t('byDept')}</h2>
  <div class="deps">${DKEYS[p].map(k => { const s = dayScore(p, d, k), nb = l.bad.filter(x => x.d === k).length, nx = FKEYS[p].filter(f => FORMS[f].d === k).map(f => [f, state(p, f, d)]).find(([, x]) => !DONE[x.s]); return `<button type="button" class="dep ${nb ? 'bad' : s.done === s.all ? 'ok' : ''}" data-a="dept" data-x="${k}"><span class="di">${ic(DEPT[k][0])}</span><b>${esc(dn(k))}</b><span class="dc num">${s.done}/${s.all}</span><span class="bar"><i style="width:${s.pct}%"></i></span><small>${nb ? `<em>${t('urgentN', nb)}</em> · ` : ''}${nx ? h(FORMS[nx[0]].n) + ' ' + FORMS[nx[0]].due : t('deptDone')}</small><small>${t('onShiftN', onShift(p, k).length)}</small></button>`; }).join('')}</div>
  ${can('area') ? `<h2 class="sh">${t('compare')}</h2><div class="cmp">${PK.map(q => { const s = dayScore(q, d), m = lanes(q), w = lastDays(8).slice(0, 7).map(x => dayScore(q, x)).filter(x => x.all).map(x => x.pct), av = w.length ? Math.round(w.reduce((a, b) => a + b, 0) / w.length) + '%' : '–'; return `<button type="button" class="cp" data-p="${q}" data-a="prop" data-x="${q}">${mark(q, 'cm')}<span><b>${esc(PROPS[q].full)}</b><small>${q === p ? t('viewing') : t('switchTo')}</small></span><dl><div><dt>${t('kToday')}</dt><dd>${s.done}/${s.all}</dd></div><div><dt>${t('kWeek')}</dt><dd>${av}</dd></div><div><dt>${t('lane_bad')}</dt><dd>${m.bad.length}</dd></div><div><dt>${t('openRepairs')}</dt><dd>${db(q).repairs.filter(x => x.st !== 'done').length}</dd></div></dl></button>`; }).join('')}</div>` : ''}
  <div class="info">
    <section class="card"><h2>${t('closing')}</h2>${closing.map(k => { const s = state(p, k, d); return `<button type="button" class="rw" data-a="form" data-x="${k}"><span>${h(FORMS[k].n)}</span><small class="num">${FORMS[k].due}</small>${stPill(s.s)}</button>`; }).join('')}</section>
    <section class="card"><h2>${t('recap')} <small>${fds(y)}</small></h2><ul class="pl"><li>${t('recChecks', ys.done, ys.all)}</li><li>${t('recLate', ys.late, ys.over)}</li><li>${loss.length ? t('recLoss', loss.length) + ' · ' + money(loss.reduce((a, [k, v]) => a + num(v.loss) * stockBy(k).price, 0)) + ' ' + t('kip') : t('recNoLoss')}</li><li>${t('recAlerts', D.alerts.filter(a => a.d === y).length)}</li></ul></section>
    <section class="card"><h2>${t('sopMonth')}</h2><p class="bignum num">${ppl}<small>/${STAFF[p].length} ${t('people')}</small></p><p class="mut">${t('sopFailN', au.filter(a => grade(a).g === 'fail').length)}</p>${btn('go', 'sop', t('tab_sop') + ic('chevron-right'), 'lnk')}</section>
    <section class="card"><h2>${t('teamToday')}</h2><p class="bignum num">${sh.length}<small> ${t('people')}</small></p><p class="mut">${sh.slice(0, 8).map(s => h(s.n)).join(' · ')}${sh.length > 8 ? ' …' : ''}</p>${btn('go', 'staff', t('tab_staff') + ic('chevron-right'), 'lnk')}</section>
  </div>
  ${can('mgr') ? heat(p) : ''}
  <section class="card"><h2>${t('feed')}</h2><div class="feed">${feed(p, HX.feed ? 24 : 7).map(x => `<div><span class="fi ${x.c}">${ic(x.i)}</span><span><b>${esc(x.tx)}</b><small>${esc(nm(x.by))}</small></span><time>${fdt(x.at)}</time></div>`).join('')}</div>${btn('feedAll', '', HX.feed ? t('less') : t('more2'), 'lnk')}</section></div>`;
};
A.feedAll = () => { HX.feed = !HX.feed; redraw(); };
/** Two weeks of completion by department. */
function heat(p) {
  const ds = lastDays(14);
  return `<section class="card"><h2>${t('heat')}</h2><div class="scroll"><table class="heat"><thead><tr><th class="name">${t('dept')}</th>${ds.map(x => `<th class="num">${+x.slice(8)}</th>`).join('')}</tr></thead><tbody>${DKEYS[p].map(k => `<tr><th class="name" scope="row">${esc(dn(k))}</th>${ds.map(x => { const s = dayScore(p, x, k), tdy = x === today(); return `<td><i class="h${tdy || !s.all ? 't' : Math.min(4, Math.floor(s.pct / 25))}" title="${esc(dn(k))} · ${fds(x)} · ${s.done}/${s.all}">${tdy ? s.done : !s.all || s.pct === 100 ? '' : s.pct}</i></td>`; }).join('')}</tr>`).join('')}</tbody></table></div><p class="mut">${t('heatNote')}</p></section>`;
}

/* ---------- one listener for the whole page ---------- */
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const f = A[b.dataset.a]; if (f) { e.preventDefault(); f(b.dataset.x, b); } });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'lform') signIn($('code').value); else if (A['sub_' + e.target.id]) A['sub_' + e.target.id](); });
document.addEventListener('input', e => { const m = e.target.dataset.m; if (m) { const [o, ...path] = m.split('.'); let x = o === 'F' ? FM : o === 'U' ? AU.form : o === 'S' ? (ST.tab === 'fin' ? FV : HV).sf : DL; path.slice(0, -1).forEach(k => { x = x[k] ??= {}; }); x[path[path.length - 1]] = e.target.type === 'checkbox' ? (e.target.checked ? 1 : 0) : e.target.value; const w = e.target.closest('.wrong'); if (w) { w.classList.remove('wrong'); w.querySelector(':scope > .em')?.remove(); } if (o === 'F') formTyped(path); if (o === 'U') auTyped(path); } const lv = e.target.dataset.live; if (lv && A[lv]) A[lv](e.target.value, e.target); });
document.addEventListener('change', async e => { const c = e.target.dataset.c; if (c && A[c]) A[c](e.target.value, e.target); const ph = e.target.dataset.photo; if (ph && e.target.files[0]) { try { const u = await shrink(e.target.files[0]); PHOTO[ph.split(':')[0]]?.(u, ph.split(':')[1]); } catch (x) { toast(tr('photoBad'), 'bad'); } } });
