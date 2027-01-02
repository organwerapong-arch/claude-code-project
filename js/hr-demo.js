/* Sample people data for the plain page, kept in this browser. It answers through HRC.api, the same rules the Google side uses. */
let HDB = null;
const demoStaff = () => PK.flatMap(p => (STAFFX[p] || []).map(s => ({ ...s, place: p, on: s.on !== false })));
const demoSave = () => LS.set('hr_rows', HDB);
function demoRows() {
  if (HDB) return HDB; HDB = LS.get('hr_rows', null); if (HDB && HDB['set/main']) return HDB; HDB = { 'set/main': { from: addD(today(), -62) } }; const C = HRC.conf(HDB['set/main']), d0 = today(), cash = { kit: 3600000, eng: 3500000, fo: 3300000, spa: 3200000 };
  const papers = ['cv', 'idc', 'edu', 'health', 'photo', 'contract', 'rules'];
  PK.forEach(p => { const D = db(p); STAFF[p].forEach((s, n) => {
    const r = rng('hr' + p + s.id), start = addD(d0, n === 5 ? -40 : -Math.round(200 + r() * 1500)), e = HDB['emp/' + s.id] = { start, tel: '020 5550 ' + String(1000 + Math.floor(r() * 8999)), nat: 'Lao', sos: {}, docs: Object.fromEntries(papers.filter(() => r() > .12).map(k => [k, { v: 1, d: start }])), lv: {}, pay: { type: n % 9 === 8 ? 'day' : 'month', base: n % 9 === 8 ? 130000 : (cash[s.d] || 2900000) + (s.head ? 1400000 : 0), al: s.head ? [{ n: L(_('ค่าตำแหน่ง|ເງິນຕຳແໜ່ງ|Position')), v: 300000 }] : [], ss: 1, tax: 1, bank: '' }, code: String(50000000 + PK.indexOf(p) * 1000000 + (n + 1) * 1111) };
    if (n === 2) delete e.code;
    for (let i = -61; i <= 0; i++) {
      const d = addD(d0, i), c = (D.sched[d] || {})[s.id], k = 'att/' + d.slice(0, 7) + '_' + s.id, q = rng('at' + p + d + s.id); if (d < start) continue;
      if (c === 'L') { const t2 = q() < .5 ? 'sick' : q() < .7 ? 'annual' : 'personal'; HDB['leave/dm' + p[0] + s.id + d.replace(/-/g, '').slice(2)] = { s: s.id, k: t2, from: d, to: d, half: 0, days: 1, why: '', st: 'ok', was: {}, by: s.id, at: addD(d, -2) + ' 09:10', hist: [{ a: 'wait', by: s.id, at: addD(d, -2) + ' 09:10', n: '' }, { a: 'chk', by: 'u3', at: addD(d, -2) + ' 11:30', n: '' }, { a: 'ok', by: 'u5', at: addD(d, -2) + ' 16:20', n: '' }] }; continue; }
      const sh = HRC.shift(C, p, s.d, c); if (!sh) continue; const x = q(), inn = sh.a - 12 + Math.round(q() * 12) + (x > .94 ? 15 + Math.round(q() * 30) : 0), extra = q() > .93 ? 60 + Math.round(q() * 90) : 0, out = sh.b + Math.round(q() * 9) + extra, now = -i * 1440 + nowMin(); if (x < .006 && i < -2 || inn > now) continue;
      const w = { i: HRC.hhmm(inn), iv: 'k' }; if (out <= now && !(x > .5 && x < .506)) { w.o = HRC.hhmm(out); w.ov = 'k'; } (HDB[k] = HDB[k] || {})[d.slice(8)] = { w: [w] };
      if (extra && i < -3 && w.o) HDB['ot/dm' + p[0] + s.id + d.replace(/-/g, '').slice(2)] = { s: s.id, d, a: HRC.hhmm(sh.b), b: HRC.hhmm(sh.b + Math.floor(extra / 30) * 30), why: L(_('งานค้างจากกะ|ວຽກຄ້າງຈາກກະ|Work left from the shift')), st: 'ok', by: s.id, at: d + ' 15:00', hist: [{ a: 'wait', by: s.id, at: d + ' 15:00', n: '' }, { a: 'chk', by: 'u3', at: d + ' 18:10', n: '' }, { a: 'ok', by: 'u5', at: addD(d, 1) + ' 09:00', n: '' }] };
    }
  }); const S = STAFF[p], ask = (k, v) => { HDB[k] = { ...v, st: 'wait', by: v.s, at: d0 + ' 09:05', hist: [{ a: 'wait', by: v.s, at: d0 + ' 09:05', n: '' }] }; }, pass = k => { HDB[k].st = 'chk'; HDB[k].hist.push({ a: 'chk', by: 'u3', at: d0 + ' 10:20', n: '' }); };
  ask('leave/demo' + p[0] + '1', { s: S[4].id, k: 'annual', from: addD(d0, 5), to: addD(d0, 7), half: 0, days: 3, why: L(_('กลับบ้านเยี่ยมครอบครัว|ກັບບ້ານຢາມຄອບຄົວ|Visiting family')) }); ask('ot/demo' + p[0] + '1', { s: S[7].id, d: addD(d0, 1), a: '15:00', b: '18:00', why: L(_('งานเลี้ยง 40 คน|ງານລ້ຽງ 40 ຄົນ|Party for 40')) });
  ask('leave/demo' + p[0] + '2', { s: S[8].id, k: 'personal', from: addD(d0, 13), to: addD(d0, 13), half: 0, days: 1, why: L(_('ทำเอกสารที่อำเภอ|ເຮັດເອກະສານຢູ່ເມືອງ|Papers at the district office')) }); pass('leave/demo' + p[0] + '2');
  const o2 = 'ot/demo' + p[0] + '2'; ask(o2, { s: S[6].id, d: addD(d0, 1), a: '15:00', b: '17:00', why: L(_('เตรียมอาหารงานเลี้ยง|ກຽມອາຫານງານລ້ຽງ|Preparing the party food')) }); pass(o2); });
  demoSave(); return HDB;
}
/** The Google side, played by this browser. */
async function hrDemo(a, q, as) {
  const M = demoRows(), now = nowT(), u = ST.user, w = ST.user && ST.user.lv === 'acc' ? null : as ? { type: 'user', id: as.id, hr: HRC.isHr(as.lv), lv: RANK[as.lv], places: PK } : KIO.on ? { type: 'kiosk', p: KIO.p } : ME.on ? { type: 'staff', id: ME.id, p: ME.p } : { type: 'user', id: u.id, hr: isHr(), lv: RANK[u.lv], places: both() ? PK : [ST.prop] };
  await new Promise(r => setTimeout(r, 30)); if (!w) throw { code: 'DENIED' }; if (a === 'kiosk') { if (!w.hr) throw { code: 'DENIED' }; return { t: 'demo' }; }
  const box = { all: () => Object.entries(M), get: k => M[k] || null, put: l => { l.forEach(([k, v]) => { if (v == null) delete M[k]; else M[k] = JSON.parse(JSON.stringify(v)); }); demoSave(); }, staff: demoStaff, sched: p => db(p), now, newCode: () => String(10000000 + Math.floor(Math.random() * 89999999)), miss: () => false,
    putStaff: x => { const s = { id: x.id || 's' + uid().slice(-8), d: x.d, n: x.n, head: x.head, on: x.on }, p = x.place, l = STAFFX[p], i = l.findIndex(y => y.id === s.id); if (i >= 0) l[i] = s; else l.push(s); demoPeople(); LS.set('staffx', STAFFX); return s.id; } };
  return JSON.parse(JSON.stringify(HRC.api({ a, ...q }, w, box)));
}
/** Puts people added or changed in this browser in place. */
function demoPeople() { PK.forEach(p => { STAFF[p] = STAFFX[p].filter(s => s.on !== false); STAFFX[p].forEach(s => { WHO[s.id] = s; }); }); }
const STAFF0 = JSON.stringify(STAFF);
function demoReset() { HDB = null; LS.set('hr_rows'); LS.set('staffx'); Object.assign(STAFFX, JSON.parse(STAFF0)); demoPeople(); hrForget(); finReset(); }
if (!GS) { const x = LS.get('staffx', null); if (x && PK.every(p => Array.isArray(x[p]))) { Object.assign(STAFFX, x); demoPeople(); } }
const demoCode = code => { const M = demoRows(), k = Object.keys(M).find(x => x.startsWith('emp/') && M[x].code === code), s = k && demoStaff().find(y => y.id === k.slice(4) && y.on); return s || null; };
A.demoMe = () => { const s = demoStaff().find(y => y.place === LX.p && !y.head); demoRows(); meIn('demo', s.id, LX.p); };
A.demoKio = () => { LS.set('ktok', { t: 'demo', p: LX.p }); kioIn('demo', LX.p); };
