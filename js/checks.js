/* Daily checks: list, seven kinds of form, alerts with recheck, and the managers' summary. */
let FM = null, CKD = '';
const drKey = () => 'dr_' + ST.prop + '_' + FM.k + '_' + FM.d + '_' + (FM.slot || '');
const crewOpts = (d, cur) => { const S = STAFF[ST.prop], own = S.filter(s => s.d === d), oth = S.filter(s => s.d !== d); return `<option value="">${t('choose')}</option>` + [...own, ...oth].map(s => `<option value="${s.id}"${s.id === cur ? ' selected' : ''}>${h(s.n)} · ${esc(dn(s.d))}</option>`).join(''); };

VIEW.checks = () => {
  if (FM) return formView();
  const p = ST.prop, d = today(), sc = dayScore(p, d), al = openAlerts(p).filter(a => !CKD || FORMS[a.f].d === CKD);
  return `<div class="w pg"><div class="ph"><div><h1>${t('tab_checks')}</h1><p class="mut">${esc(longDate(d))} · ${t('heroT', sc.done, sc.all)}</p></div></div>
  <div class="chips scroll">${btn('ckd', '', t('allDept'), 'chip', `aria-pressed="${!CKD}"`)}${DKEYS[p].map(k => btn('ckd', k, ic(DEPT[k][0]) + esc(dn(k)), 'chip', `aria-pressed="${CKD === k}"`)).join('')}</div>
  ${al.length ? `<section class="alerts"><h2>${t('alertsTodo')}</h2>${al.map(alertCard).join('')}</section>` : ''}
  ${DKEYS[p].filter(k => !CKD || k === CKD).map(k => `<section class="cks"><h2>${ic(DEPT[k][0])}${esc(dn(k))}<small>${dayScore(p, d, k).done}/${dayScore(p, d, k).all}</small></h2>${FKEYS[p].filter(f => FORMS[f].d === k).map(f => { const s = state(p, f, d), F = FORMS[f]; return `<button type="button" class="ck" data-a="form" data-x="${f}">${ic(KICON[F.kind])}<span><b>${h(F.n)}</b><small>${F.kind === 'hourly' ? t('slotsN', s.n, s.of) + (s.miss.length ? ' · ' + t('missSlots', s.miss.join(', ')) : '') : t('due') + ' ' + F.due + (s.sub ? ' · ' + t('sentBy', s.sub.at, nm(s.sub.by)) : '')}</small></span>${draftOf(f) ? pill('soon', t('draft')) : ''}${stPill(s.s)}</button>`; }).join('')}</section>`).join('')}</div>`;
};
const KICON = { check: 'checklist', meas: 'temperature', oil: 'droplet', stock: 'package', duty: 'users', hourly: 'clock', rooms: 'bed' };
const draftOf = k => LS.get('dr_' + ST.prop + '_' + k + '_' + today() + '_', null);
A.ckd = k => { CKD = k; redraw(); };
function alertCard(a) { const u = unitOf(a), late = stamp() > a.due, cur = a.re.length ? a.re[a.re.length - 1].v : a.val; return `<article class="al ${late ? 'late' : ''}">${ic('alert-triangle')}<div><b>${h(u.n)}</b><p>${a.kind === 'meas' ? `<strong class="num">${esc(cur)} ${esc(a.u)}</strong> ${t('range')} ${esc(rangeTx(u))}` : h(a.val)}</p><small>${fdt(a.at)} · ${esc(nm(a.by))} · ${late ? t('recheckLate') : t('recheckBy', fdt(a.due))}${a.re.length ? ' · ' + t('reN', a.re.length) : ''}</small></div>${btn('alert', a.id, t(a.kind === 'meas' ? 'recheck' : 'closeAlert'), 'btn pri')}</article>`; }

