/* SOP evaluation: score, sign, accept or send back, monthly acceptance, results. */
let AU = {};
const GC = { excellent: 'ok', good: 'ok', fair: 'warn', improve: 'bad', urgent: 'bad', fail: 'bad' };
const gPill = a => { const g = grade(a); return g.g ? pill(GC[g.g], t('g_' + g.g)) : ''; };
const aSt = { submitted: 'soon', approved: 'ok', hq: 'ok', returned: 'bad' };
const f2 = n => n == null ? '–' : n.toFixed(2);
const auSubs = () => [['eval'], ['queue', 'mgr'], ['month', 'area'], ['stats', 'mgr'], ['returns', 'mgr']].filter(x => !x[1] || can(x[1])).map(x => x[0]);
A.sopTab = k => { closeDlg(); FM = null; ST.tab = 'sop'; AU = { sub: auSubs().includes(k) ? k : 'eval' }; saveUI(); render(); scrollTo(0, 0); };
VIEW.sop = () => {
  if (AU.form) return auForm(); if (AU.view) return auView();
  const s = AU.sub || 'eval', D = db(), cnt = { queue: D.audits.filter(a => a.st === 'submitted').length, month: D.audits.filter(a => a.st === 'approved').length };
  return `<div class="w pg"><div class="ph"><h1>${t('tab_sop')}</h1></div><div class="chips scroll">${auSubs().map(k => btn('sopTab', k, t('au_' + k) + (cnt[k] ? ` <i class="bn">${cnt[k]}</i>` : ''), 'chip', `aria-pressed="${k === s}"`)).join('')}</div>${{ eval: auEval, queue: auQueue, month: auMonth, stats: auStats, returns: auReturns }[s]()}</div>`;
};
const auRow = a => `<button type="button" class="ck" data-a="auOpen" data-x="${a.id}">${ic(DEPT[a.dep][0])}<span><b>${esc(nm(a.staff))}</b><small>${esc(dn(a.dep))} · ${fd(a.d)} · ${t('by', nm(a.by))} · ${t('avgS')} ${f2(grade(a).avg)}</small></span>${gPill(a)}${pill(aSt[a.st], t('ast_' + a.st))}</button>`;
function auEval() {
  const D = db(), mo = today().slice(0, 7), dr = LS.get('aud_' + ST.prop, null), done = new Set(D.audits.filter(a => a.d.slice(0, 7) === mo).map(a => a.staff)), todo = STAFF[ST.prop].filter(s => !done.has(s.id)), sh = onShift(ST.prop).map(s => s.id), ret = D.audits.filter(a => a.st === 'returned'), mine = D.audits.filter(a => a.by === ST.user.id && a.st !== 'returned').sort((a, b) => b.at.localeCompare(a.at)).slice(0, 8);
  return `${dr ? `<p class="tip">${ic('history')}<span>${t('auDraft', nm(dr.staff) || '–')}</span>${btn('auResume', '', t('resume'), 'btn pri')}${btn('auDrop', '', t('discard'), 'lnk')}</p>` : ''}
  <section class="card"><h2>${t('auStart')}</h2><div class="deps sm">${DKEYS[ST.prop].map(k => `<button type="button" class="dep" data-a="auNew" data-x="${k}"><span class="di">${ic(DEPT[k][0])}</span><b>${esc(dn(k))}</b><small>${t('itemsN', sopItems(k).length)}</small></button>`).join('')}</div></section>
  <section class="card"><h2>${t('auTodo')}</h2><p class="mut">${t('auTodoS')}</p><div class="chips wrap">${todo.sort((a, b) => sh.includes(b.id) - sh.includes(a.id)).map(s => btn('auNew', s.d + '|' + s.id, `${h(s.n)} <small>${esc(dn(s.d))}${sh.includes(s.id) ? ' · ' + t('inNow') : ''}</small>`, 'chip')).join('') || empty(t('auAll'))}</div></section>
  ${ret.length ? `<section class="card"><h2>${t('auRet')}</h2>${ret.map(auRow).join('')}</section>` : ''}
  <section class="card"><h2>${t('auMine')}</h2>${mine.map(auRow).join('') || empty(t('noData'))}</section>`;
}
const auQueue = () => { const q = db().audits.filter(a => a.st === 'submitted').sort((a, b) => a.at.localeCompare(b.at)); return `<section class="card">${q.map(auRow).join('') || empty(t('auQ0'))}</section>`; };
const auReturns = () => { const x = db().audits.flatMap(a => a.hist.filter(q => q.a === 'returned').map(q => [a, q])).sort((a, b) => b[1].at.localeCompare(a[1].at)); return `<section class="card">${x.map(([a, q]) => `<div class="tl"><b>${esc(nm(a.staff))} · ${esc(dn(a.dep))}</b><p>${h(q.n)}</p><small>${esc(nm(q.by))} · ${fdt(q.at)} · ${t('ast_' + a.st)}</small></div>`).join('') || empty(t('noData'))}</section>`; };
function auMonth() {
  const D = db(), ms = [...new Set(D.audits.map(a => a.d.slice(0, 7)).concat(today().slice(0, 7)))].sort().reverse(), m = AU.m || ms[0], x = D.audits.filter(a => a.d.slice(0, 7) === m), c = s => x.filter(a => a.st === s).length, rd = c('approved');
  return `<section class="card"><div class="ch"><h2>${t('au_month')}</h2><select id="aum" data-c="auM" aria-label="${t('month')}">${opts(ms.map(k => [k, monName(k)]), m)}</select></div><p class="mut">${t('auFlow')}</p>
  <div class="kpis"><div><small>${t('all')}</small><b class="num">${x.length}</b></div><div><small>${t('ast_submitted')}</small><b class="num">${c('submitted')}</b></div><div><small>${t('ast_returned')}</small><b class="num">${c('returned')}</b></div><div><small>${t('ast_approved')}</small><b class="num">${rd}</b></div><div><small>${t('ast_hq')}</small><b class="num">${c('hq')}</b></div></div>
  ${rd ? `${field(t('noteOpt'), `<textarea id="aumn" rows="2" data-m="D.mn"></textarea>`)}${btn('auAccept', m, t('auAccept', rd), 'btn pri')}` : `<p class="tip">${ic('circle-check')}<span>${t('auNoReady')}</span></p>`}</section><section class="card">${x.sort((a, b) => b.d.localeCompare(a.d)).map(auRow).join('') || empty(t('noData'))}</section>`;
}
A.auM = v => { AU.m = v; redraw(); };
A.auAccept = (m, b) => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = tr('sure'); return; } let n = 0; db().audits.forEach(a => { if (a.st === 'approved' && a.d.slice(0, 7) === m) { a.st = 'hq'; a.hist.push({ a: 'hq', by: ST.user.id, at: stamp(), n: DL.mn || '' }); n++; } }); DL = {}; commit(); redraw(); toast(tr('auAccepted', n), 'ok'); };
function auStats() {
  const days = AU.days || 90, D = db(), from = addD(today(), -days), x = D.audits.filter(a => a.d >= from && a.st !== 'returned'), G = x.map(grade), avg = G.length ? G.reduce((n, g) => n + g.avg, 0) / G.length : null, pass = G.filter(g => !['fail', 'urgent', 'improve'].includes(g.g)).length, gs = ['excellent', 'good', 'fair', 'improve', 'urgent', 'fail'];
  const bad = {}; x.forEach(a => Object.entries(a.sc).forEach(([k, v]) => { if (v >= 3) { const q = a.dep + '|' + k; bad[q] = (bad[q] || 0) + 1; } }));
  const fo = D.audits.filter(a => a.follow).map(a => ({ a, done: D.audits.find(b => b.staff === a.staff && b.d > a.d) })).sort((a, b) => a.a.follow.localeCompare(b.a.follow));
  return `<div class="ph">${seg('auDays', String(days), [['30', t('d30')], ['90', t('d90')], ['180', t('d180')]])}</div><div class="kpis"><div><small>${t('auSheets')}</small><b class="num">${x.length}</b></div><div><small>${t('avgS')}</small><b class="num">${f2(avg)}</b><span>${t('lowBest')}</span></div><div><small>${t('passRate')}</small><b class="num">${G.length ? Math.round(pass / G.length * 100) + '%' : '–'}</b></div><div><small>${t('g_fail')}</small><b class="num">${G.filter(g => g.g === 'fail').length}</b></div></div>
  <div class="info two"><section class="card"><h2>${t('gradeDist')}</h2>${gs.map(g => { const n = G.filter(q => q.g === g).length; return `<div class="br"><span>${t('g_' + g)}</span><span class="bar"><i style="width:${G.length ? n / G.length * 100 : 0}%"></i></span><b class="num">${n}</b></div>`; }).join('')}</section>
  <section class="card"><h2>${t('byDept')}</h2>${DKEYS[ST.prop].map(k => { const q = x.filter(a => a.dep === k).map(grade), m = q.length ? q.reduce((n, g) => n + g.avg, 0) / q.length : null; return `<div class="br"><span>${esc(dn(k))}</span><span class="bar"><i style="width:${m ? (m - 1) / 4 * 100 : 0}%"></i></span><b class="num">${f2(m)}</b></div>`; }).join('')}<p class="mut">${t('lowBest')}</p></section>
  <section class="card"><h2>${t('auPeople')}</h2><div class="scroll"><table><thead><tr><th>${t('name')}</th><th>${t('latest')}</th><th class="n">${t('avgS')}</th></tr></thead><tbody>${STAFF[ST.prop].map(s => { const q = D.audits.filter(a => a.staff === s.id).sort((a, b) => a.d.localeCompare(b.d)); if (!q.length) return ''; const l = q[q.length - 1], pv = q[q.length - 2], df = pv ? grade(l).avg - grade(pv).avg : 0; return `<tr><td>${h(s.n)}<small>${esc(dn(s.d))}</small></td><td>${gPill(l)}</td><td class="n">${f2(grade(l).avg)}<small>${pv ? (df < -.05 ? t('better') : df > .05 ? t('worse') : t('same')) : ''}</small></td></tr>`; }).join('')}</tbody></table></div></section>
  <section class="card"><h2>${t('auMiss')}</h2>${Object.entries(bad).sort((a, b) => b[1] - a[1]).slice(0, 7).map(([q, n]) => { const [d, k] = q.split('|'); return `<div class="rw"><span>${h(sopItems(d).find(i => i.k === k).n)}<small>${esc(dn(d))}</small></span><b class="num">${n}×</b></div>`; }).join('') || empty(t('noData'))}<h2>${t('auFollow')}</h2>${fo.map(({ a, done }) => `<div class="rw"><span>${esc(nm(a.staff))}<small>${t('due')} ${fd(a.follow)}</small></span>${done ? pill('ok', t('reDone')) : a.follow < today() ? btn('auNew', a.dep + '|' + a.staff, t('evalAgain'), 'btn') : pill('soon', t('waiting'))}</div>`).join('') || empty(t('noData'))}</section></div>`;
}
A.auDays = v => { AU.days = +v; redraw(); };

