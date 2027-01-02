/* Tools, documents and assistant, staff schedule, app reports, usage statistics. */
const TOOL = {};
A.tool = k => { DL = {}; TOOL[k](); };
const depOpts = cur => `<option value="">${t('allDept')}</option>` + opts(DKEYS[ST.prop].map(k => [k, dn(k)]), cur);

/* ---------- handover ---------- */
TOOL.handover = () => dlg(t('tool_handover'), `${field(t('dept'), `<select id="hoD" data-m="D.d">${depOpts('')}</select>`)}${field(t('hoTx'), `<textarea id="hoT" rows="4" data-m="D.tx" placeholder="${t('hoPh')}"></textarea>`, 1)}<p class="mut">${t('hoHint')}</p>`, btn('hoSave', '', t('save'), 'btn pri'));
A.hoSave = () => { if (!(DL.tx || '').trim()) return err('hoT', tr('eTx')); db().hand.push({ id: uid(), d: DL.d || '', at: stamp(), by: ST.user.id, tx: DL.tx.trim() }); commit(); closeDlg(); toast(tr('saved'), 'ok'); redraw(); };
A.hideHand = id => { const D = db(), x = D.hand.find(q => q.id === id); D.hand = D.hand.filter(q => q.id !== id); commit(); redraw(); undo(() => { D.hand.push(x); commit(); }); };
A.hideNote = id => { const D = db(), x = D.notices.find(q => q.id === id); D.notices = D.notices.filter(q => q.id !== id); commit(); redraw(); undo(() => { D.notices.push(x); commit(); }); };
let UNDO = null;
function undo(f) { UNDO = f; toast(tr('hidden'), ''); const e = $('toast'); const b = document.createElement('button'); b.textContent = tr('undo'); b.dataset.a = 'undo'; e.append(b); }
A.undo = () => { if (UNDO) { UNDO(); UNDO = null; try { $('toast').hidePopover(); } catch (e) { /* closed */ } redraw(); } };

/* ---------- notices ---------- */
TOOL.notice = () => { DL = { from: today(), to: addD(today(), 3) }; dlg(t('tool_notice'), `${field(t('title'), `<input id="ntN" data-m="D.n" maxlength="80" autocomplete="off">`, 1)}${field(t('detail'), `<textarea id="ntT" rows="3" data-m="D.tx"></textarea>`)}<div class="g2">${field(t('from'), `<input type="date" id="ntF" data-m="D.from" value="${DL.from}">`)}${field(t('to'), `<input type="date" id="ntE" data-m="D.to" value="${DL.to}">`)}</div><label class="cb"><input type="checkbox" id="ntP" data-m="D.pin"> ${t('pin')}</label><p class="mut">${t('ntHint')}</p>`, btn('ntSave', '', t('save'), 'btn pri')); };
A.ntSave = () => { if (!(DL.n || '').trim()) return err('ntN', tr('eTx')); if (!DL.to || !DL.from || DL.to < DL.from) return err('ntE', tr('eDate')); db().notices.push({ id: uid(), n: DL.n.trim(), tx: (DL.tx || '').trim(), from: DL.from, to: DL.to, pin: DL.pin || 0, by: ST.user.id }); commit(); closeDlg(); toast(tr('saved'), 'ok'); redraw(); };

/* ---------- repairs ---------- */
let RPF = 'open';
const RPS = { open: 'bad', doing: 'soon', done: 'ok' };
TOOL.repair = () => { const R = db().repairs, x = R.filter(r => RPF === 'open' ? r.st !== 'done' : r.st === 'done').sort((a, b) => b.at.localeCompare(a.at)); dlg(t('tool_repair'), `<div class="ch">${seg('rpf', RPF, [['open', t('stOpen')], ['done', t('rp_done')]])}${btn('rpNew', '', ic('plus') + t('rpNew'), 'btn pri')}</div>${x.map(r => `<article class="rp"><div class="rh"><b>${h(r.n)}</b>${pill(RPS[r.st], t('rp_' + r.st))}</div><p>${h(r.pr)}</p>${r.ph ? thumbs([r.ph]) : ''}<small>${esc(dn(r.d))} · ${esc(nm(r.by))} · ${fdt(r.at)}${r.up ? ' · ' + t('updBy', nm(r.up)) : ''}</small>${r.note ? `<p class="mut">${h(r.note)}</p>` : ''}<div class="acts">${r.st === 'open' ? btn('rpSt', r.id + '|doing', t('rp_doing'), 'btn') : ''}${r.st !== 'done' ? btn('rpSt', r.id + '|done', ic('check') + t('rp_done'), 'btn') : btn('rpSt', r.id + '|open', t('reopen'), 'btn')}</div></article>`).join('') || empty(t('noRep'))}`); };
A.rpf = v => { RPF = v; TOOL.repair(); };
A.rpNew = () => { DL = { d: '' }; rpForm(); };
const rpForm = () => dlg(t('rpNew'), `${field(t('dept'), `<select id="rpD" data-m="D.d">${opts([['', tr('choose')], ...DKEYS[ST.prop].map(k => [k, dn(k)])], DL.d)}</select>`, 1)}${field(t('rpItem'), `<input id="rpN" data-m="D.n" value="${esc(DL.n || '')}" placeholder="${t('rpItemPh')}" autocomplete="off">`, 1)}${field(t('rpProb'), `<textarea id="rpP" rows="3" data-m="D.pr">${esc(DL.pr || '')}</textarea>`, 1)}${photoIn('rpF')}${DL.ph ? thumbs([DL.ph]) : ''}`, btn('tool', 'repair', t('cancel')) + btn('rpSave', '', t('send'), 'btn pri'));
PHOTO.rpF = u => { DL.ph = u; rpForm(); };
A.rpSave = () => { if (!DL.d) return err('rpD', tr('eChoose')); if (!(DL.n || '').trim()) return err('rpN', tr('eTx')); if (!(DL.pr || '').trim()) return err('rpP', tr('eTx')); db().repairs.push({ id: uid(), d: DL.d, n: DL.n.trim(), pr: DL.pr.trim(), ph: DL.ph || '', at: stamp(), by: ST.user.id, st: 'open', up: '', note: '' }); commit(); RPF = 'open'; DL = {}; redraw(); TOOL.repair(); toast(tr('sentOk'), 'ok'); };
A.rpSt = x => { const [id, s] = x.split('|'), r = db().repairs.find(q => q.id === id); r.st = s; r.up = ST.user.id; commit(); redraw(); TOOL.repair(); };