/* ---------- alerts ---------- */
A.alert = id => {
  const a = db().alerts.find(x => x.id === id); if (!a) return; const u = unitOf(a); DL = { id };
  if (a.kind === 'meas') dlg(t('recheck') + ' · ' + h(u.n), `<p>${t('firstVal')} <b class="num">${esc(a.val)} ${esc(a.u)}</b> · ${t('range')} ${esc(rangeTx(u))}</p>${a.re.map(r => `<p class="mut">${fdt(r.at)} · ${esc(r.v)} ${esc(a.u)} · ${esc(nm(r.by))}</p>`).join('')}${field(t('newVal') + ' (' + esc(a.u) + ')', `<input id="reV" inputmode="decimal" data-m="D.v" autocomplete="off">`, 1)}${field(t('note'), `<textarea id="reN" data-m="D.n" rows="2"></textarea>`)}`, (can('mgr') ? btn('alertClose', id, t('closeNoVal'), 'btn') : '') + btn('alertRe', id, t('save'), 'btn pri'));
  else dlg(t('closeAlert') + ' · ' + h(u.n), `<p>${h(a.val)}</p>${field(t('howFixed'), `<textarea id="reN" data-m="D.n" rows="3"></textarea>`, 1)}`, btn('alertClose', id, t('closeAlert'), 'btn pri'));
};
A.alertRe = id => {
  const a = db().alerts.find(x => x.id === id), u = unitOf(a), v = num(DL.v); if (v == null) return err('reV', tr('eNum')); if (wild(u, v)) return err('reV', tr('eWild'));
  a.re.push({ at: stamp(), v, by: ST.user.id });
  if (okUnit(u, v)) { a.st = 'closed'; a.cAt = stamp(); a.cBy = ST.user.id; a.note = DL.n || ''; toast(tr('reOk'), 'ok'); } else { a.due = plus2h(stamp()); toast(tr('reBad'), 'bad'); }
  commit(); closeDlg(); redraw();
};
A.alertClose = id => { if (!(DL.n || '').trim()) return err('reN', tr('eNote')); const a = db().alerts.find(x => x.id === id); Object.assign(a, { st: 'closed', cAt: stamp(), cBy: ST.user.id, note: DL.n.trim() }); commit(); closeDlg(); toast(tr('saved'), 'ok'); redraw(); };
/** A number so far off that it is probably a typing slip. */
const wild = (u, v) => { const w = Math.max(u.max - u.min, 1); return v < u.min - w * 12 || v > u.max + w * 12; };

/* ---------- opening a form ---------- */
A.form = x => {
  const [k, d, slot] = String(x).split('|'), F = FORMS[k], day = d || today(); let sl = slot;
  if (F.kind === 'hourly' && !sl) { const s = state(ST.prop, k, day); sl = s.miss[0] || s.cur || F.slots.filter(q => mins(q) <= nowMin() + 30).pop() || F.slots[0]; }
  FM = { k, d: day, slot: sl, data: {}, wit: '', note: '', photos: [], errs: 0 };
  const old = subsOf(ST.prop, k, day).filter(s => !sl || s.slot === sl).pop(), dr = LS.get(drKey(), null);
  if (dr) Object.assign(FM, dr, { restored: 1 }); else if (old) { FM.data = JSON.parse(JSON.stringify(old.data)); FM.wit = old.wit || ''; FM.note = old.note || ''; FM.photos = (old.photos || []).slice(); }
  FM.sent = old ? { at: old.at, by: old.by } : null;
  const D = FM.data;
  if (F.kind === 'check') { D.i ??= {}; F.items.forEach(i => { D.i[i.k] ??= { v: null, n: '' }; }); }
  if (F.kind === 'hourly') { D.i ??= {}; D.who ??= ''; F.items.forEach(i => { D.i[i.k] ??= { v: null, n: '' }; }); }
  if (F.kind === 'meas' || F.kind === 'oil') { D.u ??= {}; F.units.forEach(u => { D.u[u.k] ??= { v: '' }; }); }
  if (F.kind === 'duty') D.s ??= F.sets.map((s, i) => { const c = onShift(ST.prop, F.d); return { who: c.length ? c[i % c.length].id : '', done: null, why: '', head: null }; });
  if (F.kind === 'rooms') { const prev = db().subs.filter(s => s.f === k && s.d <= day).sort((a, b) => a.d.localeCompare(b.d)).pop(); D.r ??= { ...(prev ? prev.data.r : {}) }; PROPS[ST.prop].rooms.forEach(n => { D.r[n] ??= 'dirty'; }); }
  if (F.kind === 'stock') { D.k ??= {}; stockOf(ST.prop).forEach(i => { D.k[i.k] ??= { open: db().stock[i.k] ?? '', recv: '', loss: '', left: '', why: '' }; }); }
  closeDlg(); ST.tab = 'checks'; saveUI(); render(); scrollTo(0, 0);
};
A.formBack = () => { FM = null; render(); scrollTo(0, 0); };
A.formClear = () => { LS.set(drKey()); const x = FM.k + '|' + FM.d + '|' + (FM.slot || ''); FM = null; A.form(x); };
const saveDraft = () => { const { photos, sent, restored, errs, ...x } = FM; LS.set(drKey(), { ...x, photos: photos.length < 3 ? photos : [] }); };

