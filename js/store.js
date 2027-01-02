/* State, saved data and working rules.
   Everything the screens read or write goes through db() and commit() here. Opened as a plain page, the data is sample
   data kept in this browser. Served by Google Apps Script (GS), it is the hotel's own data, shared through js/sync.js. */
const GS = typeof google !== 'undefined' && !!(google.script && google.script.run);
const KEY = 'hrw1_';
const LS = {
  mem: {},          /* used when the browser gives this page no storage */
  get(k, d) { try { const v = localStorage.getItem(KEY + k); return v == null ? d : JSON.parse(v); } catch (e) { return k in this.mem ? JSON.parse(this.mem[k]) : d; } },
  set(k, v) { try { v === undefined ? localStorage.removeItem(KEY + k) : localStorage.setItem(KEY + k, JSON.stringify(v)); return true; } catch (e) { if (v === undefined) delete this.mem[k]; else this.mem[k] = JSON.stringify(v); return false; } },
};
const ST = { lang: 'th', prop: 'davoni', user: null, tab: 'home', ...LS.get('ui', {}) };
const saveUI = () => LS.set('ui', { lang: ST.lang, prop: ST.prop, user: ST.user, tab: ST.tab, docv: ST.docv });
const LPOS = { th: 0, lo: 1, en: 2 };

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/** Text in the current language. Plain strings (typed by people) come back unchanged. */
const L = x => Array.isArray(x) ? x[LPOS[ST.lang]] : x == null ? '' : String(x);
const h = x => esc(L(x));
/** Interface wording by key, with {0} {1} filled in; {s} is the English plural. Not escaped. */
const tr = (k, ...a) => { const e = T[k]; if (!e) return k; return L(e).replace(/\{(\d)\}/g, (m, i) => L(a[i])).replace(/\{s\}/g, +a[0] === 1 ? '' : 's'); };
const t = (k, ...a) => esc(tr(k, ...a));

/* ---------- dates and numbers ---------- */
const p2 = n => String(n).padStart(2, '0');
const dkey = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
const dparse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
/** The time at the property. With shared data it follows Google's clock, so a wrong clock or time zone on a phone does no harm. */
let CLK = 0;
const clock = () => new Date(Date.now() + CLK);
const today = () => dkey(clock());
const addD = (s, n) => { const d = dparse(s); d.setDate(d.getDate() + n); return dkey(d); };
const diffD = (a, b) => Math.round((dparse(b) - dparse(a)) / 864e5);
const monday = s => addD(s, -((dparse(s).getDay() + 6) % 7));
const nowMin = () => { const d = clock(); return d.getHours() * 60 + d.getMinutes(); };
const mins = s => { const [a, b] = String(s).split(':').map(Number); return a * 60 + (b || 0); };
const hm = m => { m = Math.max(0, Math.min(1439, Math.round(m))); return p2(Math.floor(m / 60)) + ':' + p2(m % 60); };
const nowHM = () => hm(nowMin());
const stamp = () => today() + ' ' + nowHM();
const lastDays = n => Array.from({ length: n }, (_, i) => addD(today(), i - n + 1));
const fd = s => s ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : '';
const fds = s => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const fdt = s => { const [d, tm] = String(s || '').split(' '); return d === today() ? tm : fds(d) + ' ' + (tm || ''); };
const DOW = [_('อา.|ທິດ|Sun'), _('จ.|ຈັນ|Mon'), _('อ.|ຄານ|Tue'), _('พ.|ພຸດ|Wed'), _('พฤ.|ພະຫັດ|Thu'), _('ศ.|ສຸກ|Fri'), _('ส.|ເສົາ|Sat')];
const DOWL = [_('วันอาทิตย์|ວັນອາທິດ|Sunday'), _('วันจันทร์|ວັນຈັນ|Monday'), _('วันอังคาร|ວັນອັງຄານ|Tuesday'), _('วันพุธ|ວັນພຸດ|Wednesday'), _('วันพฤหัสบดี|ວັນພະຫັດ|Thursday'), _('วันศุกร์|ວັນສຸກ|Friday'), _('วันเสาร์|ວັນເສົາ|Saturday')];
const MON = [_('มกราคม|ມັງກອນ|January'), _('กุมภาพันธ์|ກຸມພາ|February'), _('มีนาคม|ມີນາ|March'), _('เมษายน|ເມສາ|April'), _('พฤษภาคม|ພຶດສະພາ|May'), _('มิถุนายน|ມິຖຸນາ|June'), _('กรกฎาคม|ກໍລະກົດ|July'), _('สิงหาคม|ສິງຫາ|August'), _('กันยายน|ກັນຍາ|September'), _('ตุลาคม|ຕຸລາ|October'), _('พฤศจิกายน|ພະຈິກ|November'), _('ธันวาคม|ທັນວາ|December')];
const longDate = s => { const d = dparse(s); return L(DOWL[d.getDay()]) + ' ' + d.getDate() + ' ' + L(MON[d.getMonth()]) + ' ' + d.getFullYear(); };
const monName = ym => L(MON[+ym.slice(5, 7) - 1]) + ' ' + ym.slice(0, 4);
const money = n => Math.round(n || 0).toLocaleString('en-US');
/** Typed number, accepting a comma as decimal point. Empty or not a number gives null. */
const num = v => { const s = String(v == null ? '' : v).trim().replace(',', '.').replace(/[−–]/g, '-'); return /^[-+]?\d+(\.\d+)?$/.test(s) ? Number(s) : null; };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const dur = m => m >= 1440 ? tr('dDays', Math.floor(m / 1440)) : m >= 60 ? tr('dHours', Math.floor(m / 60)) : tr('dMins', Math.max(0, Math.round(m)));
const minsSince = s => { const [d, tm] = s.split(' '); return diffD(d, today()) * 1440 + nowMin() - mins(tm || '0:0'); };