/* ---------- purchase list: par level minus what is left ---------- */
const puRows = () => lowStock(ST.prop).map(i => { const left = db().stock[i.k] ?? 0, q = DL.q && num(DL.q[i.k]) != null ? num(DL.q[i.k]) : Math.max(0, Math.ceil(i.par - left)); return { ...i, left, qty: q, sum: q * i.price }; });
TOOL.purchase = () => { const R = puRows(), sup = [...new Set(R.map(r => L(r.sup)))]; dlg(t('tool_purchase'), R.length ? `<p class="mut">${t('puHint')}</p>${sup.map(s => `<h3 class="sg">${esc(s)}</h3>${R.filter(r => L(r.sup) === s).map(r => `<div class="pu"><div><b>${h(r.n)}</b><small>${t('sLeft')} ${r.left} · ${t('min')} ${r.min} · ${t('par')} ${r.par} ${h(r.u)}</small></div><label class="mv"><span class="sr">${t('qty')} ${h(r.n)}</span><input id="pq_${r.k}" inputmode="decimal" value="${r.qty}" data-m="D.q.${r.k}" data-live="puSum"><i>${h(r.u)}</i></label><span class="num ps" id="ps_${r.k}">${money(r.sum)}</span>${db().ordered[r.k] ? pill('ok', t('ordered')) : ''}</div>`).join('')}`).join('')}<p class="tot">${t('total')} <b class="num" id="puT">${money(R.reduce((a, r) => a + r.sum, 0))}</b> ${t('kip')}</p>` : empty(t('noLow')), R.length ? btn('puPrint', '', ic('printer') + t('print'), 'btn outb') + btn('puOrder', '', ic('check') + t('markOrdered'), 'btn pri') : '', 'wide'); };
A.puSum = () => { const R = puRows(); R.forEach(r => { const e = $('ps_' + r.k); if (e) e.textContent = money(r.sum); }); $('puT').textContent = money(R.reduce((a, r) => a + r.sum, 0)); };
A.puOrder = () => { puRows().forEach(r => { if (r.qty > 0) db().ordered[r.k] = today(); }); commit(); closeDlg(); redraw(); toast(tr('orderedOk'), 'ok'); };
A.puPrint = () => { const R = puRows(); printOut(t('tool_purchase'), `<table><tr><th>${t('item')}</th><th>${t('supplier')}</th><th class="n">${t('sLeft')}</th><th class="n">${t('qty')}</th><th>${t('unit')}</th><th class="n">${t('price')}</th><th class="n">${t('total')}</th></tr>${R.map(r => `<tr><td>${h(r.n)}</td><td>${h(r.sup)}</td><td class="n">${r.left}</td><td class="n">${r.qty}</td><td>${h(r.u)}</td><td class="n">${money(r.price)}</td><td class="n">${money(r.sum)}</td></tr>`).join('')}<tr><th colspan="6">${t('total')} (${t('kip')})</th><th class="n">${money(R.reduce((a, r) => a + r.sum, 0))}</th></tr></table><div class="sg"><div>${t('orderedBy')}</div><div>${t('approvedBy')}</div></div>`); };

/* ---------- requisition: moves stock from the store to a department ---------- */
TOOL.issue = () => { DL.q ??= {}; const D = db(); dlg(t('tool_issue'), `<div class="g2">${field(t('toDept'), `<select id="isD" data-m="D.d">${opts([['', tr('choose')], ...DKEYS[ST.prop].map(k => [k, dn(k)])], DL.d)}</select>`, 1)}${field(t('receiver'), `<select id="isW" data-m="D.w">${crewOpts('', DL.w)}</select>`, 1)}</div>${stockOf(ST.prop).map(i => `<div class="pu"><div><b>${h(i.n)}</b><small>${t('sLeft')} ${D.stock[i.k] ?? '–'} ${h(i.u)}</small></div><label class="mv"><span class="sr">${t('qty')} ${h(i.n)}</span><input id="is_${i.k}" inputmode="decimal" value="${esc(DL.q[i.k] || '')}" placeholder="0" data-m="D.q.${i.k}"><i>${h(i.u)}</i></label></div>`).join('')}${D.reqs.length ? `<h3 class="sg">${t('recent')}</h3>${D.reqs.slice(-6).reverse().map(r => `<div class="tl"><b>${esc(dn(r.d))} · ${esc(nm(r.w))}</b><p>${r.l.map(([k, q]) => h(stockBy(k).n) + ' ' + q).join(', ')}</p><small>${fdt(r.at)} · ${esc(nm(r.by))}</small></div>`).join('')}` : ''}`, btn('isSave', '', ic('check') + t('issueOut'), 'btn pri'), 'wide'); };
A.isSave = () => { const D = db(), l = []; if (!DL.d) return err('isD', tr('eChoose')); if (!DL.w) return err('isW', tr('eWho')); for (const i of stockOf(ST.prop)) { const s = String(DL.q[i.k] || '').trim(); if (!s) continue; const v = num(s); if (v == null || v < 0) return err('is_' + i.k, tr('eNum')); if (v && D.stock[i.k] == null) return err('is_' + i.k, tr('eNoCount')); if (v > D.stock[i.k]) return err('is_' + i.k, tr('eOver', D.stock[i.k])); if (v) l.push([i.k, v]); } if (!l.length) return toast(tr('eQty'), 'bad'); l.forEach(([k, v]) => { D.stock[k] = +(D.stock[k] - v).toFixed(2); }); D.reqs.push({ id: uid(), d: DL.d, w: DL.w, l, at: stamp(), by: ST.user.id }); commit(); closeDlg(); redraw(); toast(tr('issuedOk'), 'ok'); };