function formView() {
  const F = FORMS[FM.k], body = { check: fCheck, hourly: fHourly, meas: fMeas, oil: fOil, duty: fDuty, rooms: fRooms, stock: fStock }[F.kind](F);
  return `<div class="w pg fm"><div class="ph">${btn('formBack', '', ic('arrow-left'), 'ib', `aria-label="${t('back')}"`)}<div><h1>${h(F.n)}</h1><p class="mut">${esc(dn(F.d))} · ${fd(FM.d)} · ${t('due')} ${FM.slot || F.due}</p></div></div>
  ${FM.restored ? `<p class="tip">${ic('history')}<span>${t('draftBack')}</span>${btn('formClear', '', t('startOver'), 'lnk')}</p>` : FM.sent ? `<p class="tip">${ic('circle-check')}<span>${t('sentTip', FM.sent.at, nm(FM.sent.by))}</span></p>` : ''}
  ${body}
  <section class="card"><div class="g2">${F.kind === 'hourly' ? '' : field(t('witness'), `<select id="wit" data-m="F.wit">${crewOpts(F.d, FM.wit)}</select>`, F.kind !== 'rooms')}${field(t('noteOpt'), `<textarea id="fnote" rows="2" data-m="F.note">${esc(L(FM.note))}</textarea>`)}</div>
  <div class="phr">${photoIn('fph')}<span class="mut">${t('photoOpt')}</span></div>${thumbs(FM.photos, 'rmPhoto')}</section>
  <div class="ffoot"><div class="w"><span id="fprog" class="mut">${progress()}</span>${btn('formSave', '', ic('check') + t('saveSend'), 'btn pri big')}</div></div></div>`;
}
PHOTO.fph = u => { if (FM.photos.length >= 4) return toast(tr('photoMax'), 'bad'); FM.photos.push(u); saveDraft(); redraw(); };
A.rmPhoto = i => { FM.photos.splice(+i, 1); saveDraft(); redraw(); };
function progress() {
  const F = FORMS[FM.k], D = FM.data; let a = 0, n = 0;
  if (D.i) { n = F.items.length; a = F.items.filter(i => D.i[i.k].v != null).length; }
  else if (D.u) { n = F.units.length; a = F.units.filter(u => D.u[u.k].skip || num(D.u[u.k].v) != null).length; }
  else if (D.s) { n = D.s.length; a = D.s.filter(s => s.done != null && s.head != null).length; }
  else if (D.k) { const S = stockOf(ST.prop); n = S.length; a = S.filter(i => num(D.k[i.k].left) != null).length; }
  else if (D.r) { n = Object.keys(D.r).length; a = Object.values(D.r).filter(x => x !== 'dirty').length; return t('roomsN', a, n); }
  return t('filledN', a, n);
}
const setProg = () => { const e = $('fprog'); if (e) e.innerHTML = progress(); };

/* pass / fail lines, shared by checklists and hourly rounds */
const passRows = (F, all) => `<section class="card">${all ? `<div class="allok">${btn('allOk', '', ic('check') + t('allOk'), 'btn')}</div>` : ''}${F.items.map(i => { const x = FM.data.i[i.k]; return `<div class="it" id="it_${i.k}"><p>${i.crit ? `<b class="crit" title="${t('critical')}">${ic('star')}<span class="sr">${t('critical')}</span></b>` : ''}${h(i.n)}</p><div class="yn">${btn('yn', i.k + '|1', ic('check') + t('pass'), 'y', `aria-pressed="${x.v === 1}"`)}${btn('yn', i.k + '|0', ic('x') + t('failW'), 'n', `aria-pressed="${x.v === 0}"`)}</div><div class="ex" id="ex_${i.k}">${ynExtra(i.k)}</div></div>`; }).join('')}<p class="mut">${ic('star', 'cr')} ${t('critNote')}</p></section>`;
const ynExtra = k => FM.data.i[k].v === 0 ? field(t('whyFail'), `<input id="n_${k}" data-m="F.data.i.${k}.n" value="${h(FM.data.i[k].n)}" autocomplete="off">`, 1) : '';
A.yn = (x, b) => { const [k, v] = x.split('|'); FM.data.i[k].v = +v; const r = $('it_' + k); r.classList.remove('wrong'); r.querySelector(':scope > .em')?.remove(); r.querySelectorAll('.yn button').forEach(q => q.setAttribute('aria-pressed', q === b)); $('ex_' + k).innerHTML = ynExtra(k); saveDraft(); setProg(); };
A.allOk = () => { Object.values(FM.data.i).forEach(x => { if (x.v == null) x.v = 1; }); saveDraft(); redraw(); };
const fCheck = F => passRows(F, 1);
const fHourly = F => { const s = state(ST.prop, FM.k, FM.d); return `<div class="slots" role="group" aria-label="${t('rounds')}">${F.slots.map(q => { const done = subsOf(ST.prop, FM.k, FM.d).some(z => z.slot === q), miss = s.miss.includes(q), fut = FM.d === today() && mins(q) - 30 > nowMin(); return btn('slot', q, `<b class="num">${q}</b><small>${t(done ? 'st_on_time' : miss ? 'missed1' : fut ? 'notYet' : 'canDo')}</small>`, 'sl ' + (done ? 'ok' : miss ? 'bad' : ''), (fut ? 'disabled ' : '') + `aria-pressed="${q === FM.slot}"`); }).join('')}</div><section class="card">${field(t('checker'), `<select id="who" data-m="F.data.who">${crewOpts(F.d, FM.data.who)}</select>`, 1)}</section>${passRows(F, 1)}`; };
A.slot = q => A.form(FM.k + '|' + FM.d + '|' + q);

