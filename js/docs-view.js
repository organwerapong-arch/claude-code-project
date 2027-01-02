/* The documents page: list, search, one document on screen and on paper, the owner's note, and the assistant. */
const DF = { q: '', cat: '', d: '', ph: '', type: '', sort: 'no' };
/* "hr" means HR and the owner only, "fin" accounting and the owner only. HR also reads what managers read. */
const lvSee = d => ME.on ? d.acc === 'sup' && !d.arch : (d.acc === 'hr' ? isHr() : d.acc === 'fin' ? isFin() : can(d.acc) || isHr() && d.acc === 'mgr') && (!d.arch || can('owner'));
const docFind = id => docsOf(ST.prop).find(d => d.id === id && lvSee(d));
const docDep = d => d.d === 'all' ? d.acc === 'fin' ? L(CATS.fin) : tr('allDept') : dn(d.d);

/* ---------- search ---------- */
const IX = {}, docIx = d => IX[d.id] || (IX[d.id] = { n: (d.n.join(' ') + ' ' + d.no).toLowerCase(), b: [0, 1, 2].map(i => docText(d, i)).join(' ').toLowerCase() });
/* English is matched from the start of a word, so "to" does not find "stock". Thai and Lao have no spaces to go by. */
const RX = {}, hitW = (tx, w) => /^[a-z]/.test(w) ? (RX[w] = RX[w] || new RegExp('(^|[^a-z])' + w.replace(/[^a-z0-9 ]/g, '\\$&'))).test(tx) : tx.includes(w);
const COMMON = ' what when where how who why which the and for with from that this these you your our are can should must have has does did not any all about need there was were will '.split(' ');
/** Words to look for and how much each counts. Thai and Lao have no spaces, so the browser splits them where it can. */
function words(q) {
  const s = String(q).toLowerCase().normalize('NFC'), W = {};
  s.split(/[\s,?!.]+/).forEach(x => { if (/^[a-z]+$/.test(x)) { if (x.length < 3 || COMMON.includes(x)) return; const y = x.replace(/(ing|ies|es|ed|s)$/, ''); W[y.length > 3 ? y : x] = 1; } else if (x.length > 1) W[x] = 1; });
  SYN.forEach(g => { if (g.some(x => hitW(s, x))) g.forEach(x => { W[x] = 1; }); });
  if (window.Intl && Intl.Segmenter) for (const x of new Intl.Segmenter(/[\u0e80-\u0eff]/.test(s) ? 'lo' : 'th', { granularity: 'word' }).segment(s)) if (/[\u0e00-\u0eff]{3}/.test(x.segment) && !W[x.segment]) W[x.segment] = .5;
  /* A word that is in many documents says little about which one is meant. */
  const all = DOCS.map(docIx); return Object.entries(W).map(([w, k]) => [w, all.filter(x => hitW(x.b, w)).length > all.length * .3 ? k * .2 : k]);
}
/** Score a document against a question, in any of the three languages. */
function docScore(d, ws) { const x = docIx(d), b = x.b + ' ' + (d.note || '').toLowerCase(), c = (CATS[d.cat].join(' ') + ' ' + docDep(d)).toLowerCase(); return ws.reduce((s, [w, k]) => s + k * ((hitW(x.n, w) ? 5 : 0) + (hitW(b, w) ? 2 : 0) + (hitW(c, w) ? 1 : 0)), 0); }
/** The best matches first, without the long tail of weak ones. */
const docHits = (l, q, min) => { const ws = words(q), x = l.map(d => [d, docScore(d, ws)]).filter(z => z[1] > min).sort((a, b) => b[1] - a[1]); return x.filter(z => z[1] >= x[0][1] * .3).map(z => z[0]); };
function docList() {
  const at = d => d.d === 'all' ? -1 : DKEYS[ST.prop].indexOf(d.d), x = docsOf(ST.prop).filter(d => lvSee(d) && (!DF.cat || d.cat === DF.cat) && (!DF.d || d.d === DF.d || d.d === 'all' && d.acc !== 'fin') && (DF.ph === '' || String(d.ph) === DF.ph) && (!DF.type || d.type === DF.type)).sort((a, b) => at(a) - at(b));
  const l = DF.q.trim() ? docHits(x, DF.q, 0) : x; return DF.sort === 'name' ? l.sort((a, b) => L(a.n).localeCompare(L(b.n))) : DF.sort === 'cat' ? l.sort((a, b) => a.cat.localeCompare(b.cat)) : l;
}