/* ---------- monthly temperature and water log ---------- */
const tmRows = m => { const p = ST.prop, D = db(p), n = new Date(+m.slice(0, 4), +m.slice(5, 7), 0).getDate(), grp = { kit: ['kit_am', 'kit_pm'], fb: ['fb_temp'], pool: ['pool_am', 'pool_pm'] }, out = []; Object.entries(grp).forEach(([, fs]) => { if (!FKEYS[p].includes(fs[0])) return; FORMS[fs[0]].units.forEach(u => fs.forEach((f, i) => out.push({ u, sh: fs.length > 1 ? (i ? 'A' : 'M') : 'M', v: Array.from({ length: n }, (_x, d) => { const s = D.subs.find(q => q.f === f && q.d === m + '-' + p2(d + 1)); return s && s.data.u[u.k] && !s.data.u[u.k].skip ? num(s.data.u[u.k].v) : null; }) }))); }); return out; };
const tmTable = (m, cls) => { const R = tmRows(m); return `<table class="${cls}"><thead><tr><th class="name">${t('unit2')}</th><th>${t('shift')}</th>${R[0].v.map((_x, i) => `<th class="num">${i + 1}</th>`).join('')}</tr></thead><tbody>${R.map(r => `<tr><th class="name">${h(r.u.n)}<small>${esc(rangeTx(r.u))}</small></th><td>${t('sh_' + r.sh)}</td>${r.v.map(v => `<td class="num ${v != null && !okUnit(r.u, v) ? 'x bad' : ''}">${v ?? ''}</td>`).join('')}</tr>`).join('')}</tbody></table>`; };
TOOL.templog = () => { const cur = today().slice(0, 7), prev = addD(cur + '-01', -1).slice(0, 7); DL.m ??= cur; dlg(t('tool_templog'), `<div class="ch"><select id="tmM" data-c="tmM" aria-label="${t('month')}">${opts([[cur, monName(cur)], [prev, monName(prev)]], DL.m)}</select></div><p class="mut">${t('tmHint')}</p><div class="scroll">${tmTable(DL.m, 'tm')}</div>`, btn('tmPrint', '', ic('printer') + t('print'), 'btn pri outb'), 'wide'); };
A.tmM = v => { DL.m = v; TOOL.templog(); };
A.tmPrint = () => printOut(t('tool_templog') + ' · ' + esc(monName(DL.m)), `<style>.pp .tm{font-size:7.5px}.pp .tm td,.pp .tm th{padding:2px}.pp small{display:block}</style>${tmTable(DL.m, 'tm')}<div class="sg"><div>${t('approvedBy')}</div></div>`, 1);

/* ================= documents ================= */
const DF = { q: '', cat: '', d: '', ph: '', type: '', sort: 'new' };
const lvSee = d => (can(d.acc) || isHr() && d.acc === 'mgr') && (!d.arch || can('owner'));
const words = q => { const w = String(q).toLowerCase().normalize('NFC').split(/[\s,?!.]+/).filter(x => x.length > 1), out = new Set(w); SYN.forEach(g => { if (g.some(s => String(q).toLowerCase().includes(s))) g.forEach(s => out.add(s)); }); return [...out]; };
/** Score a document against a question, in any of the three languages. */
function docScore(d, ws) { const n = d.n.join(' ').toLowerCase(), b = d.body.join(' ').toLowerCase(), c = (CATS[d.cat].join(' ') + ' ' + (d.d === 'all' ? '' : [].concat(...[DEPT[d.d][1]].map(x => Array.isArray(x) ? x : x[ST.prop])).join(' '))).toLowerCase(); return ws.reduce((s, w) => s + (n.includes(w) ? 5 : 0) + (b.includes(w) ? 2 : 0) + (c.includes(w) ? 1 : 0), 0); }
function docList() {
  const ws = words(DF.q); let x = docsOf(ST.prop).filter(d => lvSee(d) && (!DF.cat || d.cat === DF.cat) && (!DF.d || d.d === DF.d || d.d === 'all') && (DF.ph === '' || String(d.ph) === DF.ph) && (!DF.type || d.type === DF.type));
  if (DF.q.trim()) { x = x.map(d => [d, ws.length ? docScore(d, ws) : 0]).filter(z => z[1] > 0).sort((a, b) => b[1] - a[1]).map(z => z[0]); if (DF.sort === 'name') x.sort((a, b) => L(a.n).localeCompare(L(b.n))); return x; }
  return x.sort((a, b) => DF.sort === 'name' ? L(a.n).localeCompare(L(b.n)) : DF.sort === 'cat' ? a.cat.localeCompare(b.cat) : GS ? 0 : a.days - b.days);
}
const docCard = d => `<button type="button" class="doc ${d.arch ? 'arch' : ''}" data-a="docOpen" data-x="${d.id}"><span class="ty">${d.type}</span><span><b>${h(d.n)}</b><small>${h(CATS[d.cat])} · ${esc(d.d === 'all' ? tr('allDept') : dn(d.d))}</small><small>${t('updated')} ${fd(docDay(d))}${!GS && d.days < 7 ? ' ' + pill('soon', t('isNew')) : ''}${d.acc !== 'sup' ? ' ' + pill('idle', t('acc_' + d.acc)) : ''}${d.arch ? ' ' + pill('idle', t('archived')) : ''}</small></span></button>`;
const docRes = () => { const x = docList(); return `<p class="mut">${t('docN', x.length)}${Object.entries(DF).some(([k, v]) => k !== 'sort' && v) ? ' · ' + btn('docClr', '', t('clearF'), 'lnk') : ''}</p><div class="docs ${ST.docv === 'list' ? 'list' : ''}">${x.map(docCard).join('')}</div>${x.length ? '' : empty(t('noDoc'), 'search')}`; };
VIEW.docs = () => {
  const all = docsOf(ST.prop).filter(lvSee);
  return `<div class="w pg"><div class="ph"><h1>${t('tab_docs')}</h1><div class="acts">${seg('docv', ST.docv || 'grid', [['grid', ic('layout-grid') + `<span class="sr">${t('grid2')}</span>`], ['list', ic('list') + `<span class="sr">${t('list')}</span>`]])}${btn('docPrint', '', ic('printer') + t('printList'), 'btn outb')}</div></div>
  <div class="phs">${PHASES.map((x, i) => `<button type="button" data-a="docPh" data-x="${i}" aria-pressed="${DF.ph === String(i)}"><i></i><b>${h(x)}</b><small>${t('docN', all.filter(d => d.ph === i).length)}</small></button>`).join('')}</div>
  <div class="dbar"><label class="srch">${ic('search')}<span class="sr">${t('search')}</span><input type="search" id="docq" value="${esc(DF.q)}" placeholder="${t('searchPh')}" data-live="docQ" autocomplete="off"></label>
  <select id="dcat" data-c="docCat" aria-label="${t('category')}">${opts([['', tr('allCat')], ...Object.entries(CATS).map(([k, v]) => [k, L(v)])], DF.cat)}</select><select id="ddep" data-c="docDep" aria-label="${t('dept')}">${opts([['', tr('allDept')], ...DKEYS[ST.prop].map(k => [k, dn(k)])], DF.d)}</select><select id="dtyp" data-c="docTyp" aria-label="${t('type')}">${opts([['', tr('allType')], ['PDF', 'PDF'], ['DOC', 'DOC'], ['XLS', 'XLS']], DF.type)}</select><select id="dsort" data-c="docSort" aria-label="${t('sort')}">${opts([['new', tr('sortNew')], ['name', tr('sortName')], ['cat', tr('sortCat')]], DF.sort)}</select></div>
  <div id="docres">${docRes()}</div></div>`;
};
let nohitT;
A.docQ = v => { DF.q = v; $('docres').innerHTML = docRes(); clearTimeout(nohitT); nohitT = setTimeout(() => { if (ST.user && v.trim().length > 2 && !docList().length) log('nohit', v.trim().slice(0, 60)); }, 1500); };
const dfSet = k => v => { DF[k] = v; $('docres').innerHTML = docRes(); };
A.docCat = dfSet('cat'); A.docDep = dfSet('d'); A.docTyp = dfSet('type'); A.docSort = dfSet('sort');
A.docPh = v => { DF.ph = DF.ph === v ? '' : v; redraw(); };
A.docClr = () => { Object.assign(DF, { q: '', cat: '', d: '', ph: '', type: '' }); redraw(); };
A.docv = v => { ST.docv = v; saveUI(); redraw(); };
A.docOpen = id => { const d = docsOf(ST.prop).find(x => x.id === id); if (!d || !lvSee(d)) return; log('doc', id); dlg(h(d.n), `<p class="mut">${h(CATS[d.cat])} · ${d.type} · ${t('updated')} ${fd(docDay(d))}</p><p class="dtx">${h(d.body)}</p><p class="mut">${t('docSample')}</p>`, (can('owner') ? btn('docEdit', id, ic('edit') + t('edit')) : '') + btn('docCopy', id, ic('copy') + t('copy')) + btn('docOne', id, ic('printer') + t('print'), 'btn pri outb')); };
A.docCopy = async id => { const d = DOCS.find(x => x.id === id); try { await navigator.clipboard.writeText(L(d.n) + '\n' + L(d.body)); toast(tr('copied'), 'ok'); } catch (e) { toast(tr('copyFail'), 'bad'); } };
A.docOne = id => { const d = DOCS.find(x => x.id === id); printOut(h(d.n), `<p>${h(d.body)}</p>`); };
A.docPrint = () => printOut(t('docReg'), `<table><tr><th>#</th><th>${t('title')}</th><th>${t('category')}</th><th>${t('dept')}</th><th>${t('type')}</th><th>${t('updated')}</th></tr>${docList().map((d, i) => `<tr><td>${i + 1}</td><td>${h(d.n)}</td><td>${h(CATS[d.cat])}</td><td>${esc(d.d === 'all' ? tr('allDept') : dn(d.d))}</td><td>${d.type}</td><td>${fd(docDay(d))}</td></tr>`).join('')}</table>`);
A.docEdit = id => { const d = docsOf(ST.prop).find(x => x.id === id); DL = { cat: d.cat, acc: d.acc, ph: String(d.ph), arch: d.arch || 0 }; dlg(t('edit') + ' · ' + h(d.n), `<div class="g2">${field(t('category'), `<select id="deC" data-m="D.cat">${opts(Object.entries(CATS).map(([k, v]) => [k, L(v)]), d.cat)}</select>`)}${field(t('phase'), `<select id="deP" data-m="D.ph">${opts(PHASES.map((x, i) => [i, L(x)]), d.ph)}</select>`)}</div>${field(t('whoSees'), `<select id="deA" data-m="D.acc">${opts(['sup', 'mgr', 'area', 'owner'].map(k => [k, tr('acc_' + k)]), d.acc)}</select>`)}<label class="cb"><input type="checkbox" id="deH" data-m="D.arch" ${d.arch ? 'checked' : ''}> ${t('hideDoc')}</label>`, btn('docSave', id, t('save'), 'btn pri')); };
A.docSave = id => { db().docs[id] = { cat: DL.cat, acc: DL.acc, ph: +DL.ph, arch: DL.arch }; commit(); closeDlg(); redraw(); toast(tr('saved'), 'ok'); };