/* readings */
const lastVal = (k, u) => { const s = db().subs.filter(x => x.f === k && x.d < FM.d).sort((a, b) => a.d.localeCompare(b.d)).pop(); return s && s.data.u[u] ? s.data.u[u].v : null; };
const fMeas = F => `<section class="card">${F.units.map(u => { const x = FM.data.u[u.k], lv = lastVal(FM.k, u.k); return `<div class="ms" id="it_${u.k}"><div><p>${h(u.n)}</p><small>${t('range')} ${esc(rangeTx(u))}${lv != null && lv !== '' ? ' · ' + t('lastVal') + ' ' + esc(lv) : ''}</small></div><label class="mv"><span class="sr">${h(u.n)}</span><input id="v_${u.k}" inputmode="${u.min < 0 ? 'text' : 'decimal'}" value="${esc(x.v ?? '')}" data-m="F.data.u.${u.k}.v" ${x.skip ? 'disabled' : ''} autocomplete="off"><i>${esc(u.u)}</i></label><span id="mk_${u.k}" class="mk">${measMark(u)}</span><div class="ex" id="ex_${u.k}">${measExtra(u)}</div></div>`; }).join('')}</section>`;
const measState = u => { const x = FM.data.u[u.k], v = num(x.v); return x.skip ? 'skip' : v == null ? '' : wild(u, v) ? 'wild' : okUnit(u, v) ? 'ok' : 'bad'; };
const measMark = u => { const s = measState(u); return s === 'ok' ? pill('ok', t('normal')) : s === 'bad' ? pill('bad', t('outRange')) : s === 'wild' ? pill('warn', t('checkNum')) : ''; };
const measExtra = u => { const x = FM.data.u[u.k], s = measState(u); return s === 'bad' ? field(t('fixAct'), `<select id="a_${u.k}" data-m="F.data.u.${u.k}.a"><option value="">${t('choose')}</option>${ACTS[u.kind].map((a, i) => `<option value="${i}"${String(x.a ?? '') === String(i) ? ' selected' : ''}>${h(a)}</option>`).join('')}</select>`, 1) + `<p class="mut">${t('recheckNote')}</p>` : s === 'skip' ? field(t('whySkip'), `<input id="s_${u.k}" data-m="F.data.u.${u.k}.why" value="${esc(x.why || '')}" autocomplete="off">`, 1) + btn('skip', u.k, t('unskip'), 'lnk') : s === '' ? btn('skip', u.k, t('skip'), 'lnk') : ''; };
A.skip = k => { const x = FM.data.u[k]; x.skip = x.skip ? 0 : 1; if (x.skip) x.v = ''; saveDraft(); redraw(); };

/* frying oil */
const fOil = F => F.units.map(u => { const x = FM.data.u[u.k]; return `<section class="card" id="it_${u.k}"><h2>${h(u.n)}</h2><div class="g3">${field('TPM (%)', `<input id="v_${u.k}" inputmode="decimal" data-m="F.data.u.${u.k}.v" value="${esc(x.v ?? '')}" ${x.skip ? 'disabled' : ''} autocomplete="off">`, 1)}${field(t('oilTemp'), `<input id="t_${u.k}" inputmode="decimal" data-m="F.data.u.${u.k}.tm" value="${esc(x.tm ?? '')}" ${x.skip ? 'disabled' : ''} autocomplete="off">`)}${field(t('fixAct'), `<select id="a_${u.k}" data-m="F.data.u.${u.k}.a" ${x.skip ? 'disabled' : ''}><option value="">${t('choose')}</option>${ACTS.oil.map((a, i) => `<option value="${i}"${String(x.a ?? '') === String(i) ? ' selected' : ''}>${h(a)}</option>`).join('')}</select>`, 1)}</div><div class="cols" role="group" aria-label="${t('oilColor')}">${OILCOL.map(([c, n], i) => btn('oilc', u.k + '|' + i, `<i style="background:${c}"></i>${h(n)}`, 'oc', `aria-pressed="${x.c === i}"`)).join('')}</div><div id="mk_${u.k}">${oilMark(u)}</div>${btn('skip', u.k, t(x.skip ? 'unskip' : 'skipOil'), 'lnk')}</section>`; }).join('');
const oilMark = u => { const s = FM.data.u[u.k].skip ? '' : oilLevel(num(FM.data.u[u.k].v)); return s ? pill(s, t('oil_' + s)) : ''; };
A.oilc = (x, b) => { const [k, i] = x.split('|'); FM.data.u[k].c = +i; b.parentElement.querySelectorAll('button').forEach(q => q.setAttribute('aria-pressed', q === b)); saveDraft(); };