/* ---------- the form ---------- */
A.auNew = x => { const [dep, staff] = x.split('|'); AU = { sub: 'eval', form: { dep, staff: staff || '', d: today(), shift: nowMin() < 900 ? 'M' : 'A', sc: {}, notes: {}, ph: {}, plan: '', follow: '', sign: '', refuse: 0, why: '' } }; closeDlg(); ST.tab = 'sop'; render(); scrollTo(0, 0); };
A.auResume = () => { AU = { sub: 'eval', form: LS.get('aud_' + ST.prop) }; render(); scrollTo(0, 0); };
A.auDrop = () => { LS.set('aud_' + ST.prop); redraw(); };
A.auBack = () => { AU.form = AU.view = null; render(); scrollTo(0, 0); };
const auSave = () => LS.set('aud_' + ST.prop, AU.form);
const auTyped = () => auSave();
const auNeedPlan = () => { const g = grade(AU.form); return g.g && ['fail', 'urgent', 'improve'].includes(g.g); };
function auSum() { const g = grade(AU.form), left = g.all - g.rated - g.na; return `<b class="num">${f2(g.avg)}</b> ${g.g ? pill(GC[g.g], t('g_' + g.g)) : ''} <span class="mut">${left ? t('leftN', left) : t('allRated')}</span>`; }
function auForm() {
  const F = AU.form, its = sopItems(F.dep), ev = FKEYS[ST.prop].filter(k => FORMS[k].d === F.dep);
  return `<div class="w pg fm"><div class="ph">${btn('auBack', '', ic('arrow-left'), 'ib', `aria-label="${t('back')}"`)}<div><h1>${t('auTitle', dn(F.dep))}</h1><p class="mut">${t('auHow')}</p></div></div>
  ${F.back ? `<p class="tip bad">${ic('arrow-left')}<span>${t('backBy', nm(F.back.by))}: ${h(F.back.n)}</span></p>` : ''}
  <section class="card g3">${field(t('auStaff'), `<select id="austaff" data-m="U.staff">${crewOpts(F.dep, F.staff)}</select>`, 1)}${field(t('date'), `<input type="date" id="aud" data-m="U.d" value="${esc(F.d)}" max="${today()}">`, 1)}${field(t('shift'), `<select id="aush" data-m="U.shift">${opts(['M', 'A', 'N'].map(k => [k, tr('sh_' + k)]), F.shift)}</select>`)}</section>
  <div class="scale">${[1, 2, 3, 4, 5].map(n => `<div class="s${n}"><b>${n}</b>${t('sc_' + n)}</div>`).join('')}<div class="sna"><b>N/A</b>${t('sc_na')}</div></div>
  <section class="card">${ev.length ? `<p class="mut">${t('evidence')}: ${ev.map(k => h(FORMS[k].n) + ' (' + t('st_' + state(ST.prop, k, today()).s) + ')').join(' · ')}</p>` : ''}<div class="allok">${btn('auAll1', '', t('auAll1'), 'btn')}</div>
  ${its.map((i, n) => `<div class="it au" id="au_${i.k}"><p>${i.crit ? `<b class="crit" title="${t('critical')}">${ic('star')}<span class="sr">${t('critical')}</span></b>` : ''}<span class="num">${n + 1}.</span> ${h(i.n)}</p><div class="sc" role="group">${[1, 2, 3, 4, 5, 'NA'].map(v => btn('auSc', i.k + '|' + v, v === 'NA' ? 'N/A' : v, 's' + (v === 'NA' ? 'na' : v), `aria-pressed="${F.sc[i.k] === v}"`)).join('')}</div><div class="ex" id="aux_${i.k}">${auExtra(i.k)}</div></div>`).join('')}</section>
  <section class="card"><div class="g2">${field(t('auPlan'), `<textarea id="auplan" rows="3" data-m="U.plan">${h(F.plan)}</textarea>`)}${field(t('auFollowD'), `<input type="date" id="aufo" data-m="U.follow" value="${esc(F.follow)}" min="${today()}">`)}</div><p class="mut">${t('auPlanS')}</p></section>
  <section class="card"><h2>${t('sign')}</h2>${F.refuse ? field(t('refuseWhy'), `<input id="auwhy" data-m="U.why" value="${esc(F.why)}" autocomplete="off">`, 1) : `<div class="sig" id="sigbox"><canvas data-sig id="sig" aria-label="${t('sign')}"></canvas><span>${t('signHere')}</span></div>`}<div class="sigb">${F.refuse ? '' : btn('sigClear', '', t('clear'), 'lnk')}${btn('auRefuse', '', t(F.refuse ? 'willSign' : 'refuse'), 'lnk')}</div></section>
  <div class="ffoot"><div class="w"><span id="ausum">${auSum()}</span>${btn('auSend', '', ic('send') + t('saveSend'), 'btn pri big')}</div></div></div>`;
}
const auExtra = k => AU.form.sc[k] >= 3 ? field(t('auSaw'), `<input id="aun_${k}" data-m="U.notes.${k}" value="${h(AU.form.notes[k])}" autocomplete="off">`, 1) + photoIn('auph:' + k) + thumbs(AU.form.ph[k] ? [AU.form.ph[k]] : [], '') : '';
PHOTO.auph = (u, k) => { AU.form.ph[k] = u; auSave(); $('aux_' + k).innerHTML = auExtra(k); };
A.auSc = (x, b) => { const [k, v] = x.split('|'); AU.form.sc[k] = v === 'NA' ? v : +v; b.parentElement.querySelectorAll('button').forEach(q => q.setAttribute('aria-pressed', q === b)); const w = $('au_' + k); w.classList.remove('wrong'); w.querySelector(':scope > .em')?.remove(); $('aux_' + k).innerHTML = auExtra(k); $('ausum').innerHTML = auSum(); auSave(); };
A.auAll1 = () => { sopItems(AU.form.dep).forEach(i => { AU.form.sc[i.k] ??= 1; }); auSave(); redraw(); };
A.auRefuse = () => { AU.form.refuse = AU.form.refuse ? 0 : 1; auSave(); redraw(); };
function sigInit(c) {
  const r = c.getBoundingClientRect(), k = devicePixelRatio || 1, x = c.getContext('2d'); c.width = r.width * k; c.height = r.height * k; x.scale(k, k); x.lineWidth = 2.4; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#14223B';
  const box = c.parentElement; if (AU.form.sign) { const im = new Image(); im.onload = () => { const q = Math.min(r.width / im.width, r.height / im.height); x.drawImage(im, 0, 0, im.width * q, im.height * q); }; picGet(AU.form.sign).then(u => { im.src = u; }).catch(() => {}); box.classList.add('on'); }
  let on = false; const at = e => { const b = c.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  c.onpointerdown = e => { on = true; c.setPointerCapture(e.pointerId); x.beginPath(); x.moveTo(...at(e)); box.classList.add('on'); }; c.onpointermove = e => { if (on) { x.lineTo(...at(e)); x.stroke(); } };
  c.onpointerup = c.onpointercancel = () => { if (!on) return; on = false; const o = document.createElement('canvas'); o.width = 360; o.height = Math.round(360 * c.height / c.width); o.getContext('2d').drawImage(c, 0, 0, o.width, o.height); AU.form.sign = o.toDataURL('image/png'); box.classList.remove('wrong'); auSave(); };
}
A.sigClear = () => { AU.form.sign = ''; auSave(); redraw(); };
A.auSend = () => {
  const F = AU.form, E = [], no = x => !String(L(x) || '').trim();
  if (!F.staff) E.push(['austaff', 'eWho']); if (!F.d || F.d > today()) E.push(['aud', 'eDate']);
  sopItems(F.dep).forEach(i => { if (F.sc[i.k] == null) E.push(['au_' + i.k, 'eScore']); else if (F.sc[i.k] >= 3 && no(F.notes[i.k])) E.push(['aun_' + i.k, 'eSaw']); });
  if (!E.length && !grade(F).rated) E.push(['au_a0', 'eAllNa']);
  if (auNeedPlan()) { if (no(F.plan)) E.push(['auplan', 'ePlan']); if (!F.follow || F.follow < today()) E.push(['aufo', 'eFollow']); }
  if (F.refuse ? no(F.why) : !F.sign) E.push(F.refuse ? ['auwhy', 'eWhy'] : ['sigbox', 'eSign']);
  if (E.length) { E.forEach(([id, m]) => { const e = $(id), w = e.closest('.fl') || e; w.classList.add('wrong'); if (!w.querySelector(':scope > .em')) { const s = document.createElement('span'); s.className = 'em'; s.textContent = tr(m); w.append(s); } }); $(E[0][0]).scrollIntoView({ block: 'center' }); toast(tr('fixN', E.length), 'bad'); return; }
  const D = db(), lv = ST.user.lv, st = lv === 'sup' ? 'submitted' : lv === 'mgr' ? 'approved' : 'hq', { back, id, ...x } = F, old = id && D.audits.find(a => a.id === id);
  const rec = { ...x, id: id || uid(), by: ST.user.id, at: stamp(), st, hist: (old ? old.hist : []).concat(st === 'submitted' ? [] : [{ a: st, by: ST.user.id, at: stamp(), n: '' }]) };
  if (old) D.audits[D.audits.indexOf(old)] = rec; else D.audits.push(rec);
  commit(); LS.set('aud_' + ST.prop); AU = { sub: 'eval', view: rec.id }; render(); scrollTo(0, 0); toast(tr('auSent_' + st), 'ok');
};

/* ---------- one finished sheet ---------- */
A.auOpen = id => { AU.view = id; render(); scrollTo(0, 0); };
function auView() {
  const a = db().audits.find(x => x.id === AU.view); if (!a) { AU.view = null; return VIEW.sop(); } const g = grade(a);
  return `<div class="w pg"><div class="ph">${btn('auBack', '', ic('arrow-left'), 'ib', `aria-label="${t('back')}"`)}<div><h1>${esc(nm(a.staff))}</h1><p class="mut">${esc(dn(a.dep))} · ${fd(a.d)} · ${t('sh_' + a.shift)} · ${t('by', nm(a.by))}</p></div>${btn('auPrint', a.id, ic('printer') + t('print'), 'btn outb')}</div>
  <section class="card res ${GC[g.g]}"><b class="num">${f2(g.avg)}</b><div>${gPill(a)} ${pill(aSt[a.st], t('ast_' + a.st))}<p>${t('ratedN', g.rated, g.all)}${g.crit.length ? ' · ' + t('critFail', g.crit.length) : ''}</p></div></section>
  <section class="card"><div class="scroll"><table><tbody>${sopItems(a.dep).map((i, n) => `<tr><td class="n">${n + 1}</td><td>${i.crit ? ic('star', 'cr') + ' ' : ''}${h(i.n)}${a.notes[i.k] ? `<small>${h(a.notes[i.k])}</small>` : ''}${a.ph && a.ph[i.k] ? thumbs([a.ph[i.k]]) : ''}</td><td><span class="sv s${a.sc[i.k] === 'NA' ? 'na' : a.sc[i.k]}">${a.sc[i.k] === 'NA' ? 'N/A' : a.sc[i.k]}</span></td></tr>`).join('')}</tbody></table></div></section>
  ${L(a.plan) || a.follow ? `<section class="card"><h2>${t('auPlan')}</h2><p>${h(a.plan) || '–'}</p>${a.follow ? `<p class="mut">${t('auFollowD')} ${fd(a.follow)}</p>` : ''}</section>` : ''}
  <section class="card"><h2>${t('steps')}</h2>${[{ a: 'sent', by: a.by, at: a.at, n: '' }, ...a.hist].sort((x, y) => x.at.localeCompare(y.at)).map(x => `<div class="tl"><b>${t('auh_' + x.a)}</b><small>${esc(nm(x.by))} · ${fdt(x.at)}</small>${L(x.n) ? `<p>${h(x.n)}</p>` : ''}</div>`).join('')}${a.sign ? `<p class="mut">${t('sign')}</p><img class="sgi" ${pic(a.sign)} alt="${t('sign')}">` : a.refuse ? `<p class="mut">${t('refuse')}: ${esc(a.why)}</p>` : ''}</section>
  ${a.st === 'submitted' && can('mgr') || a.st === 'approved' && can('area') ? `<section class="card">${field(t('auOpinion'), `<textarea id="auop" rows="2" data-m="D.op"></textarea>`)}<div class="acts">${btn('auNo', a.id, ic('arrow-left') + t('sendBack'), 'btn')}${btn('auYes', a.id, ic('check') + t('accept'), 'btn pri')}</div></section>` : ''}
  ${a.st === 'returned' ? `<div class="acts">${btn('auEdit', a.id, ic('edit') + t('editSend'), 'btn pri')}</div>` : ''}</div>`;
}
A.auYes = id => { const a = db().audits.find(x => x.id === id); a.st = can('area') ? 'hq' : 'approved'; a.hist.push({ a: a.st, by: ST.user.id, at: stamp(), n: (DL.op || '').trim() }); DL = {}; commit(); redraw(); toast(tr('saved'), 'ok'); };
A.auNo = id => { const n = (DL.op || '').trim(); if (!n) return err('auop', tr('eBack')); const a = db().audits.find(x => x.id === id); a.st = 'returned'; a.hist.push({ a: 'returned', by: ST.user.id, at: stamp(), n }); DL = {}; commit(); redraw(); toast(tr('sentBack1'), 'ok'); };
A.auEdit = id => { const a = db().audits.find(x => x.id === id), r = a.hist.filter(x => x.a === 'returned').pop(); AU = { sub: 'eval', form: { ph: {}, refuse: 0, why: '', ...JSON.parse(JSON.stringify(a)), back: r } }; render(); scrollTo(0, 0); };
A.auPrint = async id => { const a = db().audits.find(x => x.id === id), g = grade(a), sg = await picGet(a.sign).catch(() => ''); printOut(t('auTitle', dn(a.dep)), `<p><b>${esc(nm(a.staff))}</b> · ${fd(a.d)} · ${t('sh_' + a.shift)}<br>${t('avgS')} <b>${f2(g.avg)}</b> · ${t('g_' + g.g)}</p><table><tr><th>#</th><th>${t('item')}</th><th>${t('score')}</th><th>${t('note')}</th></tr>${sopItems(a.dep).map((i, n) => `<tr><td>${n + 1}</td><td>${i.crit ? '★ ' : ''}${h(i.n)}</td><td class="${a.sc[i.k] >= 4 ? 'x' : ''}">${a.sc[i.k]}</td><td>${h(a.notes[i.k])}</td></tr>`).join('')}</table><p>${t('auPlan')}: ${h(a.plan) || '–'} ${a.follow ? '· ' + t('auFollowD') + ' ' + fd(a.follow) : ''}</p><div class="sg"><div>${t('evaluator')}<br>${esc(nm(a.by))}</div><div>${sg ? `<img src="${esc(sg)}" alt=""><br>` : ''}${t('auStaff')}<br>${esc(nm(a.staff))}</div>${a.hist.filter(x => x.a !== 'returned').map(x => `<div>${t('auh_' + x.a)}<br>${esc(nm(x.by))} ${fdt(x.at)}</div>`).join('')}</div>`); };