/* ---------- document assistant ---------- */
const CH = { msgs: [], busy: 0 };
A.chat = () => { dlg(ic('message-chatbot') + ' ' + t('askDocs'), `<div class="msgs" id="msgs">${chatMsgs()}</div>`, `<form id="cform" class="cf"><input id="cq" aria-label="${t('askPh')}" placeholder="${t('askPh')}" autocomplete="off"><button class="btn pri" type="submit" aria-label="${t('send')}">${ic('send')}</button></form>`, 'chat'); $('cq').focus(); const m = $('dlg').querySelector('.db'); m.scrollTop = m.scrollHeight; };
const chatMsgs = () => `<div class="m bot">${t('chatHi')}</div>${CH.msgs.length ? '' : `<div class="chips wrap">${[1, 2, 3].map(i => btn('chatS', tr('chatS' + i), t('chatS' + i), 'chip')).join('')}</div>`}${CH.msgs.map((m, i) => m.me ? `<div class="m me">${esc(m.tx)}</div>` : `<div class="m bot"><p>${esc(m.tx)}</p>${(m.docs || []).map(id => docCard(docsOf(ST.prop).find(d => d.id === id))).join('')}${m.docs && m.docs.length && !m.ai ? btn('chatAI', i, ic('sparkles') + t('askAI'), 'btn aib') : ''}</div>`).join('')}`;
const chatDraw = () => { const e = $('msgs'); if (!e) return; e.innerHTML = chatMsgs(); const b = e.parentElement; b.scrollTop = b.scrollHeight; };
A.chatS = q => ask(q);
A.sub_cform = () => { const q = $('cq').value.trim(); if (q) { $('cq').value = ''; ask(q); } };
function ask(q) { const ws = words(q), hit = docsOf(ST.prop).filter(lvSee).map(d => [d, docScore(d, ws)]).filter(x => x[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]); CH.msgs.push({ me: 1, tx: q }, hit.length ? { tx: L(hit[0].body), docs: hit.map(d => d.id), q } : { tx: tr('chatNone') }); if (!hit.length) log('nohit', q.slice(0, 60)); else log('ask', q.slice(0, 60)); chatDraw(); }
A.chatAI = async i => { const m = CH.msgs[+i]; if (!ASKAI || CH.busy) return; CH.busy = 1; m.ai = 1; const a = { tx: '…' }; CH.msgs.push(a); chatDraw(); try { const src = m.docs.map(id => { const d = DOCS.find(x => x.id === id); return '# ' + L(d.n) + '\n' + L(d.body); }).join('\n\n'); const r = await ASKAI([{ role: 'user', content: `Answer the question for hotel staff in ${{ th: 'Thai', lo: 'Lao', en: 'English' }[ST.lang]}, in at most 4 short sentences, using only the documents below. If they do not contain the answer, say so.\n\nDocuments:\n${src}\n\nQuestion: ${m.q}` }], { onText: ({ text }) => { a.tx = text; chatDraw(); } }); a.tx = r.text; } catch (e) { a.tx = tr('aiFail'); } CH.busy = 0; chatDraw(); };