/* closing duties */
const fDuty = F => `<section class="card">${F.sets.map((s, i) => { const x = FM.data.s[i], tg = (f, v, tx, c) => btn('duty', i + '|' + f + '|' + v, tx, c, `aria-pressed="${x[f] === v}"`); return `<div class="du" id="it_${i}"><p>${h(s.n)}</p><div class="g3">${field(t('respon'), `<select id="w_${i}" data-m="F.data.s.${i}.who">${crewOpts(F.d, x.who)}</select>`)}<div class="fl"><span>${t('result')}</span><div class="yn">${tg('done', 1, t('didIt'), 'y')}${tg('done', 0, t('notDone'), 'n')}</div></div><div class="fl"><span>${t('headCheck')}</span><div class="yn">${tg('head', 1, t('pass'), 'y')}${tg('head', 0, t('redo'), 'n')}</div></div></div>${x.done === 0 || x.head === 0 ? field(t('whyDuty'), `<input id="y_${i}" data-m="F.data.s.${i}.why" value="${h(x.why)}" autocomplete="off">`, 1) : ''}</div>`; }).join('')}</section>`;
A.duty = x => { const [i, f, v] = x.split('|'); FM.data.s[i][f] = +v; saveDraft(); redraw(); };

/* rooms */
const RSK = Object.keys(ROOMST);
const fRooms = () => { const R = FM.data.r, c = RSK.map(s => [s, Object.values(R).filter(x => x === s).length]); return `<section class="card"><p class="mut">${t('roomHow')}</p><div class="rkey">${c.map(([s, n]) => `<span class="rm-${s}"><i></i>${h(ROOMST[s])} <b class="num">${n}</b></span>`).join('')}</div><div class="rooms">${PROPS[ST.prop].rooms.map(n => btn('room', n, `<b>${esc(n)}</b><small>${h(ROOMST[R[n]])}</small>`, 'rm rm-' + R[n])).join('')}</div></section>`; };
A.room = n => { const R = FM.data.r; R[n] = RSK[(RSK.indexOf(R[n]) + 1) % RSK.length]; saveDraft(); redraw(); [...document.querySelectorAll('.rm')].find(b => b.dataset.x === n)?.focus({ preventScroll: true }); };

/* stock */
const fStock = () => `<section class="card"><p class="mut">${t('stockHow')}</p>${DKEYS[ST.prop].filter(d => stockOf(ST.prop).some(i => i.d === d)).map(d => `<h2 class="sg">${esc(dn(d))}</h2>${stockOf(ST.prop).filter(i => i.d === d).map(i => { const x = FM.data.k[i.k], inp = (f, l, req) => `<label class="si"><span>${l}</span><input id="${f}_${i.k}" inputmode="decimal" data-m="F.data.k.${i.k}.${f}" value="${esc(x[f] ?? '')}" ${req ? 'required' : ''} autocomplete="off"></label>`; return `<div class="st" id="it_${i.k}"><p>${h(i.n)} <small>${h(i.u)} · ${t('min')} ${i.min}</small></p><div class="sg4">${inp('open', t('sOpen'))}${inp('recv', t('sRecv'))}${inp('loss', t('sLoss'))}${inp('left', t('sLeft') + ' *', 1)}</div><div id="mk_${i.k}" class="mk">${stockMark(i)}</div><div class="ex" id="ex_${i.k}">${stockExtra(i)}</div></div>`; }).join('')}`).join('')}</section>`;
const stockUsed = x => num(x.left) == null || num(x.open) == null ? null : num(x.open) + (num(x.recv) || 0) - num(x.left) - (num(x.loss) || 0);
const stockMark = i => { const x = FM.data.k[i.k], u = stockUsed(x); return u == null ? '' : (u < 0 ? pill('bad', t('sNeg')) : `<span class="mut">${t('sUsed')} <b class="num">${+u.toFixed(2)}</b></span>`) + (num(x.left) < i.min ? pill('warn', t('sLow')) : ''); };
const stockExtra = i => { const x = FM.data.k[i.k]; return num(x.loss) > 0 || stockUsed(x) < 0 ? field(t('sWhy'), `<input id="y_${i.k}" data-m="F.data.k.${i.k}.why" value="${h(x.why)}" autocomplete="off">`, 1) : ''; };