/* ---------- page ---------- */
const docCard = d => `<button type="button" class="doc ${d.arch ? 'arch' : ''}" data-a="docOpen" data-x="${d.id}"><span class="ty t${d.type}">${d.type}</span><span><b>${h(d.n)}</b><small>${esc(docDep(d))} · ${h(DTYPES[d.type])}</small><small class="num">${d.no}${d.note ? ' ' + pill('soon', t('hasNote')) : ''}${d.acc !== 'sup' ? ' ' + pill('idle', t('acc_' + d.acc)) : ''}${d.arch ? ' ' + pill('idle', t('archived')) : ''}</small></span></button>`;
const docRes = () => { const x = docList(); return `<p class="mut">${t('docN', x.length)}${Object.entries(DF).some(([k, v]) => k !== 'sort' && v) ? ' · ' + btn('docClr', '', t('clearF'), 'lnk') : ''}${x.length ? ' · ' + btn('docSet', '', t('docSet'), 'lnk outb') : ''}</p>${DGS[DF.cat] && DF.sort === 'no' && !DF.q.trim() ? docGroups(x, DF.cat) : `<div class="docs ${ST.docv === 'list' ? 'list' : ''}">${x.map(docCard).join('')}</div>`}${x.length ? '' : empty(t('noDoc'), 'search')}`; };
/** Document sets with groups of their own, in reading order. Each group has a print button. */
const DGS = { hr: HRG, fin: FING };
const docGroups = (l, c) => Object.entries(DGS[c]).map(([k, n]) => [k, n, l.filter(d => d.g === k)]).filter(x => x[2].length).map(([k, n, x]) => `<section class="dgr"><h2>${h(n)} <small>${x.length}</small></h2>${btn('grpSet', c + '|' + k, ic('printer') + t('docSetG'), 'lnk outb')}<div class="docs ${ST.docv === 'list' ? 'list' : ''}">${x.map(docCard).join('')}</div></section>`).join('');
const grpDocs = c => { const l = docsOf(ST.prop).filter(lvSee); return Object.keys(DGS[c]).flatMap(k => l.filter(d => d.g === k)); };
A.grpSet = x => { const [c, k] = x.split('|'), l = grpDocs(c).filter(d => !k || d.g === k); if (l.length) printOut(h(k ? DGS[c][k] : CATS[c]), docPaper(l)); };
/* The tab on the HR page. */
const hrDocRes = () => { const q = (HV.dq || '').trim(), l = q ? docHits(grpDocs('hr'), q, 0) : grpDocs('hr'); return !l.length ? empty(t('noDoc'), 'search') : q ? `<div class="docs">${l.map(docCard).join('')}</div>` : docGroups(l, 'hr'); };
HVIEW.docs = () => `<p class="tip">${ic('lock')}<span>${t('hrDocsS')}</span></p><div class="hdb"><label class="srch">${ic('search')}<span class="sr">${t('search')}</span><input type="search" id="hdq" value="${esc(HV.dq || '')}" placeholder="${t('hrDocsPh')}" data-live="hrDocQ" autocomplete="off"></label>${btn('grpSet', 'hr|', ic('printer') + t('docSet'), 'btn outb')}</div><div id="hrdocs">${hrDocRes()}</div>`;
A.hrDocQ = v => { HV.dq = v; $('hrdocs').innerHTML = hrDocRes(); };
VIEW.docs = () => {
  const all = docsOf(ST.prop).filter(lvSee);
  return `<div class="w pg"><div class="ph"><h1>${t('tab_docs')}</h1><div class="acts">${seg('docv', ST.docv || 'grid', [['grid', ic('layout-grid') + `<span class="sr">${t('grid2')}</span>`], ['list', ic('list') + `<span class="sr">${t('list')}</span>`]])}${btn('docPrint', '', ic('printer') + t('docReg'), 'btn outb')}</div></div>
  <div class="phs">${PHASES.map((x, i) => `<button type="button" data-a="docPh" data-x="${i}" aria-pressed="${DF.ph === String(i)}"><i></i><b>${h(x)}</b><small>${t('docN', all.filter(d => d.ph === i).length)}</small></button>`).join('')}</div>
  <div class="dbar"><label class="srch">${ic('search')}<span class="sr">${t('search')}</span><input type="search" id="docq" value="${esc(DF.q)}" placeholder="${t('searchPh')}" data-live="docQ" autocomplete="off"></label>
  <select id="dcat" data-c="docCat" aria-label="${t('category')}">${opts([['', tr('allCat')], ...Object.entries(CATS).filter(([k]) => all.some(d => d.cat === k)).map(([k, v]) => [k, L(v)])], DF.cat)}</select><select id="ddep" data-c="docDep" aria-label="${t('dept')}">${opts([['', tr('allDept')], ...DKEYS[ST.prop].map(k => [k, dn(k)])], DF.d)}</select><select id="dtyp" data-c="docTyp" aria-label="${t('type')}">${opts([['', tr('allType')], ...Object.entries(DTYPES).map(([k, v]) => [k, L(v)])], DF.type)}</select><select id="dsort" data-c="docSort" aria-label="${t('sort')}">${opts([['no', tr('sortNo')], ['name', tr('sortName')], ['cat', tr('sortCat')]], DF.sort)}</select></div>
  <div id="docres">${docRes()}</div></div>`;
};
let nohitT;
A.docQ = v => { DF.q = v; $('docres').innerHTML = docRes(); clearTimeout(nohitT); nohitT = setTimeout(() => { if (ST.user && v.trim().length > 2 && !docList().length) log('nohit', v.trim().slice(0, 60)); }, 1500); };
const dfSet = k => v => { DF[k] = v; $('docres').innerHTML = docRes(); };
A.docCat = dfSet('cat'); A.docDep = dfSet('d'); A.docTyp = dfSet('type'); A.docSort = dfSet('sort');
A.docPh = v => { DF.ph = DF.ph === v ? '' : v; redraw(); };
A.docClr = () => { Object.assign(DF, { q: '', cat: '', d: '', ph: '', type: '' }); redraw(); };
A.docv = v => { ST.docv = v; saveUI(); redraw(); };

