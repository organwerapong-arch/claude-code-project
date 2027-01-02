/* The hotel documents: the texts themselves, search, one document, paper, the owner's note and a person's own phone. */
const { start, ok } = require('./lib.js');
(async () => {
  const p = await start({ w: 1100 }), ev = (f, a) => p.evaluate(f, a);
  const bad = await ev(() => {
    const out = [], TH = /[\u0e00-\u0e7f]/, LO = /[\u0e80-\u0eff]/, ids = new Set(), nos = new Set(DOCS.map(d => d.no));
    const ck = (d, a) => { if (!a) return; const one = a.length === 1 && !TH.test(a[0]) && !LO.test(a[0]); if (!one && (a.length !== 3 || a.some(x => !x.trim()) || LO.test(a[0]) || TH.test(a[1]) || TH.test(a[2]) || LO.test(a[2]))) out.push(d.id + ': ' + a.join('|').slice(0, 90)); };
    DOCS.forEach(d => {
      if (ids.has(d.id)) out.push('twice ' + d.id); ids.add(d.id); if (!DTYPES[d.type] || !CATS[d.cat] || d.d !== 'all' && !DEPT[d.d] || !RANK[d.acc] && d.acc !== 'fin' || !PHASES[d.ph] || !/^[A-Z]{3}-[A-Z]{2,4}-\d\d$/.test(d.no) || (d.cat === 'hr' || d.acc === 'fin' || d.g) && !(DGS[d.cat] || DGS[d.acc] || HRG)[d.g] || d.cat === 'fin' && d.g && d.acc !== 'fin') out.push('head ' + d.id);
      ck(d, d.n); ck(d, d.why); d.parts.forEach(x => { ck(d, x.x); (x.cols || []).forEach(c => ck(d, c)); (x.l || []).forEach(c => ck(d, c)); (x.rows || []).forEach(r => { if (r.length !== x.cols.length) out.push(d.id + ' cells ' + r[0][0]); r.forEach(c => ck(d, c)); }); });
      (JSON.stringify(d).match(/(SOP|FRM|POL|PLN|GDE)-[A-Z]{2,4}-\d\d/g) || []).forEach(r => { if (!nos.has(r)) out.push(d.id + ' names ' + r); });
      if (!d.parts.some(x => '-*?^='.includes(x.t))) out.push('empty ' + d.id);
    }); if (nos.size !== DOCS.length) out.push('a number is used twice'); if (DOCS.length < 102) out.push('only ' + DOCS.length); return out;
  }); ok(!bad.length, 'texts: ' + bad.slice(0, 5).join(' / '));
  /* Limits that the daily checks use must be the ones the documents teach. */
  const has = (id, re) => ev(([i, r]) => new RegExp(r).test(docText(DOCS.find(d => d.id === i), 2)), [id, re]), lim = k => ev(x => { for (const f of Object.values(FORMS)) { const u = (f.units || []).find(y => y.k === x); if (u) return [u.min, u.max]; } }, k);
  ok(String(await lim('p1')) === '7.2,7.6' && await has('pool01', '7\\.2-7\\.6') && String(await lim('p2')) === '1,3' && await has('pool01', '1-3 ppm') && String(await lim('e1')) === '60,70' && await has('eng03', '60°C or above'), 'pool and hot water limits agree');

  /* The HR policies must teach the same figures as the rules the app counts with. */
  const D = await ev(() => HRC.DEF), days = k => D.lt.find(x => x.k === k).days;
  for (const [id, re, m] of [['hr23', `Annual leave · ${days('annual')} days`, 'annual leave'], ['hr23', `Sick leave · ${days('sick')} days`, 'sick leave'], ['hr23', `funeral · ${days('personal')} days`, 'personal leave'], ['hr23', `Maternity leave · ${days('maternity')} days`, 'maternity leave'], ['hr24', `${D.otDay} hours a day and ${D.otMonth} hours a month`, 'overtime limits'], ['hr24', `full ${D.otStep} minutes`, 'overtime steps'], ['hr24', `${D.rate.w1}%[^]*${D.rate.w2}%[^]*${D.rate.h1}%[^]*${D.rate.h2}%[^]*${D.rate.h3}%`, 'overtime rates'], ['hr29', `${D.night}% more`, 'night pay'], ['hr29', `${D.ss.me}% from you and ${D.ss.er}% more[^]*${D.ss.cap.toLocaleString('en')} kip`, 'social security'], ['hr22', `${D.hours} hours a day and ${D.week} hours a week`, 'working time'], ['hr50', `pay / ${D.days}`, 'daily pay']]) ok(await has(id, re), 'same as the rules: ' + m);

  await p.login('namkhan', '1001'); await p.act('go', 'docs'); ok(await p.locator('.doc').count() === await ev(() => DOCS.length), 'owner sees them all');
  const top = q => ev(x => { const l = docHits(docsOf(ST.prop).filter(lvSee), x, 0); return l.slice(0, 3).map(d => d.id).join(); }, q);
  for (const [q, id] of [['น้ำมันทอดต้องเปลี่ยนเมื่อไหร่', 'kit02'], ['ไฟไหม้ต้องทำอย่างไร', 'safe01'], ['ขั้นตอนเช็กอิน', 'fo01'], ['แขกทำกุญแจหาย', 'fo04'], ['ล้างมือกี่วินาที', 'kit04'], ['คนจมน้ำ', 'pool02'], ['แพ้อาหาร', 'kit05'], ['ตัวเรือด', 'hk05'], ['ນ້ຳຮ້ອນ', 'eng03'], ['ກະແຈ', 'fo04'], ['how to handle a complaint', 'fo06'], ['minimum age to buy alcohol', 'fb03'], ['SOP-HK-03', 'hk04'], ['ขั้นตอนนวดคนท้อง', 'spa01'], ['ใบรับของ', 'sto03']]) { const t = await top(q); ok(t.split(',').includes(id), `search "${q}" gave ${t}`); }
  await p.locator('#docq').fill('zzzqqq'); ok(await p.locator('.doc').count() === 0, 'nothing for nonsense'); await p.act('docClr');
  await p.locator('#dtyp').selectOption('FRM'); ok(await p.locator('.doc').count() === await ev(() => DOCS.filter(d => d.type === 'FRM').length), 'only forms'); await p.locator('#dtyp').selectOption('');

  await p.act('docOpen', 'hk01'); const tx = await p.locator('#dlg .dv').innerText(); ok(/1\.1/.test(tx) && /2\.5/.test(tx) && /★/.test(tx) && !/undefined|\[object/.test(tx), 'numbered steps'); await p.act('docEdit', 'hk01');
  await p.locator('#deN').fill('ห้องพักแบบ <b>A</b> ใช้เวลา 30 นาที'); await p.act('docSave', 'hk01'); await p.act('docOpen', 'hk01'); ok((await p.locator('#dlg .dnote').innerText()).includes('<b>A</b> ใช้เวลา 30 นาที'), 'our own details are shown as plain text'); await p.act('close');
  ok(await ev(() => docsOf('davoni').find(d => d.id === 'hk01').note) === undefined, 'for this place only');

  await ev(() => { window.print = () => {}; }); await p.act('docOpen', 'fo07'); await p.act('docOne', 'fo07'); const pr = await ev(() => $('print').innerText + $('print').querySelectorAll('tr.e').length); ok(/FRM-FO-02/.test(pr) && /Nationality/.test(pr) && /สัญชาติ/.test(pr) && /3$/.test(pr), 'guest form: two languages and its empty rows'); await p.act('close');
  await ev(() => A.docOne('safe04')); ok(await ev(() => { const P = $('print'); P.style.display = 'block'; const e = P.querySelector('.bx span i'), b = P.querySelector('.bx>i'); const r = !!e && getComputedStyle(e).borderTopWidth === '0px' && getComputedStyle(b).borderTopWidth !== '0px'; P.style.display = ''; return r; }), 'only the box is drawn as a box');
  await p.act('docOpen', 'sto03'); await p.act('docOne', 'sto03'); ok(await ev(() => $('print').querySelectorAll('tr.e').length === 14 && /landscape/.test($('print').innerHTML)), 'wide form'); await p.act('close');
  await p.act('docSet'); ok(await ev(() => $('print').querySelectorAll('.one').length === DOCS.length), 'the whole set'); await p.act('docPrint'); ok(await ev(() => $('print').querySelectorAll('tr').length === DOCS.length + 1), 'register');

  /* Every document opens in every language, also on a small phone, and nothing is wider than the screen. */
  await p.setViewportSize({ width: 360, height: 740 }); const wide = await ev(() => { const o = []; for (const l of ['th', 'lo', 'en']) { ST.lang = l; for (const d of DOCS) { A.docOpen(d.id); const b = $('dlg').querySelector('.db'); if (b.scrollWidth > b.clientWidth + 1) o.push(l + ' ' + d.id); if (/undefined|null|NaN/.test(b.innerText)) o.push('text ' + d.id); if ([...b.querySelectorAll('.steps li>b')].some(x => /^0/.test(x.textContent))) o.push('number ' + d.id); } } closeDlg(); ST.lang = 'th'; render(); return o; }); ok(!wide.length, 'too wide: ' + wide.slice(0, 6)); await p.setViewportSize({ width: 1100, height: 850 });

  /* What the assistant says to questions where a wrong answer would matter. */
  for (const [l, q, id, re] of [['en', 'what to do if a guest is choking', 'safe02', 'back'], ['th', 'แขกสำลักอาหาร', 'safe02', 'ตบกลางหลัง'], ['th', 'เบอร์ดับเพลิง', 'safe', '1190'], ['lo', 'ອຸນຫະພູມຕູ້ເຢັນ', 'kit01', '1-5°C'], ['th', 'น้ำมันทอดต้องเปลี่ยนเมื่อไหร่', 'kit02', '24%'], ['th', 'คลอรีนสระเท่าไหร่', 'pool01', '1-3 ppm'], ['th', 'ขั้นตอนเช็กเอาต์', 'fo01', 'รับกุญแจคืน']]) { const a = await ev(([l, q]) => { ST.lang = l; ask(q); const m = CH.msgs.pop(); CH.msgs.pop(); ST.lang = 'th'; return m; }, [l, q]); ok((a.docs || [''])[0].startsWith(id) && new RegExp(re).test(a.tx), `asked "${q}": ${a.docs} ${a.tx}`); }

  /* The assistant answers with the lines that fit, not the whole document. */
  await ev(() => { A.chat(); ask('ปลุกแขกไม่มีคนรับสาย'); }); const an = await p.locator('#msgs .bot p').last().innerText(); ok(an.split('\n').length <= 5 && /•/.test(an) && an.length < 900, 'short answer: ' + an.slice(0, 80));
  await p.setViewportSize({ width: 360, height: 740 }); ok(await ev(() => { const m = $('msgs'), w = m.getBoundingClientRect().width; return [...m.querySelectorAll('.m.bot')].every(e => getComputedStyle(e).position === 'static') && m.querySelector('.bot p').getBoundingClientRect().width > w * .6; }), 'answers use the width of a phone'); await p.setViewportSize({ width: 1100, height: 850 }); await p.act('close');

  /* The HR documents tab: for HR and the owner, grouped, searchable, printed by group. */
  await p.act('go', 'hr'); await p.act('hrTab', 'docs'); const nHr = await ev(() => DOCS.filter(d => d.g in HRG).length); ok(await p.locator('#hrdocs .doc').count() === nHr && await p.locator('#hrdocs .dgr').count() === 9, 'every HR document, in nine groups');
  for (const [q, id] of [['ใบเตือน', 'hr39'], ['ພະນັກງານລາອອກ', 'hr46'], ['employment contract', 'hr15'], ['ทำเงินเดือน', 'hr28'], ['ตั้งครรภ์', 'hr43'], ['หนังสือรับรอง', 'hr32'], ['work permit', 'hr21'], ['ใบสมัครงาน', 'hr12']]) { await p.locator('#hdq').fill(q); const g = await p.locator('#hrdocs .doc').first().getAttribute('data-x'); ok(g === id, q + ' → ' + g); } await p.locator('#hdq').fill('');
  await p.act('grpSet', 'hr|hire'); ok(await ev(() => $('print').querySelectorAll('.one').length === DOCS.filter(d => d.g === 'hire').length), 'prints one group'); await ev(() => A.grpSet('hr|')); ok(await ev(() => $('print').querySelectorAll('.one').length === DOCS.filter(d => d.g in HRG).length), 'prints them all');
  await p.act('docOpen', 'hr15'); ok(/ตรวจก่อนใช้ครั้งแรก/.test(await p.locator('#dlg .fhr').innerText()), 'HR reads the note on the contract'); await p.act('docOne', 'hr15'); ok(await ev(() => { const P = $('print'), x = P.innerText; return !/ตรวจก่อนใช้ครั้งแรก/.test(x) && /สัญญาจ้างงาน/.test(x) && /Employer/.test(x) && !!P.querySelector('.keep .sgn') && P.querySelectorAll('.bx>s').length === 2; }), 'but it is not on the paper that is signed');
  ok(await ev(() => !db().log.some(x => x.a === 'doc' && x.x === 'hr15')), 'who opened an HR-only document is not in the usage list');
  await p.act('close');
  await p.act('go', 'docs'); await p.locator('#dcat').selectOption('hr'); ok(await p.locator('.dgr').count() === 9 && await p.locator('.doc').count() === await ev(() => DOCS.filter(d => d.cat === 'hr').length), 'also in the documents tab'); await p.act('docClr');

  /* The accounting documents: for accounting and the owner, on the accounting page and in the documents tab. */
  await p.act('go', 'fin'); await p.act('finTab', 'docs'); const nFin = await ev(() => DOCS.filter(d => d.acc === 'fin').length); ok(nFin === 42 && await p.locator('main .doc').count() === nFin && await p.locator('main .dgr').count() === 7, 'every accounting document, in seven groups ' + nFin);
  await p.act('grpSet', 'fin|cash'); ok(await ev(() => $('print').querySelectorAll('.one').length === DOCS.filter(d => d.g === 'cash').length), 'prints one group'); ok(await ev(() => docHits(grpDocs('fin'), 'เงินสดย่อย', 0)[0].acc === 'fin' && /petty/i.test(docHits(grpDocs('fin'), 'petty cash', 0)[0].n[2])), 'found by searching');
  for (const w of [2002, 3003, 4004, 5005]) ok(await ev(w => { const u = ST.user; ST.user = { ...USERS[w] }; const l = docsOf(ST.prop).filter(lvSee).some(d => d.acc === 'fin' || d.cat === 'fin' && d.g), x = A.docOpen('fin01'), o = $('dlg').open; ST.user = u; return !l && !x && !o; }, w), 'accounting documents stay with accounting: ' + w);
  ok(await ev(() => { const u = ST.user; ST.user = { ...USERS[6006] }; const l = docsOf(ST.prop).filter(lvSee); ST.user = u; return l.filter(d => d.acc === 'fin').length === 42 && !l.some(d => d.acc === 'hr' || d.acc === 'mgr' || d.acc === 'owner'); }), 'accounting reads its own and the open ones');
  /* Hidden and managers' documents. */
  await ev(() => { db().docs.hk03 = { cat: 'ops', acc: 'sup', ph: 2, arch: 1, note: 'hid-note' }; db().docs.hk04 = { cat: 'sop', acc: 'mgr', ph: 2, arch: 0, note: 'mgr-note' }; commit(); });
  const seen = who => ev(w => { const u = ST.user; ST.user = { ...USERS[w] }; const l = docsOf(ST.prop).filter(lvSee).map(d => d.id); ST.user = u; return l; }, who);
  let l = await seen(5005); ok(l.includes('hr15') && l.includes('hr13'), 'HR sees the HR-only documents'); for (const w of [2002, 3003, 4004]) { l = await seen(w); ok(!l.some(x => ['hr15', 'hr28', 'hr49', 'hr52'].includes(x)) && l.includes('hr37') && l.includes('hr13') === (w !== 4004), 'HR-only documents stay with HR: ' + w); }
  l = await seen(4004); ok(!l.includes('hk03') && !l.includes('hk04') && !l.includes('hr01') && !l.includes('own01') && l.includes('hk01'), 'head of department'); l = await seen(3003); ok(!l.includes('hk03') && l.includes('hk04') && l.includes('hr01') && !l.includes('own01'), 'manager'); l = await seen(5005); ok(l.includes('hr01') && !l.includes('own01'), 'HR');
  const r = await ev(async () => { const s = STAFF.namkhan.find(x => x.d === 'hk' && !x.head); const u = ST.user; ST.user = null; await meIn('demo', s.id, 'namkhan'); return { docs: HR.namkhan.docs, me: s.id, back: !!u }; });
  ok(!/hid-note|mgr-note/.test(JSON.stringify(r.docs)) && /30 นาที/.test(JSON.stringify(r.docs)), 'notes sent to a phone: only of open documents');
  const mine = await p.locator('[data-a=docOpen]').evaluateAll(x => x.map(e => e.dataset.x)); ok(mine.includes('hk01') && mine.includes('safe01') && mine.includes('hr25') && !mine.some(x => ['hk03', 'hk04', 'hr15', 'hr13', 'hr01', 'own01', 'kit01', 'fo01'].includes(x)), 'own department and everyone\'s: ' + mine);
  await p.act('docOpen', 'hk01'); ok((await p.locator('#dlg').innerText()).includes('30 นาที') && await p.locator('#dlg [data-a=docEdit]').count() === 0, 'reads it with the note, cannot edit'); await p.act('docOne', 'hk01'); ok(/SOP-HK-01/.test(await ev(() => $('print').innerText)), 'and prints it'); ok(await ev(() => { closeDlg(); A.docOpen('hr01'); return !$('dlg').open; }), 'cannot open a managers\' document');
  await p.done('t_docs');
})();