/** Something was typed: refresh only the line it belongs to, so the cursor stays put. */
function formTyped(path) {
  saveDraft(); setProg(); if (path[0] !== 'data') return; const F = FORMS[FM.k], k = path[2], fld = path[3];
  const patch = (id, html) => { const e = $(id); if (e && e.dataset.h !== html) { if (e.contains(document.activeElement)) return; e.innerHTML = html; e.dataset.h = html; } };
  if (F.kind === 'meas' && fld === 'v') { const u = F.units.find(x => x.k === k), s = measState(u), r = $('it_' + k); patch('mk_' + k, measMark(u)); if (r.dataset.s !== s) { r.dataset.s = s; $('ex_' + k).innerHTML = measExtra(u); } }
  if (F.kind === 'oil' && fld === 'v') { patch('mk_' + k, oilMark(F.units.find(x => x.k === k))); }
  if (F.kind === 'stock' && fld !== 'why') { const i = stockBy(k); patch('mk_' + k, stockMark(i)); const need = !!stockExtra(i), ex = $('ex_' + k); if (need !== !!ex.firstChild) ex.innerHTML = stockExtra(i); }
}
/** Every problem in the form as [element id, message]. */
function formErrors() {
  const F = FORMS[FM.k], D = FM.data, E = [], no = x => !String(L(x) || '').trim();
  if (D.i) F.items.forEach(i => { const x = D.i[i.k]; if (x.v == null) E.push(['it_' + i.k, 'eChoose']); else if (x.v === 0 && no(x.n)) E.push(['n_' + i.k, 'eWhy']); });
  if (F.kind === 'hourly' && !D.who) E.unshift(['who', 'eWho']);
  if (F.kind === 'meas') F.units.forEach(u => { const x = D.u[u.k], s = measState(u); if (s === 'skip') { if (no(x.why)) E.push(['s_' + u.k, 'eWhy']); } else if (!s) E.push(['v_' + u.k, 'eNum']); else if (s === 'wild') E.push(['v_' + u.k, 'eWild']); else if (s === 'bad' && (x.a == null || x.a === '')) E.push(['a_' + u.k, 'eAct']); });
  if (F.kind === 'oil') F.units.forEach(u => { const x = D.u[u.k], v = num(x.v); if (x.skip) return; if (v == null || v < 0 || v > 60) E.push(['v_' + u.k, 'eNum']); else if (x.a == null || x.a === '') E.push(['a_' + u.k, 'eAct']); else if (v >= 24 && +x.a !== 2 && no(FM.note)) E.push(['fnote', 'eOil']); });
  if (F.kind === 'duty') D.s.forEach((x, i) => { if (!x.who) E.push(['w_' + i, 'eWho']); else if (x.done == null || x.head == null) E.push(['it_' + i, 'eChoose']); else if ((x.done === 0 || x.head === 0) && no(x.why)) E.push(['y_' + i, 'eWhy']); });
  if (F.kind === 'stock') stockOf(ST.prop).forEach(i => { const x = D.k[i.k]; const badN = ['open', 'recv', 'loss', 'left'].find(f => { const s = String(x[f] ?? '').trim(); return s === '' ? f === 'left' || f === 'open' : num(s) == null || num(s) < 0; }); if (badN) E.push([badN + '_' + i.k, 'eNum']); else if ((num(x.loss) > 0 || stockUsed(x) < 0) && no(x.why)) E.push(['y_' + i.k, 'eWhy']); });
  if (!['hourly', 'rooms'].includes(F.kind) && !FM.wit) E.push(['wit', 'eWit']);
  return E;
}
A.formSave = () => {
  const E = formErrors();
  if (E.length) { document.querySelectorAll('.wrong').forEach(w => { w.classList.remove('wrong'); w.querySelector(':scope > .em')?.remove(); }); [...E].reverse().forEach(([id, m]) => { const e = $(id); if (!e) return; const w = e.closest('.fl,.si,.ms,.it,.du') || e; w.classList.add('wrong'); if (!w.querySelector(':scope > .em')) { const s = document.createElement('span'); s.className = 'em'; s.textContent = tr(m); w.append(s); } }); const f = $(E[0][0]); (f?.closest('.it,.ms,.du,.st,.card') || f)?.scrollIntoView({ block: 'center' }); if (f && f.matches('input,select,textarea')) f.focus({ preventScroll: true }); toast(tr('fixN', E.length), 'bad'); return; }
  const k = FM.k, F = FORMS[k], s = submit(ST.prop, k, FM.d, FM.data, { slot: FM.slot, wit: FM.wit, note: FM.note, photos: FM.photos });
  LS.set(drKey()); const n = openAlerts(ST.prop).filter(a => a.f === k && a.d === FM.d).length, slot = FM.slot; FM = null;
  if (F.kind === 'hourly') { const q = state(ST.prop, k, today()); if (q.miss.length && q.miss[0] !== slot) { A.form(k + '|' + today() + '|' + q.miss[0]); toast(tr('savedNext', q.miss[0]), 'ok'); return; } }
  render(); scrollTo(0, 0); toast((GS ? Sync.down || !navigator.onLine : s.q) ? tr('savedOff') : n ? tr('savedAlert', n) : tr('saved_' + s.st), n ? 'bad' : 'ok');
};