/* ---------- one document ---------- */
/** Sections and steps are numbered 1, 1.1, 1.2. Forms show a short table on screen and every empty row on paper. */
function docBody(d, paper) {
  /* Forms that guests fill in carry English beside the chosen language. */
  const g = x => paper && d.guest && ST.lang !== 'en' && x[2] && x[2] !== L(x) ? `${h(x)} <i>${esc(x[2])}</i>` : esc(x.length === 1 ? x[0] : L(x)), P = d.parts, many = P.reduce((n, p) => p.t === '#' ? [n[0], 0] : '-*'.includes(p.t) && !n[1] ? [n[0] + 1, 1] : n, [0, 0])[0] > 1;
  const single = P.filter(p => '-*'.includes(p.t)).length === 1; let s = 0, n = 0, open = '', out = ''; const to = k => { if (open !== k) { out += (open ? `</${open}>` : '') + (k ? `<${k}${k === 'ol' ? ' class="steps"' : ' class="dl"'}>` : ''); open = k; } };
  if (d.why) out += `<p class="why"><b>${t('docWhy')}</b> ${g(d.why)}</p>`; if (d.note) out += `<div class="dnote"><b>${t('docNote')}</b><p>${esc(d.note)}</p></div>`;
  /* On paper the last section stays on one page with the signatures, so nobody signs an empty page. */
  const end = P.map(p => p.t).lastIndexOf('#'), keep = paper && end > 0 && P.slice(end).some(p => p.t === '%') && !P.slice(end).some(p => p.t === '=');
  P.forEach((p, i) => {
    if (keep && i === end) { to(''); out += '<div class="keep">'; }
    if ('-*'.includes(p.t)) { to('ol'); n++; out += `<li class="${p.t === '*' ? 'must' : ''}">${single ? '' : `<b class="num">${many ? s + '.' + n : n}</b>`}<span>${p.t === '*' ? `<em>★<span class="sr">${t('docKey')}</span></em> ` : ''}${g(p.x)}</span></li>`; return; }
    if (p.t === '!') { if (!paper && (d.g in FING ? isFin() : isHr())) { to(''); out += `<p class="dnt fhr">${ic('lock')}<span><b>${t(d.g in FING ? 'docFin' : 'docHr')}</b> ${g(p.x)}</span></p>`; } return; }
    if (p.t === '^' || p.t === '&') { to('ul'); out += `<li class="bx"><i></i><span>${g(p.x)}</span>${p.t === '&' ? '<s></s>' : ''}</li>`; return; }
    to(''); if (p.t === '#') { s++; n = 0; out += `<h3>${many ? s + '. ' : ''}${g(p.x)}</h3>`; }
    else if (p.t === '.') out += `<p class="dnt">${g(p.x)}</p>`; else if (p.t === '?') out += `<p class="ln"><span>${g(p.x)}</span><i></i></p>${paper && p.more ? '<p class="ln"><i></i></p>'.repeat(p.more) : ''}`;
    else if (p.t === '%') out += `<div class="sgn">${p.l.map(x => `<div>${g(x)}<br>${t('docSignD')}</div>`).join('')}</div>`;
    else out += `<div class="scroll"><table class="${p.n ? 'fill' : ''}"><tr>${p.cols.map(x => `<th>${g(x)}</th>`).join('')}</tr>${p.rows.map(r => `<tr>${r.map(x => `<td>${g(x)}</td>`).join('')}</tr>`).join('')}${`<tr class="e">${'<td></td>'.repeat(p.cols.length)}</tr>`.repeat(paper ? p.n : Math.min(p.n, 2))}</table></div>${p.n && !paper ? `<p class="mut">${t('docRows', p.n)}</p>` : ''}`;
  }); to(''); if (keep) out += '</div>';
  if (P.some(p => p.t === '*')) out += `<p class="mut kl">★ ${t('docKey')}</p>`; if (paper && d.type !== 'FRM' && !P.some(p => p.t === '%')) out += `<div class="sgn"><div>${t('docOkBy')}<br>${t('docSignD')}</div></div>`; return out;
}
const docMeta = d => `${d.no} · ${h(DTYPES[d.type])} · ${esc(docDep(d))} · ${t('updated')} ${fd(docDay(d))}`;
A.docOpen = id => { const d = docFind(id); if (!d) return; if (ST.user && d.acc !== 'hr' && d.acc !== 'fin') log('doc', id); dlg(h(d.n), `<p class="mut">${docMeta(d)}</p><div class="dv">${docBody(d)}</div><p class="mut">${t('docBase')}</p>`, (can('owner') || isFin() && d.acc === 'fin' ? btn('docEdit', id, ic('edit') + t('edit')) : '') + btn('docCopy', id, ic('copy') + t('copy')) + btn('docOne', id, ic('printer') + t('print'), 'btn pri outb'), 'wide'); };
A.docCopy = async id => { const d = docFind(id); try { await navigator.clipboard.writeText([L(d.n), d.no, d.note, docText(d, LPOS[ST.lang])].filter(Boolean).join('\n')); toast(tr('copied'), 'ok'); } catch (e) { toast(tr('copyFail'), 'bad'); } };