/* ================= staff schedule ================= */
let WK = 0; const SHC = ['M', 'A', 'N', 'O', 'L'];
/** The problems worth a look before a week is approved. */
const schIssues = (p, ds) => HRC.roster(hC(p), p, STAFF[p], ds.filter(d => d >= today()), db(p).sched, hlist('leave', p)).map(x => tr('hi_' + x.k, x.s ? nm(x.s) : fds(x.d), x.n || (x.dep ? dn(x.dep, p) : x.s ? fds(x.d || ds[0]) : '')));
/** Who may change a day: HR and the owner any day from now on. A manager too, except today once it is published. */
const schMay = (D, d) => d >= today() && (isHr() || can('mgr') && (d > today() || !D.pub[d]));
/** Leave that has passed the manager, to plan around. */
const schLeave = () => `<section class="card np"><div class="ch"><h2>${t('schLv')}</h2>${btn('hLvNew', '', ic('plus') + t('hLvFor'), 'btn pri')}</div><p class="mut">${t('schLvS')}</p>${hlist('leave').filter(x => WHO[x.s] && (x.st === 'chk' || x.st === 'ok' && x.to >= today() || x.st === 'no' && x.to >= addD(today(), -7))).sort((a, b) => a.from.localeCompare(b.from)).map(x => reqRow({ ...x, g: 'leave' })).join('') || empty(t('hNoReq'))}</section>`;
/** What the manager has to check comes first on the page, the rest is listed under the schedule. */
const schReqs = () => { const l = hWaiting(); return l.length ? `<section class="card"><h2>${t('hTodo')} <small>${l.length}</small></h2>${l.map(reqRow).join('')}</section>` : ''; };
const schOt = () => `<section class="card np"><div class="ch"><h2>${t('schOt')}</h2>${btn('hOtNew', '', ic('plus') + t('hOtFor'), 'btn pri')}</div><p class="mut">${t('schOtS')}</p>${hlist('ot').filter(x => WHO[x.s] && (x.st === 'chk' || (x.st === 'ok' || x.st === 'no') && x.d >= addD(today(), -7))).sort((a, b) => (b.d + b.a).localeCompare(a.d + a.a)).slice(0, 40).map(x => reqRow({ ...x, g: 'ot' })).join('') || empty(t('hNoReq'))}</section>`;
VIEW.staff = () => {
  const p = ST.prop, D = db(p), st = addD(monday(today()), WK * 7), ds = Array.from({ length: 7 }, (_x, i) => addD(st, i)), hr = isHr(), ed = hr || can('mgr'), unp = ds.filter(d => d >= today() && !D.pub[d]), ap = D.appr[st] || {}, iss = ed && unp.length ? schIssues(p, ds) : [], code = (d, s) => (D.sched[d] || {})[s], blank = !ds.some(d => STAFF[p].some(s => 'MANL'.includes(code(d, s.id) || 'O'))), hrsOf = k => { const x = HRC.shift(hC(p), p, '', k); return x ? ` ${HRC.hhmm(x.a)}–${HRC.hhmm(x.b)}` : ''; };
  const say = ap.st === 'back' ? t('schBackT', ap.n || '–') : ap.st === 'sent' ? t('schWait', nm(ap.by), fdt(ap.at)) : '';
  return `<div class="w pg"><div class="ph"><h1>${t('tab_staff')}</h1><div class="acts">${btn('wk', -1, ic('arrow-left'), 'ib', `aria-label="${t('prevWk')}" ${WK <= -8 ? 'disabled' : ''}`)}<b class="num">${fds(ds[0])} – ${fds(ds[6])}</b>${btn('wk', 1, ic('arrow-right'), 'ib', `aria-label="${t('nextWk')}" ${WK >= 4 ? 'disabled' : ''}`)}${btn('schPic', st, ic('camera') + t('mkPic'), 'btn')}${btn('schPrint', st, ic('printer') + t('print'), 'btn outb')}</div></div>
  ${ed && !hr ? schReqs() : ''}${unp.length ? `<div class="tip ${ap.st === 'back' ? 'bad' : ''}">${ic('calendar-week')}<span>${say ? `${say}<br>` : ''}${t('unpub', unp.map(fds).join(', '))}</span>${blank && ed && WK > -8 ? btn('schCopy', st, ic('copy') + t('schCopy'), 'btn') : ''}${blank || !ed ? '' : hr ? (ap.st === 'sent' ? btn('schBack', st, t('schBack'), 'btn') : '') + btn('pub', unp.join(','), t('schOk'), 'btn pri') : ap.st === 'sent' ? '' : btn('schSend', st, t('schSend'), 'btn pri')}</div>` : ds[6] >= today() ? `<p class="tip">${ic('circle-check')}<span>${t('pubAll')}${ap.st === 'ok' && ap.ok ? '<br>' + t('schOkBy', nm(ap.ok), fdt(ap.okAt)) : ''}</span></p>` : ''}
  ${ed && unp.length && !blank ? iss.length ? `<details class="card iss" ${hr && ap.st === 'sent' ? 'open' : ''}><summary>${ic('alert-triangle')}${t('schIss')} <small>${iss.length}</small></summary><ul class="pl">${iss.slice(0, 40).map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : `<p class="mut okl">${ic('circle-check')} ${t('schClean')}</p>` : ''}
  <p class="key">${SHC.map(k => `<span><i class="sh s${k}">${t('shs_' + k)}</i>${t('sh_' + k)}${hrsOf(k)}</span>`).join('')}</p>${ed && ds[6] >= today() ? `<p class="mut">${t(hr ? 'schedHow' : 'schHowMgr')}</p>` : ''}
  <section class="card np"><div class="scroll"><table class="sch"><thead><tr><th class="name">${t('name')}</th>${ds.map(d => `<th class="${d === today() ? 'now' : ''}">${h(DOW[dparse(d).getDay()])}<small>${+d.slice(8)}</small></th>`).join('')}</tr></thead>${DKEYS[p].map(k => `<tbody><tr class="dh2"><th class="name" colspan="8">${esc(dn(k))}</th></tr>${STAFF[p].filter(s => s.d === k).map(s => `<tr><th class="name" scope="row">${h(s.n)}<small>${h(s.head ? HEAD : POS[s.d])}</small></th>${ds.map(d => { const v = code(d, s.id) || 'O', tx = `<i class="sh s${v}">${t('shs_' + v)}</i>`; return `<td class="${d === today() ? 'now' : ''}">${schMay(D, d) ? btn('sch', d + '|' + s.id, tx, 'shb', `aria-label="${h(s.n)} ${fds(d)} ${t('sh_' + v)}"`) : tx}</td>`; }).join('')}</tr>`).join('')}</tbody>`).join('')}<tfoot><tr><th class="name">${t('onDuty')}</th>${ds.map(d => `<td class="num">${STAFF[p].filter(s => 'MAN'.includes(code(d, s.id) || 'O')).length}</td>`).join('')}</tr></tfoot></table></div></section>${ed && !hr ? schLeave() + schOt() : ''}</div>`;
};
A.wk = n => { WK = Math.max(-8, Math.min(4, WK + +n)); redraw(); };
/** A day changed after it was approved has to be approved again, so its week opens up too. */
const schTouch = (D, d) => { if (D.pub[d] && d > today()) { delete D.pub[d]; const a = D.appr[monday(d)]; if (a && a.st === 'ok') a.st = 'open'; } };
A.sch = x => { const [d, id] = x.split('|'), D = db(); if (!schMay(D, d)) return; D.sched[d] ??= {}; const c = D.sched[d][id]; D.sched[d][id] = c ? SHC[(SHC.indexOf(c) + 1) % 5] : 'M'; schTouch(D, d); commit(); redraw(); document.querySelector(`[data-a="sch"][data-x="${x}"]`)?.focus({ preventScroll: true }); };
A.pub = x => { const D = db(), ds = x.split(','), w = monday(ds[0]), a = D.appr[w]; ds.forEach(d => { D.pub[d] = stamp(); }); D.appr[w] = { by: ST.user.id, at: stamp(), ...(a || {}), st: 'ok', ok: ST.user.id, okAt: stamp(), n: '' }; commit(); redraw(); toast(tr('pubOk'), 'ok'); };
A.schSend = w => { const D = db(), a = D.appr[w]; if (a) delete D.appr[w]; D.appr[w] = { by: ST.user.id, at: stamp(), st: 'sent', n: '' }; commit(); redraw(); toast(tr('schSent'), 'ok'); };
A.schBack = w => { DL = { n: '' }; dlg(t('schBack'), field(t('schBackQ'), '<textarea id="sbN" rows="3" data-m="D.n"></textarea>', 1), btn('schBackYes', w, t('schBack'), 'btn pri')); };
A.schBackYes = w => { const n = (DL.n || '').trim(); if (!n) return err('sbN', tr('eTx')); Object.assign(db().appr[w], { st: 'back', n }); commit(); closeDlg(); redraw(); toast(tr('schBackOk'), 'ok'); };
/** Fills an empty week from the one before it. Leave is not carried over. */
A.schCopy = w => { const D = db(); let n = 0; for (let i = 0; i < 7; i++) { const d = addD(w, i), q = D.sched[addD(d, -7)] || {}; if (!schMay(D, d)) continue; STAFF[ST.prop].forEach(s => { const c = q[s.id]; if (!c) return; (D.sched[d] = D.sched[d] || {})[s.id] = c === 'L' ? 'O' : c; n++; }); } if (!n) return toast(tr('picNone'), 'bad'); hlist('leave').filter(l => l.st === 'ok' && !l.half).forEach(l => HRC.range(l.from, l.to).forEach(d => { const x = D.sched[d]; if (d >= w && d <= addD(w, 6) && x && 'MAN'.includes(x[l.s] || '-') && schMay(D, d)) x[l.s] = 'L'; })); commit(); redraw(); toast(tr('schCopyOk'), 'ok'); };
A.schPrint = st => { const p = ST.prop, D = db(p), ds = Array.from({ length: 7 }, (_x, i) => addD(st, i)), a = D.appr[st] || {}; printOut(t('tab_staff') + ' ' + fds(ds[0]) + ' – ' + fd(ds[6]), `<table><tr><th>${t('name')}</th><th>${t('dept')}</th>${ds.map(d => `<th>${h(DOW[dparse(d).getDay()])} ${fds(d)}</th>`).join('')}</tr>${STAFF[p].map(s => `<tr><td>${h(s.n)}</td><td>${esc(dn(s.d))}</td>${ds.map(d => `<td>${t('sh_' + ((D.sched[d] || {})[s.id] || 'O'))}</td>`).join('')}</tr>`).join('')}</table><div class="sg"><div>${t('schBy')}${a.by ? ' · ' + esc(nm(a.by)) : ''}</div><div>${t('approvedBy')}${a.st === 'ok' && a.ok ? ' · ' + esc(nm(a.ok)) + ' ' + fdt(a.okAt) : ''}</div></div>`, 1); };

/* ---------- the week as one picture, for a chat group ---------- */
const PICC = { davoni: { top: '#0F1E38', on: '#F6EFDF', acc: '#D9B77A', band: '#EAE1CF', line: '#DDD2BD', ink: '#14223B', mut: '#5A6273', bg: '#FFFDF9' }, namkhan: { top: '#1F3B2C', on: '#FBF6DF', acc: '#F2C84B', band: '#D3E8E0', line: '#C1DAD0', ink: '#17301F', mut: '#4F665A', bg: '#FFFFFB' } };
const SHP = { M: ['#F6D98F', '#4a3300'], A: ['#BFD9E8', '#133a50'], N: ['#2A3350', '#fff'], L: ['#F8DDD6', '#8A2414'] };
/** Draws the week that starts on `st` and returns the canvas. Staff with no shift read as off, but a day nobody has filled in stays a dash. */
async function schDraw(st, draft) {
  const p = ST.prop, D = db(p), C = PICC[p], ds = Array.from({ length: 7 }, (_x, i) => addD(st, i)), G = DKEYS[p].map(k => [k, STAFF[p].filter(s => s.d === k)]).filter(g => g[1].length);
  const set = ds.map(d => STAFF[p].some(s => 'MANL'.includes((D.sched[d] || {})[s.id] || 'O'))), W = 1000, X = 286, CW = (W - X - 14) / 7, TOP = 132, HR = 58, DR = 38, SR = 54, FR = 64;
  const H = TOP + HR + G.reduce((n, g) => n + DR + g[1].length * SR, 0) + FR, k = Math.min(2, Math.sqrt(12e6 / (W * H))), c = document.createElement('canvas'), g = c.getContext('2d');
  const face = "'Noto Sans Thai','Noto Sans Lao',Tahoma,sans-serif", seen = [tr('tab_staff'), ...SHC.map(x => tr('sh_' + x)), ...G.flatMap(q => [dn(q[0]), ...q[1].map(s => L(s.n))])].join('');
  await Promise.race([Promise.all([500, 700].map(w => document.fonts.load(`${w} 20px ${face}`, seen))).catch(() => {}), new Promise(r => setTimeout(r, 4000))]);
  const art = new Image(); art.src = 'data:image/svg+xml,' + encodeURIComponent(logo(p).replace('<svg ', '<svg xmlns="http:/' + '/www.w3.org/2000/svg" width="480" height="' + (p === 'davoni' ? 484 : 275) + '" color="' + C.acc + '" ').replace(/var\([^,]+,([^)]+)\)/g, '$1')); await art.decode().catch(() => {});
  c.width = Math.round(W * k); c.height = Math.round(H * k); g.scale(k, k); g.textBaseline = 'middle';
  const box = (x, y, w, h2, f) => { g.fillStyle = f; g.fillRect(x, y, w, h2); };
  /* One line of text, made smaller until it fits. */
  const tx = (s, x, y, z, f, w, max, al) => { g.fillStyle = f; g.textAlign = al || 'left'; do g.font = `${w} ${z}px ${face}`; while (g.measureText(s).width > max && --z > 11); g.fillText(s, x, y, max); };
  box(0, 0, W, H, C.bg); box(0, 0, W, TOP, C.top); const lw = p === 'davoni' ? 107 : 187; if (art.naturalWidth) g.drawImage(art, 22, 12, lw, 108);
  const tl = lw + 48; tx(tr('tab_staff') + ' ' + fds(ds[0]) + ' – ' + fd(ds[6]), tl, 50, 33, C.on, 700, W - tl - (draft ? 170 : 24)); tx(PROPS[p].full, tl, 91, 21, C.acc, 500, W - tl - 24);
  if (draft) { box(W - 146, 30, 122, 42, '#A8321F'); tx(tr('picTag'), W - 85, 51, 22, '#fff', 700, 110, 'center'); }
  let y = TOP; box(0, y, W, HR, C.band); tx(tr('name'), 22, y + HR / 2, 19, C.ink, 700, X - 30);
  ds.forEach((d, i) => { const x = X + i * CW + CW / 2; tx(L(DOW[dparse(d).getDay()]), x, y + 19, 17, C.mut, 700, CW - 8, 'center'); tx(fds(d), x, y + 41, 19, C.ink, 700, CW - 8, 'center'); }); y += HR;
  G.forEach(([dk, l]) => {
    tx(dn(dk), 22, y + DR / 2 + 3, 18, C.mut, 700, W - 44); y += DR;
    l.forEach(s => {
      box(14, y, W - 28, 1, C.line); tx(L(s.n), 22, y + SR / 2 - (s.head ? 8 : 0), 20, C.ink, 500, X - 34); if (s.head) tx(L(HEAD), 22, y + SR / 2 + 14, 14, C.mut, 500, X - 34);
      ds.forEach((d, i) => { const v = (D.sched[d] || {})[s.id] || 'O', q = SHP[v], x = X + i * CW; if (q) box(x + 4, y + 7, CW - 8, SR - 14, q[0]); tx(q || set[i] ? tr('sh_' + v) : '–', x + CW / 2, y + SR / 2 + 1, 18, q ? q[1] : C.mut, q ? 700 : 500, CW - 14, 'center'); });
      y += SR;
    });
  });
  box(0, y, W, 2, C.acc); tx(tr('updAt', fd(today()) + ' ' + nowHM()) + ' · ' + nm(ST.user.id), 22, y + FR / 2, 17, C.mut, 500, W - 44);
  return c;
}
let PIC = null;
A.schPic = async st => {
  const p = ST.prop, D = db(p), ds = Array.from({ length: 7 }, (_x, i) => addD(st, i)), unp = ds.filter(d => d >= today() && !D.pub[d]);
  if (!ds.some(d => STAFF[p].some(s => 'MANL'.includes((D.sched[d] || {})[s.id] || 'O')))) return toast(tr('picNone'), 'bad');
  try {
    const c = await schDraw(st, unp.length), blob = await new Promise(r => c.toBlob(r, 'image/png')); PIC = new File([blob], `schedule-${p}-${st}.png`, { type: 'image/png' });
    const can1 = navigator.canShare && navigator.canShare({ files: [PIC] });
    dlg(t('picT'), `${unp.length ? `<p class="tip bad">${ic('alert-triangle')}<span>${t('picDraft', unp.map(fds).join(', '))}</span></p>` : ''}<p>${t(can1 ? 'picHow' : 'picHow2')}</p><img class="pic" src="${c.toDataURL('image/png')}" alt="${t('tab_staff')} ${fds(ds[0])} – ${fd(ds[6])}">`, btn('picSave', '', ic('download') + t('picSave'), 'btn outb') + (can1 ? btn('picShare', '', ic('send') + t('picShare'), 'btn pri') : ''), 'wide');
  } catch (e) { toast(tr('picErr'), 'bad'); }
};
A.picSave = () => saveFile(PIC.name, PIC);
A.picShare = async () => { try { await navigator.share({ files: [PIC] }); } catch (e) { if (e.name !== 'AbortError') toast(tr('picNoShare'), 'bad'); } };

/* ================= app reports ================= */
let FBN = { kind: 'bug', tx: '', ph: '' };
VIEW.fb = () => {
  const D = db(), team = can('area'), x = D.fb.filter(f => team || f.by === ST.user.id).sort((a, b) => b.at.localeCompare(a.at));
  return `<div class="w pg"><div class="ph"><h1>${t('tab_fb')}</h1></div><div class="info two"><section class="card"><h2>${t('fbNew')}</h2>${seg('fbk', FBN.kind, [['bug', t('fb_bug')], ['idea', t('fb_idea')], ['ask', t('fb_ask')]])}${field(t('detail'), `<textarea id="fbT" rows="4" data-live="fbTx" placeholder="${t('fbPh')}">${esc(FBN.tx)}</textarea>`, 1)}<div class="phr">${photoIn('fbF', t('addImg'))}</div>${thumbs(FBN.ph ? [FBN.ph] : [], 'fbRm')}${btn('fbSend', '', ic('send') + t('send'), 'btn pri')}</section>
  <section class="card"><h2>${t(team ? 'fbInbox' : 'fbMine')}</h2>${x.map(f => `<article class="rp"><div class="rh"><b>${t('fb_' + f.kind)}</b>${pill(f.st === 'open' ? 'soon' : 'ok', t('fbs_' + f.st))}</div><p>${h(f.tx)}</p>${f.ph ? thumbs([f.ph]) : ''}<small>${esc(nm(f.by))} · ${fdt(f.at)}</small>${f.re.map(r => `<div class="tl"><p>${h(r.tx)}</p><small>${esc(nm(r.by))} · ${fdt(r.at)}</small></div>`).join('')}<div class="acts">${btn('fbRe', f.id, t('reply'), 'btn')}${team ? btn('fbSt', f.id, t(f.st === 'open' ? 'fbDone' : 'reopen'), 'btn') : ''}</div></article>`).join('') || empty(t('noData'))}</section></div></div>`;
};
A.fbk = v => { FBN.kind = v; redraw(); }; A.fbTx = v => { FBN.tx = v; }; A.fbRm = () => { FBN.ph = ''; redraw(); };
PHOTO.fbF = u => { FBN.ph = u; redraw(); };
A.fbSend = () => { if (!FBN.tx.trim()) return err('fbT', tr('eTx')); db().fb.push({ id: uid(), kind: FBN.kind, tx: FBN.tx.trim(), ph: FBN.ph, st: 'open', at: stamp(), by: ST.user.id, re: [] }); FBN = { kind: 'bug', tx: '', ph: '' }; commit(); redraw(); toast(tr('sentOk'), 'ok'); };
A.fbRe = id => { DL = {}; dlg(t('reply'), field(t('detail'), `<textarea id="frT" rows="3" data-m="D.tx"></textarea>`, 1), btn('fbReS', id, t('send'), 'btn pri')); };
A.fbReS = id => { if (!(DL.tx || '').trim()) return err('frT', tr('eTx')); db().fb.find(f => f.id === id).re.push({ by: ST.user.id, at: stamp(), tx: DL.tx.trim() }); commit(); closeDlg(); redraw(); };
A.fbSt = id => { const f = db().fb.find(x => x.id === id); f.st = f.st === 'open' ? 'done' : 'open'; commit(); redraw(); };

/* ================= usage statistics ================= */
let STR2 = 14;
A.str = v => { STR2 = +v; redraw(); };
const stData = () => { const ds = lastDays(STR2), l = db().log.filter(x => x.d >= ds[0]), by = a => l.filter(x => x.a === a), top = (a, f) => Object.entries(by(a).reduce((o, x) => { o[x.x] = (o[x.x] || 0) + 1; return o; }, {})).sort((p, q) => q[1] - p[1]).slice(0, 8); return { ds, l, by, top }; };
VIEW.stats = () => {
  const { ds, l, by, top } = stData(), day = ds.map(d => l.filter(x => x.d === d && x.a === 'login').length), mx = Math.max(1, ...day), subs = db().subs.filter(s => s.d >= ds[0]);
  return `<div class="w pg"><div class="ph"><h1>${t('tab_stats')}</h1><div class="acts">${seg('str', String(STR2), [['7', t('d7')], ['14', t('d14')]])}${btn('stCsv', '', ic('download') + 'CSV', 'btn outb')}</div></div>
  <div class="kpis"><div><small>${t('sLogins')}</small><b class="num">${by('login').length}</b></div><div><small>${t('sDocs')}</small><b class="num">${by('doc').length}</b></div><div><small>${t('sForms')}</small><b class="num">${subs.length}</b></div><div><small>${t('sAsks')}</small><b class="num">${by('ask').length}</b></div><div><small>${t('sNohit')}</small><b class="num">${by('nohit').length}</b></div></div>
  <section class="card"><h2>${t('sDaily')}</h2><div class="bars" role="img" aria-label="${t('sDaily')}: ${day.join(', ')}">${day.map((n, i) => `<div tabindex="0" title="${fds(ds[i])}: ${n}"><b class="num">${n || ''}</b><i style="height:${n / mx * 100}%"></i><small>${+ds[i].slice(8)}</small></div>`).join('')}</div></section>
  <div class="info two"><section class="card"><h2>${t('sUsers')}</h2><div class="scroll"><table><thead><tr><th>${t('name')}</th><th class="n">${t('sLogins')}</th><th class="n">${t('sDocs')}</th><th>${t('latest')}</th></tr></thead><tbody>${Object.values(USERS).map(u => { const q = l.filter(x => x.u === u.id); return `<tr><td>${h(u.n)}<small>${h(LEVELS[u.lv])}</small></td><td class="n">${q.filter(x => x.a === 'login').length}</td><td class="n">${q.filter(x => x.a === 'doc').length}</td><td>${q.length ? fds(q[q.length - 1].d) : '–'}</td></tr>`; }).join('')}</tbody></table></div></section>
  <section class="card"><h2>${t('sTop')}</h2>${top('doc').map(([k, n]) => { const d = DOCS.find(x => x.id === k); return d ? `<div class="rw"><span>${h(d.n)}</span><b class="num">${n}</b></div>` : ''; }).join('') || empty(t('noData'))}</section>
  <section class="card"><h2>${t('sNohitL')}</h2>${top('nohit').map(([k, n]) => `<div class="rw"><span>${esc(k)}</span><b class="num">${n}</b></div>`).join('') || empty(t('noData'))}<p class="mut">${t('sNohitS')}</p></section></div></div>`;
};
A.stCsv = async () => { const { l } = stData(); if (await saveFile('usage-' + ST.prop + '-' + today() + '.csv', csv([['date', 'user', 'level', 'action', 'detail'], ...l.map(x => [x.d, nm(x.u), WHO[x.u] ? WHO[x.u].lv : '', x.a, x.x || ''])]))) toast(tr('saved'), 'ok'); };

start();