/* ================= managers' summary ================= */
let DSR = 7, DSA = 'open';
A.dsr = v => { DSR = +v; redraw(); };
A.dsa = v => { DSA = v; redraw(); };
VIEW.dash = () => {
  const p = ST.prop, D = db(p), ds = lastDays(DSR), ks = FKEYS[p], subs = D.subs.filter(s => s.d >= ds[0]), tot = { done: 0, all: 0, late: 0, miss: 0 };
  ds.forEach(d => ks.forEach(k => { const s = state(p, k, d); if (d === today() && (s.s === 'pending' || s.s === 'soon') || s.s === 'none') return; tot.all++; if (DONE[s.s]) tot.done++; else tot.miss++; if (s.s === 'late') tot.late++; }));
  const al = D.alerts.filter(a => a.d >= ds[0] || a.st === 'open'), cl = al.filter(a => a.cAt), avg = cl.length ? cl.reduce((n, a) => n + diffD(a.at.slice(0, 10), a.cAt.slice(0, 10)) * 1440 + mins(a.cAt.slice(11)) - mins(a.at.slice(11)), 0) / cl.length : 0;
  const kp = [[t('kComp'), tot.all ? Math.round(tot.done / tot.all * 100) + '%' : '–', t('ofN', tot.done, tot.all)], [t('kOn'), tot.done ? Math.round((tot.done - tot.late) / tot.done * 100) + '%' : '–', t('lateN', tot.late)], [t('kMiss'), tot.miss, t('forms')], [t('kAlerts'), openAlerts(p).length, t('closedN', cl.length)], [t('kFix'), cl.length ? esc(dur(avg)) : '–', t('avg')]];
  const miss = {}; subs.forEach(s => { if (s.data.i) Object.entries(s.data.i).forEach(([k, x]) => { if (x.v === 0) { const q = s.f + '|' + k; miss[q] = (miss[q] || 0) + 1; } }); });
  const ppl = {}; subs.forEach(s => { const x = ppl[s.by] ??= { n: 0, l: 0 }; x.n++; if (s.st === 'late') x.l++; });
  const show = al.filter(a => DSA === 'all' || a.st === DSA).sort((a, b) => b.at.localeCompare(a.at));
  const wcD = ds.filter(d => d < today() || state(p, 'pub_wc', d).n).slice(-7).reverse(), oil = subs.filter(s => s.f === 'kit_oil').sort((a, b) => b.d.localeCompare(a.d)).slice(0, 6), lo = lowStock(p);
  return `<div class="w pg"><div class="ph"><h1>${t('tab_dash')}</h1>${seg('dsr', String(DSR), [['1', t('today')], ['7', t('d7')], ['30', t('d30')]])}</div>
  <div class="kpis">${kp.map(([a, b, c]) => `<div><small>${a}</small><b class="num">${b}</b><span>${c}</span></div>`).join('')}</div>
  <section class="card"><div class="ch"><h2>${t('kAlerts')}</h2>${seg('dsa', DSA, [['open', t('stOpen')], ['closed', t('stClosed')], ['all', t('all')]])}</div>${show.slice(0, 12).map(a => { const u = unitOf(a); return a.st === 'open' ? alertCard(a) : `<article class="al done">${ic('circle-check')}<div><b>${h(u.n)}</b><p>${a.kind === 'meas' ? `<strong class="num">${esc(a.val)} ${esc(a.u)}</strong> → <strong class="num">${esc(a.re.length ? a.re[a.re.length - 1].v : '–')} ${esc(a.u)}</strong>` : h(a.val)}</p><small>${fdt(a.at)} · ${t('closedBy', nm(a.cBy), fdt(a.cAt))}${a.note ? ' · ' + h(a.note) : ''}</small></div></article>`; }).join('') || empty(t('noAlerts'))}</section>
  ${DSR > 1 ? `<section class="card"><h2>${t('grid')}</h2><div class="scroll"><table class="heat"><thead><tr><th class="name">${t('form')}</th>${ds.slice(-14).map(d => `<th class="num">${+d.slice(8)}</th>`).join('')}</tr></thead><tbody>${ks.map(k => `<tr><th class="name" scope="row">${h(FORMS[k].n)}</th>${ds.slice(-14).map(d => { const s = state(p, k, d); return `<td><i class="g ${STC[s.s]}" title="${fds(d)} · ${t('st_' + s.s)}">${s.s === 'late' ? 'L' : STC[s.s] === 'ok' ? '' : STC[s.s] === 'bad' ? '×' : '·'}</i></td>`; }).join('')}</tr>`).join('')}</tbody></table></div><p class="key"><span class="ok">${t('st_on_time')}</span><span class="warn">L ${t('st_late')}</span><span class="bad">× ${t('st_missed')}</span></p></section>` : ''}
  <div class="info two"><section class="card"><h2>${t('lowStock')}</h2>${lo.length ? `<div class="scroll"><table><thead><tr><th>${t('item')}</th><th class="n">${t('sLeft')}</th><th class="n">${t('min')}</th></tr></thead><tbody>${lo.map(i => `<tr><td>${h(i.n)}</td><td class="n bad">${D.stock[i.k]} ${h(i.u)}</td><td class="n">${i.min}</td></tr>`).join('')}</tbody></table></div>${btn('tool', 'purchase', ic('shopping-cart') + t('tool_purchase'), 'btn')}` : empty(t('noLow'))}</section>
  <section class="card"><h2>${t('oilLog')}</h2><div class="scroll"><table><thead><tr><th>${t('date')}</th>${FORMS.kit_oil.units.map(u => `<th>${h(u.n)}</th>`).join('')}</tr></thead><tbody>${oil.map(s => `<tr><td>${fds(s.d)}</td>${FORMS.kit_oil.units.map(u => { const x = s.data.u[u.k]; return `<td>${x.skip ? '–' : `<b class="${oilLevel(num(x.v))}">${esc(x.v)}%</b> <small>${h(ACTS.oil[x.a])}</small>`}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div></section>
  <section class="card"><h2>${t('wcRev')}</h2>${wcD.map(d => { const s = state(p, 'pub_wc', d), rv = D.rev[d], bad = subsOf(p, 'pub_wc', d).reduce((n, x) => n + Object.values(x.data.i).filter(y => y.v === 0).length, 0); return `<div class="rw"><span>${fds(d)} · ${t('slotsN', s.n, s.of)}${bad ? ' · ' + t('spotsN', bad) : ''}</span>${rv ? pill('ok', t('revBy', nm(rv.by))) : btn('wcrev', d, t('markRev'), 'btn')}</div>`; }).join('') || empty(t('noData'))}</section>
  <section class="card"><h2>${t('oftenFail')}</h2>${Object.entries(miss).sort((a, b) => b[1] - a[1]).slice(0, 7).map(([q, n]) => { const [f, k] = q.split('|'); return `<div class="rw"><span>${h(FORMS[f].items.find(i => i.k === k).n)}<small>${h(FORMS[f].n)}</small></span><b class="num">${n}×</b></div>`; }).join('') || empty(t('noData'))}</section>
  <section class="card"><h2>${t('byDept')}</h2>${DKEYS[p].map(k => { let a = 0, b = 0; ds.forEach(d => { const s = dayScore(p, d, k); if (d !== today()) { a += s.done; b += s.all; } else { a += s.done; b += s.done + s.over; } }); const c = b ? Math.round(a / b * 100) : 0; return `<div class="br"><span>${esc(dn(k))}</span><span class="bar"><i style="width:${c}%"></i></span><b class="num">${b ? c + '%' : '–'}</b></div>`; }).join('')}</section>
  <section class="card"><h2>${t('byPerson')}</h2><div class="scroll"><table><thead><tr><th>${t('name')}</th><th class="n">${t('sent')}</th><th class="n">${t('st_late')}</th></tr></thead><tbody>${Object.entries(ppl).sort((a, b) => b[1].n - a[1].n).slice(0, 9).map(([k, x]) => `<tr><td>${esc(nm(k))}</td><td class="n">${x.n}</td><td class="n">${x.l || '–'}</td></tr>`).join('')}</tbody></table></div></section></div></div>`;
};
A.wcrev = d => { db().rev[d] = { by: ST.user.id, at: stamp() }; commit(); redraw(); };