/* ---------- on paper ---------- */
const DCSS = `<style>.pp .one{font-size:13.5px}.pp .tFRM{font-size:12.5px}.pp table{font-size:inherit}.pp h2{font-size:17px;line-height:1.5;margin:0;padding-top:6px}.pp h3{font-size:1.1em;margin:14px 0 4px;break-after:avoid}.pp .meta{color:#444;margin:2px 0 8px}.pp .one+.one{break-before:page}.pp .why{background:#f2f2f2;padding:6px 9px;margin:6px 0}.pp .dnote{border:1.5px solid #333;padding:6px 9px;margin:6px 0}.pp .dnote p{white-space:pre-line;margin:2px 0}.pp ol,.pp ul{list-style:none;margin:0;padding:0}.pp li{display:flex;gap:9px;padding:3px 0;break-inside:avoid}.pp li>b{min-width:27px}.pp li.must>span{font-weight:600}.pp em{font-style:normal}.pp .sr{display:none}.pp .bx>i{flex:none;width:12px;height:12px;border:1.3px solid #333;margin-top:3px}.pp .bx>s{flex:1;min-width:30%;align-self:flex-end;border-bottom:1px dotted #333}.pp .dnt{margin:4px 0}.pp .ln{display:flex;gap:8px;align-items:flex-end;margin:0;padding-top:11px;break-inside:avoid}.pp .ln>i{flex:1;min-width:40%;border-bottom:1px dotted #333}.pp td i,.pp th i,.pp h3 i,.pp span i,.pp .dnt i,.pp .why i,.pp .sgn i{font-style:normal;color:#555;font-weight:400;font-size:.9em}.pp tr{break-inside:avoid}.pp .e td{height:27px}.pp .fill td{height:27px}.pp .ln>i:only-child{min-width:100%;min-height:14px}.pp .keep{break-inside:avoid}.pp .sgn{display:flex;gap:30px;margin-top:38px;break-inside:avoid;break-before:avoid}.pp .sgn div{flex:1;border-top:1px solid #333;padding-top:4px}.pp .kl{margin-top:10px;color:#444}.pp .tPLN td,.pp .tPLN th{padding-top:2px;padding-bottom:2px}</style>`;
const docPaper = l => DCSS + l.map(d => `<section class="one t${d.type}">${l.length > 1 ? `<h2>${h(d.n)}</h2>` : ''}<p class="meta">${docMeta(d)}</p>${docBody(d, 1)}</section>`).join('');
const docWide = d => d.parts.some(p => p.n && p.cols.length > 6);
A.docOne = id => { const d = docFind(id); if (d) printOut(h(d.n) + (d.guest && ST.lang !== 'en' ? ' · ' + esc(d.n[2]) : ''), docPaper([d]), docWide(d)); };
A.docSet = () => { const l = docList(); if (l.length) printOut(t('tab_docs') + (DF.d ? ' · ' + esc(dn(DF.d)) : ''), docPaper(l)); };
A.docPrint = () => printOut(t('docReg'), `<table><tr><th>${t('docNo')}</th><th>${t('title')}</th><th>${t('category')}</th><th>${t('dept')}</th><th>${t('type')}</th><th>${t('updated')}</th></tr>${docList().map(d => `<tr><td>${d.no}</td><td>${h(d.n)}</td><td>${h(CATS[d.cat])}</td><td>${esc(docDep(d))}</td><td>${h(DTYPES[d.type])}</td><td>${fd(docDay(d))}</td></tr>`).join('')}</table>`);