/* ---------- repeatable random numbers for the sample history ---------- */
function rng(seed) { let a = 2166136261; for (const c of seed) a = Math.imul(a ^ c.charCodeAt(0), 16777619); return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
const pick = (r, a) => a[Math.floor(r() * a.length)];

/* ---------- lookups ---------- */
const WHO = {};
PK.forEach(p => STAFF[p].forEach(s => { WHO[s.id] = s; }));
/** Everyone on the list of a place, including people who have left. STAFF holds only those who can be given work. */
const STAFFX = JSON.parse(JSON.stringify(STAFF));
Object.values(USERS).forEach(u => { WHO[u.id] = u; });
const nm = id => WHO[id] ? L(WHO[id].n) : L(id);
const dn = (k, p) => { const x = DEPT[k]; if (!x) return tr('allDept'); return L(Array.isArray(x[1]) ? x[1] : x[1][p || ST.prop]); };
const stockOf = p => STOCK.filter(s => GS ? s.on && DKEYS[p].includes(s.d) && (s.place === 'all' || s.place === p) : !s.only || s.only === p);
const stockBy = k => STOCK.find(i => i.k === k) || { k, n: k, u: '', price: 0, min: 0, par: 0 };
/** Day a document was last updated. The sample texts carry only an age in days. */
const docDay = d => d.day > DOCDAY ? d.day : DOCDAY;
const docsOf = p => { const own = (ME.on ? HR[p] && HR[p].docs : db(p).docs) || {}; return DOCS.filter(d => !d.only || d.only === p).map(d => ({ ...d, ...own[d.id] })); };
const can = lv => ST.user && RANK[ST.user.lv] >= RANK[lv];
/** HR and the owner: the only ones who open people's records and approve schedules. */
const isHr = () => !!ST.user && HRC.isHr(ST.user.lv);
/** Accounting and the owner: the only ones who open the accounts. */
const isFin = () => !!ST.user && FINC.isFin(ST.user.lv);
/** Whether this person works with both properties. */
const both = () => GS ? PK.every(p => Sync.seen[p]) : can('area') || isHr() || isFin();

/* ---------- saved data ---------- */
const DBS = {};
function db(p) {
  p = p || ST.prop;
  if (GS) return DBS[p] || (DBS[p] = blankDb());
  if (!DBS[p]) {
    DBS[p] = LS.get('db_' + p, null) || seed(p);
    DBS[p].appr = DBS[p].appr || {}; if (DBS[p].last !== today()) rollover(p);
  }
  return DBS[p];
}
function commit(p) {
  p = p || ST.prop;
  if (GS) return Sync.touch(p);
  if (!LS.set('db_' + p, DBS[p])) {
    /* Browser storage is full: let go of the oldest photos first, then try once more. */
    let left = 6; DBS[p].subs.forEach(s => { if (left < 0) return; if (s.photos && s.photos.length && s.d !== today()) { s.photos = []; left--; } });
    if (!LS.set('db_' + p, DBS[p])) toast(tr('storeFull'), 'bad');
  }
}
function rollover(p) {
  const D = DBS[p]; let d = D.last < addD(today(), -30) ? addD(today(), -30) : D.last;
  for (; d < today(); d = addD(d, 1)) fill(p, D, d, 1440);
  fill(p, D, today(), nowMin()); schedFill(p, D); D.last = today();
  D.subs = D.subs.filter(s => s.d >= addD(today(), -45)); commit(p);
}

const NOTES = [_('แก้ไขหน้างานแล้ว|ແກ້ໄຂໜ້າງານແລ້ວ|Fixed on the spot'), _('รออะไหล่|ລໍອາໄຫຼ່|Waiting for a part'), _('แจ้งทีมแล้ว|ແຈ້ງທີມແລ້ວ|Team informed')];
/** Sample records for one day, for forms nobody has filled in. */
function fill(p, D, d, until) {
  const isToday = d === today();
  FKEYS[p].forEach(k => {
    const f = FORMS[k], r = rng(p + d + k), crew = STAFF[p].filter(s => s.d === f.d), by = pick(r, crew).id;
    if (f.kind === 'hourly') {
      f.slots.forEach(sl => { if (D.subs.some(s => s.f === k && s.d === d && s.slot === sl)) return; if (mins(sl) + 20 > until || r() < (isToday ? .12 : .05)) return; D.subs.push({ id: uid(), f: k, d, slot: sl, at: hm(mins(sl) + r() * 18), by, st: 'on_time', data: { who: by, i: Object.fromEntries(f.items.map(x => [x.k, { v: r() < .96 ? 1 : 0, n: '' }])) } }); });
      return;
    }
    if (D.subs.some(s => s.f === k && s.d === d)) return;
    if (mins(f.due) > until) return;
    const x = r(); if (x < (isToday ? .2 : .035)) return;
    const late = x > .92, at = hm(late ? mins(f.due) + 35 + r() * 40 : mins(f.due) - 5 - r() * 45);
    if (isToday && mins(at) > until) return;
    const s = { id: uid(), f: k, d, at, by, wit: crew[0].id, st: late ? 'late' : 'on_time', data: {} };
    if (f.kind === 'check') s.data.i = Object.fromEntries(f.items.map(i => { const bad = r() < .025 && !i.crit; return [i.k, { v: bad ? 0 : 1, n: bad ? pick(r, NOTES) : '' }]; }));
    if (f.kind === 'meas') s.data.u = Object.fromEntries(f.units.map(u => { const w = u.max - u.min, dec = w < 1 ? 2 : 1; return [u.k, { v: +(u.min + w * (.25 + r() * .5)).toFixed(dec) }]; }));
    if (f.kind === 'oil') { const day = diffD('2026-01-01', d); s.data.u = Object.fromEntries(f.units.map((u, i) => { const n = ((day + i * 2) % 5 + 5) % 5, tpm = +(12 + n * 3.1 + r()).toFixed(1); return [u.k, { v: tpm, tm: Math.round(168 + r() * 9), c: Math.min(3, Math.floor(n / 1.5)), a: tpm >= 24 ? 2 : tpm >= 20 ? 1 : 0 }]; })); }
    if (f.kind === 'duty') s.data.s = f.sets.map(() => { const ok = r() > .04; return { who: pick(r, crew).id, done: ok ? 1 : 0, why: ok ? '' : NOTES[1], head: ok ? 1 : 0 }; });
    if (f.kind === 'rooms') s.data.r = Object.fromEntries(PROPS[p].rooms.map(n => { const y = r(); return [n, y < .42 ? 'occ' : y < .74 ? 'ready' : y < .86 ? 'clean' : y < .96 ? 'dirty' : 'ooo']; }));
    if (f.kind === 'stock') s.data.k = Object.fromEntries(stockOf(p).map(i => { const open = Math.round(i.min * .8 + (i.par - i.min) * (.3 + r() * .7)), used = Math.round(i.min * (.1 + r() * .25)), loss = r() < .05 ? 1 : 0; const left = Math.max(0, open - used - loss); return [i.k, { open, recv: 0, loss, left, why: loss ? pick(r, NOTES) : '' }]; }));
    D.subs.push(s);
  });
}
function schedFill(p, D) {
  for (let i = -62; i <= 13; i++) {
    const d = addD(today(), i); if (D.sched[d]) continue;
    D.sched[d] = {}; if (i <= 0) D.pub[d] = addD(d, -1) + ' 17:30';
    const w = dparse(d).getDay();
    STAFF[p].forEach((s, n) => { const r = rng(p + d + s.id)(); D.sched[d][s.id] = (n + w) % 7 === 0 ? 'O' : r < .04 ? 'L' : s.d === 'pub' ? 'N' : n % 3 === 1 ? 'A' : 'M'; });
  }
}
function seed(p) {
  const D = { last: today(), subs: [], alerts: [], repairs: [], hand: [], notices: [], audits: [], reqs: [], stock: {}, ordered: {}, sched: {}, pub: {}, appr: {}, fb: [], log: [], docs: {}, rev: {}, months: {} };
  const now = today(), r = rng('seed' + p), nam = p === 'namkhan', S = STAFF[p];
  for (let i = 30; i > 0; i--) fill(p, D, addD(now, -i), 1440);
  fill(p, D, now, nowMin()); schedFill(p, D);
  stockOf(p).forEach((i, n) => { D.stock[i.k] = (nam ? [2, 7, 13] : [1, 4, 9]).includes(n) ? Math.floor(i.min * .55) : Math.round(i.min * 1.2 + (i.par - i.min) * r() * .7); });
  /* Two readings that need attention, on the latest cold-store and pool or bar records. */
  const flag = (f, u, v, acts) => { const s = D.subs.filter(x => x.f === f).sort((a, b) => (a.d + a.at).localeCompare(b.d + b.at)).pop(); if (!s) return; const U = FORMS[f].units.find(x => x.k === u); s.data.u[u] = { v, a: acts }; D.alerts.push({ id: uid(), kind: 'meas', f, k: u, d: s.d, at: s.d + ' ' + s.at, by: s.by, val: v, u: U.u, re: [], due: plus2h(s.d + ' ' + s.at), st: 'open' }); };
  if (nam) { flag('pool_am', 'p2', .6, 0); flag('kit_am', 'f3', -14.5, 2); } else { flag('kit_am', 'f2', 6.8, 0); flag('fb_temp', 'b3', 8.4, 2); }
  for (let i = 0; i < 9; i++) { const d = addD(now, -3 - i * 3), f = pick(r, nam ? ['pool_am', 'kit_pm', 'eng_am'] : ['kit_am', 'kit_pm', 'eng_am']), s = D.subs.find(x => x.f === f && x.d === d); if (!s) continue; const U = pick(r, FORMS[f].units), v = +(U.max + (U.max - U.min) * .35).toFixed(1); s.data.u[U.k] = { v, a: 0 }; D.alerts.push({ id: uid(), kind: 'meas', f, k: U.k, d, at: d + ' ' + s.at, by: s.by, val: v, u: U.u, re: [{ at: d + ' ' + hm(mins(s.at) + 95), v: +((U.max + U.min) / 2).toFixed(1), by: s.by }], due: plus2h(d + ' ' + s.at), st: 'closed', cAt: d + ' ' + hm(mins(s.at) + 95), cBy: s.by, note: ACTS[U.kind][0] }); }
  const rep = (d, n, pr, ago, st) => D.repairs.push({ id: uid(), d, n: _(n), pr: _(pr), at: ago ? addD(now, -ago) + ' 09:' + p2(10 + ago) : now + ' ' + hm(Math.max(0, nowMin() - 40)), by: pick(r, S.filter(s => s.d === d).concat(S[0])).id, st, up: st === 'open' ? '' : pick(r, S.filter(s => s.d === 'eng')).id, note: '' });
  if (nam) { rep('hk', 'แอร์ห้อง V2|ແອຫ້ອງ V2|Air conditioner, V2', 'มีน้ำหยด|ມີນ້ຳຢົດ|Dripping water', 1, 'open'); rep('gar', 'ราวทางลงแม่น้ำ|ຮາວທາງລົງແມ່ນ້ຳ|River steps railing', 'น็อตหลวม 2 จุด|ນັອດຫຼວມ 2 ຈຸດ|Two loose bolts', 5, 'doing'); rep('kit', 'ตู้แช่แข็ง 1|ຕູ້ແຊ່ແຂງ 1|Freezer 1', 'อุณหภูมิไม่ลง|ອຸນຫະພູມບໍ່ລົງ|Not cooling enough', 0, 'open'); rep('act', 'คายักลำที่ 3|ຄາຢັກລຳທີ 3|Kayak no. 3', 'ที่วางเท้าหัก|ບ່ອນວາງຕີນຫັກ|Broken footrest', 9, 'done'); }
  else { rep('hk', 'ฝักบัวห้อง 304|ຝັກບົວຫ້ອງ 304|Shower, room 304', 'น้ำไหลอ่อน|ນ້ຳໄຫຼຄ່ອຍ|Weak water flow', 1, 'open'); rep('fb', 'ตู้เค้ก|ຕູ້ເຄັກ|Cake display', 'ยางขอบประตูเสื่อม|ຢາງຂອບປະຕູເສື່ອມ|Worn door seal', 4, 'doing'); rep('pub', 'ไฟป้ายหน้าโรงแรม|ໄຟປ້າຍໜ້າໂຮງແຮມ|Front sign light', 'ดับบางส่วน|ດັບບາງສ່ວນ|Partly out', 0, 'open'); rep('fo', 'ลิฟต์|ລິຟ|Lift', 'ประตูปิดช้า|ປະຕູປິດຊ້າ|Door closes slowly', 8, 'done'); }
  D.hand.push({ id: uid(), d: 'fo', at: addD(now, -1) + ' 22:10', by: S[1].id, tx: nam ? _('แขก V1 ขอออกเรือดูพระอาทิตย์ขึ้น 05:45 เตรียมกาแฟและผ้าห่ม|ແຂກ V1 ຂໍອອກເຮືອເບິ່ງຕາເວັນຂຶ້ນ 05:45 ກຽມກາເຟ ແລະ ຜ້າຫົ່ມ|V1 booked the 05:45 sunrise boat. Prepare coffee and blankets') : _('ห้อง 502 เช็กเอาต์เช้ามาก 04:30 เตรียมอาหารเช้าใส่กล่อง 2 ชุด|ຫ້ອງ 502 ເຊັກເອົາເຊົ້າຫຼາຍ 04:30 ກຽມອາຫານເຊົ້າໃສ່ກ່ອງ 2 ຊຸດ|Room 502 leaves at 04:30. Prepare 2 boxed breakfasts') });
  D.notices.push({ id: uid(), pin: 1, n: nam ? _('ซ้อมอพยพริมน้ำ|ຊ້ອມອົບພະຍົບແຄມນ້ຳ|Riverside evacuation drill') : _('ประชุมทีมทุกแผนก|ປະຊຸມທີມທຸກພະແນກ|All-team meeting'), tx: nam ? _('15:00 พบกันที่ศาลาริมน้ำ ใช้เวลา 30 นาที|15:00 ພົບກັນທີ່ສາລາແຄມນ້ຳ ໃຊ້ເວລາ 30 ນາທີ|15:00 at the river pavilion, 30 minutes') : _('15:00 ที่คาเฟ่ชั้นล่าง ใช้เวลา 30 นาที|15:00 ທີ່ຄາເຟ່ຊັ້ນລຸ່ມ ໃຊ້ເວລາ 30 ນາທີ|15:00 in the ground-floor cafe, 30 minutes'), from: addD(now, -1), to: addD(now, 3), by: 'u3' });
  /* Evaluations over the last two months */
  S.forEach((s, n) => [0, 1].forEach(back => {
    if (!back && n % 3 === 2) return;
    const mStart = dparse(now); mStart.setDate(1); if (back) mStart.setMonth(mStart.getMonth() - 1);
    const dEnd = back ? 27 : dparse(now).getDate(), d = dkey(new Date(mStart.getFullYear(), mStart.getMonth(), Math.max(1, Math.floor(dEnd * (.15 + r() * .8)))));
    const weak = r() < .16, sc = {}, notes = {};
    sopItems(s.d).forEach(i => { const x = r(); sc[i.k] = x < .5 ? 1 : x < .86 ? 2 : weak && x > .93 ? 4 : 3; if (sc[i.k] > 2) notes[i.k] = _('ขาดบางขั้นตอน สอนซ้ำแล้ว|ຂາດບາງຂັ້ນຕອນ ສອນຄືນແລ້ວ|Missed a step, coached again'); });
    const st = back ? 'hq' : n % 5 === 1 ? 'submitted' : n === 3 ? 'returned' : 'approved';
    const a = { id: uid(), d, dep: s.d, staff: s.id, shift: 'M', by: 'u4', sc, notes, st, at: d + ' 14:20', sign: '', plan: weak ? _('ฝึกซ้ำกับหัวหน้าแผนก|ຝຶກຄືນກັບຫົວໜ້າພະແນກ|Retrain with the department head') : '', follow: weak ? addD(d, 14) : '', hist: st === 'submitted' ? [] : [{ a: st === 'returned' ? 'returned' : 'approved', by: 'u3', at: d + ' 17:05', n: st === 'returned' ? _('ขอเหตุผลข้อที่ได้ 3 เพิ่ม|ຂໍເຫດຜົນຂໍ້ທີ່ໄດ້ 3 ເພີ່ມ|Please explain the 3s further') : '' }] };
    if (st === 'hq') a.hist.push({ a: 'hq', by: 'u2', at: d.slice(0, 8) + '28 10:00', n: '' });
    D.audits.push(a);
  }));
  const fb = (kind, tx, st, ago, re) => D.fb.push({ id: uid(), kind, tx: _(tx), st, at: addD(now, -ago) + ' 11:20', by: 'u4', re: re ? [{ by: 'u1', at: addD(now, -ago + 1) + ' 09:00', tx: _(re) }] : [] });
  fb('idea', 'อยากให้เรียงห้องตามชั้น|ຢາກໃຫ້ລຽງຫ້ອງຕາມຊັ້ນ|Please sort rooms by floor', 'done', 6, 'ปรับให้แล้ว|ປັບໃຫ້ແລ້ວ|Done');
  fb('bug', 'รูปขึ้นช้าเมื่อเน็ตอ่อน|ຮູບຂຶ້ນຊ້າເມື່ອເນັດອ່ອນ|Photos load slowly on weak internet', 'open', 1);
  for (let i = 13; i >= 0; i--) { const d = addD(now, -i), q = rng('log' + p + d); ['u1', 'u2', 'u3', 'u4', 'u4', 'u3'].forEach(u => { if (q() < .78) D.log.push({ d, u, a: 'login' }); if (q() < .6) D.log.push({ d, u, a: 'doc', x: pick(q, DOCS.filter(z => (!z.only || z.only === p) && z.acc !== 'hr' && z.acc !== 'fin')).id }); }); if (q() < .25) D.log.push({ d, u: 'u4', a: 'nohit', x: pick(q, ['ใบลา', 'ໃບລາ', 'leave form', 'ประกันสังคม']) }); }
  if (!DBS[p]) DBS[p] = D; commit(p);
  return D;
}
function plus2h(s) { const [d, tm] = s.split(' '), m = mins(tm) + 120; return m >= 1440 ? addD(d, 1) + ' ' + hm(m - 1440) : d + ' ' + hm(m); }
const log = (a, x) => { db().log.push({ id: uid(), d: today(), u: ST.user.id, a, x }); if (!GS && db().log.length > 1500) db().log.shift(); commit(); };

/* ---------- rules ---------- */
const DONE = { on_time: 1, late: 1, early: 1 };
const subsOf = (p, f, d) => db(p).subs.filter(s => s.f === f && s.d === d);
/** Where one form stands on one day. */
function state(p, k, d) {
  const f = FORMS[k], subs = subsOf(p, k, d), isT = d === today(), m = nowMin(), before = tm => d + ' ' + tm < (db(p).start || '');
  if (f.kind === 'hourly') {
    const got = f.slots.filter(s => subs.some(x => x.slot === s)), miss = f.slots.filter(s => !got.includes(s) && !before(s) && (!isT || mins(s) + 30 < m)), cur = isT ? f.slots.find(s => !got.includes(s) && mins(s) + 30 >= m) : null;
    const s = !got.length && before(f.slots[f.slots.length - 1]) ? 'none' : got.length === f.slots.length ? 'on_time' : miss.length ? (isT ? 'overdue' : 'missed') : cur && mins(cur) - m <= 30 ? 'soon' : 'pending';
    return { s, n: got.length, of: f.slots.length, miss, cur, sub: subs[subs.length - 1], late: miss.length ? m - mins(miss[0]) : 0, left: cur ? mins(cur) - m : 0 };
  }
  const sub = subs.length ? subs.reduce((a, b) => (b.at >= a.at ? b : a)) : null;
  if (sub) return { s: sub.st, sub };
  if (before(f.due)) return { s: 'none' };
  if (d < today()) return { s: 'missed' };
  const left = mins(f.due) - m;
  return left < 0 ? { s: 'overdue', late: -left } : left <= 120 ? { s: 'soon', left } : { s: 'pending', left };
}
function dayScore(p, d, dep) {
  let done = 0, all = 0, over = 0, late = 0;
  FKEYS[p].forEach(k => { if (dep && FORMS[k].d !== dep) return; const x = state(p, k, d); if (x.s === 'none') return; all++; if (DONE[x.s]) done++; if (x.s === 'overdue' || x.s === 'missed') over++; if (x.s === 'late') late++; });
  return { done, all, over, late, pct: all ? Math.round(done / all * 100) : 0 };
}
const lowStock = p => stockOf(p).filter(i => db(p).stock[i.k] != null && db(p).stock[i.k] < i.min);
const openAlerts = p => db(p).alerts.filter(a => a.st === 'open');
const unitOf = a => a.kind === 'crit' ? FORMS[a.f].items.find(i => i.k === a.k) : FORMS[a.f].units.find(u => u.k === a.k);
const okUnit = (u, v) => v >= u.min && v <= u.max;
const rangeTx = u => u.min <= -25 ? '≤ ' + u.max + ' ' + u.u : u.min + ' – ' + u.max + ' ' + u.u;
const oilLevel = v => v == null ? '' : v >= 24 ? 'bad' : v >= 20 ? 'warn' : 'ok';
const onShift = (p, dep) => STAFF[p].filter(s => (!dep || s.d === dep) && 'MAN'.includes((db(p).sched[today()] || {})[s.id] || 'O'));

/* SOP grades: 1 is best, 5 is worst. A critical item at 4 or 5 fails the whole sheet. */
function grade(a) {
  const its = sopItems(a.dep), v = its.map(i => a.sc[i.k]).filter(x => typeof x === 'number'), avg = v.length ? v.reduce((x, y) => x + y, 0) / v.length : null;
  const crit = its.filter(i => i.crit && a.sc[i.k] >= 4);
  return { avg, crit, rated: v.length, na: its.filter(i => a.sc[i.k] === 'NA').length, all: its.length, g: avg == null ? '' : crit.length ? 'fail' : avg <= 1.5 ? 'excellent' : avg <= 2.5 ? 'good' : avg <= 3.5 ? 'fair' : avg <= 4.5 ? 'improve' : 'urgent' };
}
/** Save a filled form, then open alerts for whatever is out of range. */
function submit(p, k, d, data, extra) {
  const D = db(p), f = FORMS[k], m = nowMin(), dueM = mins(extra.slot || f.due);
  const st = d !== today() || m > dueM + 30 ? 'late' : !extra.slot && m < dueM - 240 ? 'early' : 'on_time';
  D.subs = D.subs.filter(s => !(s.f === k && s.d === d && (s.slot || '') === (extra.slot || '')));
  const s = { id: uid(), f: k, d, slot: extra.slot, at: nowHM(), by: ST.user.id, wit: extra.wit, note: extra.note, photos: extra.photos || [], st, data, q: GS || navigator.onLine ? 0 : 1 };
  D.subs.push(s);
  /* Refilling a form replaces the alerts it opened earlier the same day. */
  D.alerts = D.alerts.filter(a => !(a.f === k && a.d === d && a.st === 'open'));
  const add = (kind, key, o) => D.alerts.push({ id: uid(), kind, f: k, k: key, d, at: stamp(), by: ST.user.id, re: [], due: plus2h(stamp()), st: 'open', ...o });
  if (f.kind === 'meas') f.units.forEach(u => { const x = data.u[u.k]; if (!x.skip && !okUnit(u, num(x.v))) add('meas', u.k, { val: num(x.v), u: u.u }); });
  if (f.kind === 'check') f.items.forEach(i => { const x = data.i[i.k]; if (i.crit && x.v === 0) add('crit', i.k, { val: x.n }); });
  if (f.kind === 'stock') stockOf(p).forEach(i => { const x = data.k[i.k]; if (num(x.left) != null) { D.stock[i.k] = num(x.left); if (GS) Sync.abs[p].add('stock/' + i.k); if (num(x.left) >= i.min) delete D.ordered[i.k]; } });
  commit(p); return s;
}
/** Recent activity for the home page. */
function feed(p, n) {
  const D = db(p), out = [];
  D.subs.forEach(s => out.push({ at: s.d + ' ' + s.at, by: s.by, i: 'check', tx: L(FORMS[s.f].n) + (s.slot ? ' · ' + s.slot : ''), c: s.st === 'late' ? 'warn' : 'ok' }));
  D.alerts.forEach(a => { const u = unitOf(a); out.push({ at: a.at, by: a.by, i: 'alert-triangle', tx: tr('fAlert', u.n), c: 'bad' }); if (a.cAt) out.push({ at: a.cAt, by: a.cBy, i: 'circle-check', tx: tr('fClosed', u.n), c: 'ok' }); });
  D.audits.forEach(a => a.hist.concat({ a: 'sent', by: a.by, at: a.at }).forEach(x => out.push({ at: x.at, by: x.by, i: 'clipboard-check', tx: tr('fAud_' + x.a, nm(a.staff)), c: x.a === 'returned' ? 'warn' : 'ok' })));
  D.repairs.forEach(x => out.push({ at: x.at, by: x.by, i: 'tool', tx: tr('fRepair', x.n), c: 'warn' }));
  const cut = stamp(); return out.filter(x => x.at <= cut).sort((a, b) => b.at.localeCompare(a.at)).slice(0, n);
}
