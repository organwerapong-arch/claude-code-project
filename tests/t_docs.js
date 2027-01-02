/* The hotel documents: the texts themselves, search, one document, paper, the owner's note and a person's own phone. */
const { start, ok } = require('./lib.js');
(async () => {
  const p = await start({ w: 1100 }), ev = (f, a) => p.evaluate(f, a);
  const bad = await ev(() => {
    const out = [], TH = /[\u0e00-\u0e7f]/, LO = /[\u0e80-\u0eff]/, ids = new Set(), nos = new Set(DOCS.map(d => d.no));
    const ck = (d, a) => { if (!a) return; const one = a.length === 1 && !TH.test(a[0]) && !LO.test(a[0]); if (!one && (a.length !== 3 || a.some(x => !x.trim()) || LO.test(a[0]) || TH.test(a[1]) || TH.test(a[2]) || LO.test(a[2]))) out.push(d.id + ': ' + a.join('|').slice(0, 90)); };
    DOCS.forEach(d => {
      if (ids.has(d.id)) out.push('twice ' + d.id); ids.add(d.id); if (!DTYPES[d.type] || !CATS[d.cat] || d.d !== 'all' && !DEPT[d.d] || !RANK[d.acc] || !PHASES[d.ph] || !/^[A-Z]{3}-[A-Z]{2,4}-\d\d$/.test(d.no)) out.push('head ' + d.id);
      ck(d, d.n); ck(d, d.why); d.parts.forEach(x => { ck(d, x.x); (x.cols || []).forEach(c => ck(d, c)); (x.l || []).forEach(c => ck(d, c)); (x.rows || []).forEach(r => { if (r.length !== x.cols.length) out.push(d.id + ' cells ' + r[0][0]); r.forEach(c => ck(d, c)); }); });
      (JSON.stringify(d).match(/(SOP|FRM|POL|PLN|GDE)-[A-Z]{2,4}-\d\d/g) || []).forEach(r => { if (!nos.has(r)) out.push(d.id + ' names ' + r); });
      if (!d.parts.some(x => '-*?^='.includes(x.t))) out.push('empty ' + d.id);
    }); if (nos.size !== DOCS.length) out.push('a number is used twice'); if (DOCS.length < 55) out.push('only ' + DOCS.length); return out;
  }); ok(!bad.length, 'texts: ' + bad.slice(0, 5).join(' / '));
  /* Limits that the daily checks use must be the ones the documents teach. */
  const has = (id, re) => ev(([i, r]) => new RegExp(r).test(docText(DOCS.find(d => d.id === i), 2)), [id, re]), lim = k => ev(x => { for (const f of Object.values(FORMS)) { const u = (f.units || []).find(y => y.k === x); if (u) return [u.min, u.max]; } }, k);
  ok(String(await lim('p1')) === '7.2,7.6' && await has('pool01', '7\\.2-7\\.6') && String(await lim('p2')) === '1,3' && await has('pool01', '1-3 ppm') && String(await lim('e1')) === '60,70' && await has('eng03', '60°C or above'), 'pool and hot water limits agree');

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

  /* Hidden and managers' documents. */
  await ev(() => { db().docs.hk03 = { cat: 'ops', acc: 'sup', ph: 2, arch: 1, note: 'hid-note' }; db().docs.hk04 = { cat: 'sop', acc: 'mgr', ph: 2, arch: 0, note: 'mgr-note' }; commit(); });
  const seen = who => ev(w => { const u = ST.user; ST.user = { ...USERS[w] }; const l = docsOf(ST.prop).filter(lvSee).map(d => d.id); ST.user = u; return l; }, who);
  let l = await seen(4004); ok(!l.includes('hk03') && !l.includes('hk04') && !l.includes('hr01') && !l.includes('own01') && l.includes('hk01'), 'head of department'); l = await seen(3003); ok(!l.includes('hk03') && l.includes('hk04') && l.includes('hr01') && !l.includes('own01'), 'manager'); l = await seen(5005); ok(l.includes('hr01') && !l.includes('own01'), 'HR');
  const r = await ev(async () => { const s = STAFF.namkhan.find(x => x.d === 'hk' && !x.head); const u = ST.user; ST.user = null; await meIn('demo', s.id, 'namkhan'); return { docs: HR.namkhan.docs, me: s.id, back: !!u }; });
  ok(!/hid-note|mgr-note/.test(JSON.stringify(r.docs)) && /30 นาที/.test(JSON.stringify(r.docs)), 'notes sent to a phone: only of open documents');
  const mine = await p.locator('[data-a=docOpen]').evaluateAll(x => x.map(e => e.dataset.x)); ok(mine.includes('hk01') && mine.includes('safe01') && !mine.some(x => ['hk03', 'hk04', 'hr01', 'own01', 'kit01', 'fo01'].includes(x)), 'own department and everyone\'s: ' + mine);
  await p.act('docOpen', 'hk01'); ok((await p.locator('#dlg').innerText()).includes('30 นาที') && await p.locator('#dlg [data-a=docEdit]').count() === 0, 'reads it with the note, cannot edit'); await p.act('docOne', 'hk01'); ok(/SOP-HK-01/.test(await ev(() => $('print').innerText)), 'and prints it'); ok(await ev(() => { closeDlg(); A.docOpen('hr01'); return !$('dlg').open; }), 'cannot open a managers\' document');
  await p.done('t_docs');
})();