/* ---------- the owner's settings for a document ---------- */
A.docEdit = id => { const d = docFind(id); DL = { cat: d.cat, acc: d.acc, ph: String(d.ph), arch: d.arch || 0, note: d.note || '' }; dlg(t('edit') + ' · ' + h(d.n), `${field(t('docNote'), `<textarea id="deN" rows="5" maxlength="1500" data-m="D.note" placeholder="${t('docNotePh')}">${esc(DL.note)}</textarea>`)}<p class="mut">${t('docNoteS')}</p>${can('owner') ? `<div class="g2">${field(t('category'), `<select id="deC" data-m="D.cat">${opts(Object.entries(CATS).map(([k, v]) => [k, L(v)]), d.cat)}</select>`)}${field(t('phase'), `<select id="deP" data-m="D.ph">${opts(PHASES.map((x, i) => [i, L(x)]), d.ph)}</select>`)}</div>${field(t('whoSees'), `<select id="deA" data-m="D.acc">${opts(['sup', 'mgr', 'area', 'hr', 'fin', 'owner'].map(k => [k, tr('acc_' + k)]), d.acc)}</select>`)}<label class="cb"><input type="checkbox" id="deH" data-m="D.arch" ${d.arch ? 'checked' : ''}> ${t('hideDoc')}</label>` : ''}`, btn('docSave', id, t('save'), 'btn pri')); };
A.docSave = id => { const was = db().docs[id] || {}, note = String(DL.note || '').trim(), v = { cat: DL.cat, acc: DL.acc, ph: +DL.ph, arch: DL.arch }; if (note) v.note = note; const day = note !== (was.note || '') ? today() : was.day; if (day) v.day = day; db().docs[id] = v; commit(); closeDlg(); redraw(); toast(tr('saved'), 'ok'); };

/* ---------- on a person's own phone ---------- */
const meDocs = s => { const l = docsOf(ST.prop).filter(d => lvSee(d) && (d.d === s.d || d.d === 'all')), rows = x => x.map(d => btn('docOpen', d.id, `<span>${h(d.n)}<small>${d.no}</small></span>${ic('chevron-right')}`, 'rw')).join(''), own = l.filter(d => d.d === s.d), all = l.filter(d => d.d === 'all' && d.cat !== 'hr'), hr = l.filter(d => d.d === 'all' && d.cat === 'hr'); return l.length ? `<section class="card"><h2>${t('meDocs')}</h2>${rows(own)}${all.length ? `<details ${own.length ? '' : 'open'}><summary>${t('meDocsAll', all.length)}</summary>${rows(all)}</details>` : ''}${hr.length ? `<details><summary>${t('meDocsHr', hr.length)}</summary>${rows(hr)}</details>` : ''}</section>` : ''; };

/* ---------- document assistant ---------- */
const CH = { msgs: [], busy: 0 };
A.chat = () => { dlg(ic('message-chatbot') + ' ' + t('askDocs'), `<div class="msgs" id="msgs">${chatMsgs()}</div>`, `<form id="cform" class="cf"><input id="cq" aria-label="${t('askPh')}" placeholder="${t('askPh')}" autocomplete="off"><button class="btn pri" type="submit" aria-label="${t('send')}">${ic('send')}</button></form>`, 'chat'); $('cq').focus(); const m = $('dlg').querySelector('.db'); m.scrollTop = m.scrollHeight; };
const chatMsgs = () => `<div class="m bot">${t('chatHi')}</div>${CH.msgs.length ? '' : `<div class="chips wrap">${[1, 2, 3].map(i => btn('chatS', tr('chatS' + i), t('chatS' + i), 'chip')).join('')}</div>`}${CH.msgs.map((m, i) => m.me ? `<div class="m me">${esc(m.tx)}</div>` : `<div class="m bot"><p class="pre">${esc(m.tx)}</p>${(m.docs || []).map(docFind).filter(Boolean).map(docCard).join('')}${m.docs && m.docs.length && !m.ai ? btn('chatAI', i, ic('sparkles') + t('askAI'), 'btn aib') : ''}</div>`).join('')}`;
const chatDraw = () => { const e = $('msgs'); if (!e) return; e.innerHTML = chatMsgs(); const b = e.parentElement; b.scrollTop = b.scrollHeight; };
A.chatS = q => ask(q);
A.sub_cform = () => { const q = $('cq').value.trim(); if (q) { $('cq').value = ''; ask(q); } };
/** The lines of a document that answer best, in the order they are written. */
/* A step also counts for the heading above it, and a table row for its column names, so "check-out" finds the steps under that heading. */
function bestLines(d, q) {
  const ws = words(q), pts = a => { const x = a.flat().join(' ').toLowerCase(); return ws.reduce((s, [w, k]) => s + (hitW(x, w) ? k : 0), 0); }, l = []; let up = 0;
  d.parts.forEach(p => { if (p.t === '#') up = pts([p.x]) / 2; else if (p.x) l.push([L(p.x), pts([p.x]) + up]); else if (p.rows && p.rows.length) { const c = pts(p.cols) / 2; p.rows.forEach(r => l.push([r.filter(x => x[0]).map(x => L(x) || x[0]).join(' → '), pts(r) + c + up])); } });
  const top = l.map((x, i) => [...x, i]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1] || a[2] - b[2]).slice(0, 4).sort((a, b) => a[2] - b[2]); return (top.length ? top : d.why ? [[L(d.why)], ...l.slice(0, 3)] : l.slice(0, 3)).map(x => '• ' + x[0]).join('\n');
}
function ask(q) { const hit = docHits(docsOf(ST.prop).filter(lvSee), q, 1).slice(0, 3); CH.msgs.push({ me: 1, tx: q }, hit.length ? { tx: L(hit[0].n) + '\n' + bestLines(hit[0], q), docs: hit.map(d => d.id), q } : { tx: tr('chatNone') }); if (!hit.length) log('nohit', q.slice(0, 60)); else log('ask', q.slice(0, 60)); chatDraw(); }
A.chatAI = async i => { const m = CH.msgs[+i]; if (!ASKAI || CH.busy) return; CH.busy = 1; m.ai = 1; const a = { tx: '…' }; CH.msgs.push(a); chatDraw(); try { const src = m.docs.map(docFind).filter(Boolean).map(d => '# ' + L(d.n) + '\n' + [d.note, docText(d, LPOS[ST.lang])].filter(Boolean).join('\n')).join('\n\n'); const r = await ASKAI([{ role: 'user', content: `Answer the question for hotel staff in ${{ th: 'Thai', lo: 'Lao', en: 'English' }[ST.lang]}, in at most 4 short sentences, using only the documents below. If they do not contain the answer, say so.\n\nDocuments:\n${src}\n\nQuestion: ${m.q}` }], { onText: ({ text }) => { a.tx = text; chatDraw(); } }); a.tx = r.text; } catch (e) { a.tx = tr('aiFail'); } CH.busy = 0; chatDraw(); };
