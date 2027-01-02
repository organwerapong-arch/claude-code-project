/* Accounting rules: daily income, expenses, cash, bills, approvals, checklists, and who may see or change what.
   The same file runs in the page and in Google Apps Script, so both sides always agree.
   Nothing here touches the screen, the clock or the Sheet; those are handed in.

   Records, all kept in one private place away from the shared daily data. <p> is the property:
     set/main               the rules of the house (only what differs from DEF)
     day/<p>_<yyyy-mm-dd>   one day's income: { d, in: { room: 0 }, cash: { LAK: 0 }, rate: { THB: 0 }, pay: { card: 0 }, adv, used, n, ph, st }
                            adv = deposits received that day, used = earlier deposits counted as income that day
                            st 'sent' (waiting for the owner) or 'ok' (the owner checked it)
     exp/<p>_<id>           money paid out: { d, cat, tx, amt, cur, rate, how, to, no, vat, ph, ask, bill, n, st }  how 'petty' | 'cash' | 'bank'
     mv/<p>_<id>            money moved: { k: 'dep' cash to the bank | 'top' petty cash filled | 'cnt' petty cash counted | 'rec' a debt received, d, cur, amt, from, sys, bill, n, ph, st }
     bill/<p>_<id>          money owed: { t: 'ap' we owe | 'ar' owed to us, who, no, d, due, cat, amt, cur, rate, vat, tx, ph, paid, pd, st }
     ask/<p>_<id>           asking the owner: { k, tt, dep, who, sup, amt, cur, rate, need, why, q, ph, paid, st, n }  st 'wait' → 'ok' | 'no' | 'back' (then 'wait' again), or 'off'
     chk/<p>_<list>_<day>   one checklist: { d, t: { a1: { v: 'y' | 'n' | 'x', n, by, at } }, n, by, at, rv: { by, at, n } }
     bud/<p>_<yyyy-mm>      budget: { inc: {}, exp: {} }        close/<p>_<yyyy-mm>  { st: 'ok' } when the month is locked
   Nothing is deleted. A wrong entry is cancelled (st 'void') and stays readable, with who changed what in hist. */
const FINC = (() => {
  const X = HRC, PL = ['davoni', 'namkhan'], isDay = X.isDay;
  /** Only these levels open the accounts. */
  const isFin = lv => lv === 'acc' || lv === 'owner';
  const DEF = {
    inc: [
      { k: 'room', n: ['ห้องพัก', 'ຫ້ອງພັກ', 'Rooms'] }, { k: 'fb', n: ['อาหาร', 'ອາຫານ', 'Food'] }, { k: 'bar', n: ['เครื่องดื่มและบาร์', 'ເຄື່ອງດື່ມ ແລະ ບາ', 'Drinks and bar'] },
      { k: 'spa', n: ['สปา', 'ສະປາ', 'Spa'], only: 'namkhan' }, { k: 'act', n: ['กิจกรรมและเรือ', 'ກິດຈະກຳ ແລະ ເຮືອ', 'Activities and boats'], only: 'namkhan' },
      { k: 'evt', n: ['จัดเลี้ยงและประชุม', 'ຈັດລ້ຽງ ແລະ ປະຊຸມ', 'Events and meetings'] }, { k: 'oth', n: ['รายได้อื่น', 'ລາຍໄດ້ອື່ນ', 'Other income'] },
    ],
    exp: [
      { k: 'food', n: ['วัตถุดิบอาหาร', 'ວັດຖຸດິບອາຫານ', 'Food cost'] }, { k: 'drink', n: ['เครื่องดื่มสำหรับขาย', 'ເຄື່ອງດື່ມສຳລັບຂາຍ', 'Drinks cost'] },
      { k: 'pay', n: ['เงินเดือนและสวัสดิการ', 'ເງິນເດືອນ ແລະ ສະຫວັດດີການ', 'Payroll and benefits'] }, { k: 'util', n: ['ไฟฟ้า น้ำ แก๊ส อินเทอร์เน็ต', 'ໄຟຟ້າ ນ້ຳ ແກັສ ອິນເຕີເນັດ', 'Power, water, gas, internet'] },
      { k: 'sup', n: ['ของใช้แขกและทำความสะอาด', 'ເຄື່ອງໃຊ້ແຂກ ແລະ ທຳຄວາມສະອາດ', 'Guest and cleaning supplies'] }, { k: 'fix', n: ['ซ่อมบำรุง', 'ບຳລຸງຮັກສາ', 'Repairs and upkeep'] },
      { k: 'sell', n: ['ค่านายหน้าและการตลาด', 'ຄ່ານາຍໜ້າ ແລະ ການຕະຫຼາດ', 'Commission and marketing'] }, { k: 'go', n: ['เดินทางและขนส่ง', 'ເດີນທາງ ແລະ ຂົນສົ່ງ', 'Travel and transport'] },
      { k: 'off', n: ['สำนักงานและธนาคาร', 'ຫ້ອງການ ແລະ ທະນາຄານ', 'Office and bank fees'] }, { k: 'tax', n: ['ภาษีและค่าธรรมเนียมรัฐ', 'ພາສີ ແລະ ຄ່າທຳນຽມລັດ', 'Taxes and state fees'] },
      { k: 'rent', n: ['ค่าเช่าและประกันภัย', 'ຄ່າເຊົ່າ ແລະ ປະກັນໄພ', 'Rent and insurance'] }, { k: 'asset', n: ['ซื้อทรัพย์สิน', 'ຊື້ຊັບສິນ', 'Equipment bought'] },
      { k: 'ret', n: ['คืนเงินแขก', 'ຄືນເງິນແຂກ', 'Guest refunds'] }, { k: 'short', n: ['เงินขาด', 'ເງິນຂາດ', 'Cash shortages'] }, { k: 'oth', n: ['อื่นๆ', 'ອື່ນໆ', 'Other'] },
    ],
    cur: ['LAK', 'THB', 'USD'],
    lim: 1000000,                                     /* kip a single payment may reach without the owner's approval */
    fund: { davoni: 5000000, namkhan: 5000000 },      /* petty cash held when full */
    open: {},                                         /* money on hand on the first day: { davoni: { petty, LAK, THB, USD } } */
    vat: 10, vatIn: 1, day: { ss: 15, vat: 15, tax: 20, pay: 5, close: 10 },
    ck: {},                                           /* checklist changes: { d1: { off: ['a3'], add: [{ k: 'u1', n: '…' }] } } */
  };
  const PAY = ['card', 'qr', 'ota', 'ar'], KINDS = ['pay', 'buy', 'adv', 'ref', 'disc', 'asset', 'bud', 'oth'], LISTS = ['d1', 'd2', 'w', 'm', 'y'];
  const KEY = /^(?:set\/main|day\/(?:davoni|namkhan)_\d{4}-\d\d-\d\d|chk\/(?:davoni|namkhan)_(?:d1|d2|w|m|y)_\d{4}-\d\d-\d\d|(?:close|bud)\/(?:davoni|namkhan)_\d{4}-\d\d|(?:exp|mv|bill|ask)\/(?:davoni|namkhan)_[a-z0-9]{6,24})$/;
  const kind = k => k.slice(0, k.indexOf('/')), rest = k => k.slice(k.indexOf('/') + 1), place = k => rest(k).split('_')[0], tail = k => rest(k).slice(place(k).length + 1);
  /** Saved rules laid over the standard ones. */
  const conf = s => { s = s || {}; const C = Object.assign({}, DEF, s); ['fund', 'open', 'day', 'ck'].forEach(k => { C[k] = Object.assign({}, DEF[k], s[k]); }); return C; };
  const r2 = n => Math.round(n * 100) / 100, sum = o => Object.keys(o || {}).reduce((n, k) => n + (+o[k] || 0), 0);
  /** What an amount is worth in kip. */
  const kip = v => Math.round((+v.amt || 0) * (v.cur && v.cur !== 'LAK' ? +v.rate || 0 : 1));
  /** One day: income, the money that should have come in, the money that did, and the difference. */
  const dayOf = v => { const inc = sum(v.in), cash = Object.keys(v.cash || {}).reduce((n, c) => n + (+v.cash[c] || 0) * (c === 'LAK' ? 1 : +(v.rate || {})[c] || 0), 0), got = Math.round(cash + sum(v.pay)), need = Math.round(inc + (+v.adv || 0) - (+v.used || 0)); return { inc, cash: Math.round(cash), got, need, diff: got - need }; };
  /** Money on hand after these rows, starting from `b`. */
  const start = (C, p) => { const o = (C.open || {})[p] || {}, cash = {}; C.cur.forEach(c => { cash[c] = +o[c] || 0; }); return { petty: +o.petty || 0, cash }; };
  const step = (b, k, v) => {
    if (!v || v.st === 'void') return b; const g = kind(k), cash = (c, n) => { b.cash[c] = r2((b.cash[c] || 0) + n); };
    if (g === 'day') Object.keys(v.cash || {}).forEach(c => cash(c, +v.cash[c] || 0));
    if (g === 'exp') { if (v.how === 'petty') b.petty -= kip(v); if (v.how === 'cash') cash(v.cur || 'LAK', -v.amt); }
    if (g === 'mv') { if (v.k === 'dep') cash(v.cur || 'LAK', -v.amt); if (v.k === 'top') { b.petty += v.amt; if (v.from === 'cash') cash('LAK', -v.amt); } if (v.k === 'rec' && v.from === 'cash') cash(v.cur || 'LAK', v.amt); }
    return b;
  };
  /** rows = [[key, value]]. Counts this property's rows with a day from `a` up to and including `z`. */
  const balance = (rows, p, b, a, z) => { b = { petty: b.petty, cash: Object.assign({}, b.cash) }; rows.forEach(([k, v]) => { if (v && /^(day|exp|mv)[/]/.test(k) && place(k) === p && (!a || v.d >= a) && (!z || v.d <= z)) step(b, k, v); }); return b; };
  /** Totals of one month. Expenses count on the day they were paid. */
  const month = (C, rows, p, ym) => {
    const o = { inc: {}, exp: {}, pay: { cash: 0 }, incT: 0, expT: 0, adv: 0, used: 0, diff: 0, days: {}, n: 0, vatIn: 0, rec: 0 };
    rows.forEach(([k, v]) => {
      if (!v || v.st === 'void' || place(k) !== p || String(v.d || '').slice(0, 7) !== ym) return; const g = kind(k);
      if (g === 'day') { const x = dayOf(v); o.n++; o.incT += x.inc; o.adv += +v.adv || 0; o.used += +v.used || 0; o.diff += x.diff; o.days[v.d] = x; Object.keys(v.in || {}).forEach(i => { o.inc[i] = (o.inc[i] || 0) + (+v.in[i] || 0); }); o.pay.cash += x.cash; PAY.forEach(i => { o.pay[i] = (o.pay[i] || 0) + (+(v.pay || {})[i] || 0); }); }
      if (g === 'exp') { const x = kip(v); o.exp[v.cat] = (o.exp[v.cat] || 0) + x; o.expT += x; o.vatIn += Math.round((+v.vat || 0) * (v.cur && v.cur !== 'LAK' ? +v.rate || 0 : 1)); }
      if (g === 'mv' && v.k === 'rec') o.rec += kip(v);
    });
    o.net = o.incT - o.expT; o.vatOut = !C.vat ? 0 : Math.round(C.vatIn ? o.incT * C.vat / (100 + C.vat) : o.incT * C.vat / 100); return o;
  };

  /* ---------- cleaning what comes in ---------- */
  const tx = (s, n) => String(s == null ? '' : s).trim().slice(0, n || 200);
  const nm = v => { if (v === '' || v == null) return 0; const n = Number(v); return isFinite(n) && Math.abs(n) < 1e13 ? r2(n) : NaN; };
  const nums = (o, neg) => { const out = {}; for (const k of Object.keys(o || {})) { const n = nm(o[k]); if (!/^[A-Za-z0-9]{1,14}$/.test(k) || isNaN(n) || !neg && n < 0) return null; if (n) out[k] = n; } return out; };
  const again = (a, b) => Object.keys(a).every(f => ['ph', 'hist', 'by', 'at', 'paid', 'pd', 'sys', 'rv'].includes(f) || same(a[f] == null ? '' : a[f], b[f] == null ? '' : b[f]));
  const pics = l => (Array.isArray(l) ? l : []).filter(x => typeof x === 'string' && /^(drive:|data:image\/)/.test(x)).slice(0, 6);
  const same = (x, y) => JSON.stringify(x) === JSON.stringify(y);

  /** What a signed-in person may do here. Managers only read the checklists and sign that they checked them. */
  const rights = w => ({ fin: !!w.fin, own: !!w.fin && w.lv >= 4, see: !!w.fin || w.lv >= 2 });
  /**
   * One request from the page. w = { id, fin, lv, places }
   * box = { all() → [[key, value]], get(key), put([[key, value]]), now: { d, m, s } }
   */
  const api = (q, w, box) => {
    const stop = code => { throw Object.assign(new Error(code), { code }); }, R = rights(w), now = box.now, p = String(q.p); if (!R.see) stop('DENIED'); if (!w.places.includes(p)) stop('PLACE');
    let C = conf(box.get('set/main')); const mine = () => box.all().filter(x => place(x[0]) === p), money = () => balance(mine(), p, start(C, p));

    if (q.a === 'load') {
      const ym = /^\d{4}-(0[1-9]|1[0-2])$/.test(q.ym) ? q.ym : now.d.slice(0, 7), a = X.addM(ym, -1) + '-01', z = ym + '-31', all = mine(), old = X.add(now.d, -62), inn = d => d >= a && d <= z;
      const rows = all.filter(([k, v]) => {
        const g = kind(k); if (g === 'chk') return v.d >= old || inn(v.d) || tail(k)[0] === 'y' && v.d.slice(0, 4) >= String(+now.d.slice(0, 4) - 1); if (!R.fin) return false;
        return g === 'day' || g === 'exp' || g === 'mv' ? inn(v.d) : g === 'bill' ? v.st === 'open' || inn(v.d) || inn(v.pd || '') : g === 'ask' ? v.st === 'wait' || v.st === 'back' || v.st === 'ok' && (v.paid || 0) < kip(v) || inn(String(v.at).slice(0, 10)) : true;
      });
      if (!R.fin) return { rows, r: R, set: { ck: C.ck, day: C.day } };
      return { rows, r: R, set: box.get('set/main') || {}, open: { [a]: balance(all, p, start(C, p), '', X.add(a, -1)) }, bal: money() };
    }
    if (!R.see) stop('DENIED');
    if (q.a === 'year') { if (!R.fin) stop('DENIED'); const y = /^\d{4}$/.test(q.y) ? q.y : now.d.slice(0, 4), all = mine(), m = {}; for (let i = 1; i < 13; i++) { const k = y + '-' + X.two(i), o = month(C, all, p, k); m[k] = { inc: o.inc, exp: o.exp, incT: o.incT, expT: o.expT, net: o.net, n: o.n }; } return { y, m }; }
    if (q.a !== 'save') return stop('BAD');

    const bad = [], why = {}, now1 = {}, get = k => k in now1 ? now1[k] : box.get(k) || null, keep = (k, v) => { now1[k] = v; }, list = g => { const m = {}; box.all().forEach(x => { m[x[0]] = x[1]; }); Object.assign(m, now1); return Object.keys(m).filter(k => m[k] && kind(k) === g && place(k) === p).map(k => [k, m[k]]); };
    (Array.isArray(q.ops) ? q.ops : []).slice(0, 200).forEach(o => {
      const k = String(o && o[0]), op = o && o[1]; if (!KEY.test(k) || !isObj(op) || op.x) return bad.push(k); const cur = get(k); if (cur == null && !('v' in op)) return bad.push(k);
      /* The same new record sent again because the first answer was lost: it is already here. */ if (cur != null && R.fin && isObj(op.v) && k !== 'set/main' && again(op.v, cur)) return keep(k, cur);
      const raw = applyOp(cur, op), next = isObj(raw) ? may(k, cur, raw) : 'BAD'; if (!isObj(next)) { why[k] = next || 'DENIED'; return bad.push(k); }
      keep(k, next); if (k === 'set/main') C = conf(next);
      /* What was paid on a bill or an approval is always counted again from the payments themselves. */
      const g = kind(k); [next.bill, (cur || {}).bill].forEach(id => { if ((g === 'exp' || g === 'mv') && id) recount('bill/' + p + '_' + id); }); [next.ask, (cur || {}).ask].forEach(id => { if (g === 'exp' && id) recount('ask/' + p + '_' + id); });
    });
    const put = Object.keys(now1).map(k => [k, now1[k]]); if (put.length) box.put(put);
    return { rows: put.filter(x => x[0] !== 'set/main'), bad, why, set: 'set/main' in now1 ? now1['set/main'] : undefined, bal: R.fin ? money() : undefined };

    function recount(k) {
      const v = get(k); if (!v) return; const id = tail(k), g = kind(k), pays = list('exp').concat(g === 'bill' ? list('mv') : []).map(x => x[1]).filter(x => x.st !== 'void' && x[g] === id);
      const paid = g === 'ask' ? pays.reduce((n, x) => n + kip(x), 0) : r2(pays.reduce((n, x) => n + x.amt, 0)), o = Object.assign({}, v, { paid }); if (g === 'bill') { o.pd = pays.map(x => x.d).sort().pop() || ''; if (v.st !== 'void') o.st = paid >= v.amt ? 'paid' : 'open'; } keep(k, o);
    }
    /** The record as it will be stored, or the reason it is refused. */
    function may(k, cur, next) {
      const g = kind(k), shut = d => (get('close/' + p + '_' + String(d).slice(0, 7)) || {}).st === 'ok', dated = d => isDay(d) && d <= now.d && d >= '2020-01-01';
      /** Keeps who made it and who changed what. */
      const sign = (o, a, note) => { const was = {}; if (cur) Object.keys(o).forEach(f => { if (!['ph', 'hist', 'by', 'at', 'st', 'paid', 'pd'].includes(f) && !same(o[f], cur[f]) && cur[f] !== undefined) was[f] = cur[f]; }); const e = { a: a || (cur ? 'edit' : 'make'), by: w.id, at: now.s }; if (note) e.n = tx(note, 300); if (Object.keys(was).length) e.was = was; return Object.assign(o, { by: cur ? cur.by : w.id, at: cur ? cur.at : now.s, hist: ((cur || {}).hist || []).concat(e).slice(-20) }); };
      const cash = o => { const cu = o.cur || 'LAK', rate = cu === 'LAK' ? 1 : nm(o.rate), amt = nm(o.amt); return C.cur.includes(cu) && amt > 0 && rate > 0 ? { amt, cur: cu, rate } : null; };
      if (g === 'set') { if (!R.fin) return 'DENIED'; if (!R.own && !same(nm(next.lim === undefined ? DEF.lim : next.lim), C.lim)) return 'OWNER'; if (!R.own && PL.some(x => C.open[x] && !same(C.open[x], (next.open || {})[x]))) return 'OWNER'; return Object.assign({}, next, { by: w.id, at: now.s }); }
      if (place(k) !== p) return 'PLACE';

      if (g === 'chk') {
        const d = tail(k).slice(-10), list2 = tail(k).slice(0, -11), base = cur || { d, t: {} }; if (!isDay(d) || d > now.d) return 'DAY';
        if (!R.fin) { if (cur && (!same(next.t, cur.t) || !same(next.n, cur.n)) || !cur && Object.keys(next.t || {}).length || !isObj(next.rv)) return 'DENIED'; return Object.assign({}, base, { rv: { by: w.id, at: now.s, n: tx(next.rv.n, 300) } }); }
        const days = X.gap(d, now.d); if (!R.own && days > (list2 === 'y' ? 400 : list2 === 'm' ? 75 : 45)) return 'OLD'; const t = {}, T0 = base.t || {};
        for (const i of Object.keys(next.t || {})) { const x = next.t[i], y = T0[i]; if (!/^[a-z]\w{0,11}$/.test(i) || !isObj(x) || !['y', 'n', 'x'].includes(x.v)) return 'BAD'; const note = tx(x.n, 300); t[i] = y && y.v === x.v && (y.n || '') === note ? y : Object.assign({ v: x.v, by: w.id, at: now.s }, note ? { n: note } : {}); }
        const o = { d, t, n: tx(next.n, 600), by: w.id, at: now.s }; if (cur && same(t, cur.t) && o.n === (cur.n || '')) { o.by = cur.by; o.at = cur.at; } if (base.rv) o.rv = base.rv; if (R.own && isObj(next.rv) && !same(next.rv, base.rv)) o.rv = { by: w.id, at: now.s, n: tx(next.rv.n, 300) }; return o;
      }
      if (!R.fin) return 'DENIED';

      if (g === 'day') {
        const d = tail(k), i = nums(next.in, 1), c = nums(next.cash), r = nums(next.rate), pay = nums(next.pay), adv = nm(next.adv), used = nm(next.used); if (!dated(d)) return 'DAY'; if (shut(d)) return 'SHUT'; if (cur && cur.st === 'ok' && !R.own) return 'DONE';
        if (!i || !c || !r || !pay || !(adv >= 0) || !(used >= 0) || Object.keys(c).some(x => !C.cur.includes(x) || x !== 'LAK' && !r[x]) || Object.keys(pay).some(x => !PAY.includes(x))) return 'BAD';
        const st = next.st === 'ok' && R.own ? 'ok' : 'sent'; return sign({ d, in: i, cash: c, rate: r, pay, adv, used, n: tx(next.n, 600), ph: pics(next.ph), st }, st === 'ok' && (cur || {}).st !== 'ok' ? 'ok' : cur && cur.st === 'ok' && st === 'sent' ? 'open' : '');
      }
      if (g === 'exp') {
        if (!cur && next.st === 'void' || cur && cur.st === 'void') return 'DONE'; if (!dated(next.d)) return 'DAY'; if (shut(next.d) || cur && shut(cur.d)) return 'SHUT';
        if (next.st === 'void') return sign(Object.assign({}, cur, { st: 'void' }), 'void', next.n2);
        const c = cash(next), vat = nm(next.vat); if (!c || !(vat >= 0) || vat > c.amt || !['petty', 'cash', 'bank'].includes(next.how) || next.how === 'petty' && c.cur !== 'LAK' || !C.exp.some(x => x.k === next.cat) || !tx(next.tx)) return 'BAD';
        const o = Object.assign({ d: next.d, cat: next.cat, tx: tx(next.tx, 300), how: next.how, to: tx(next.to, 120), no: tx(next.no, 60), vat, ph: pics(next.ph), ask: tx(next.ask, 24), bill: tx(next.bill, 24), st: 'ok' }, c), worth = kip(o), A = o.ask ? get('ask/' + p + '_' + o.ask) : null, B = o.bill ? get('bill/' + p + '_' + o.bill) : null, others = (g2, id) => list('exp').filter(x => x[0] !== k && x[1].st !== 'void' && x[1][g2] === id);
        if (o.ask) { if (!A || A.st !== 'ok') return 'ASK'; if (!R.own && others('ask', o.ask).reduce((n, x) => n + kip(x[1]), 0) + worth > kip(A)) return 'OVER'; } /* A large bill cannot be paid in small parts to stay under the limit. */ else if (Math.max(worth, B ? kip(B) : 0) > C.lim && !R.own) { if (!cur || cur.ask || kip(cur) !== worth) return 'LIMIT'; }
        if (o.bill && (!B || B.t !== 'ap' || B.st === 'void' || B.cur !== o.cur || r2(others('bill', o.bill).reduce((n, x) => n + x[1].amt, 0) + o.amt) > B.amt)) return 'BILL';
        return sign(o);
      }
      if (g === 'mv') {
        if (!cur && next.st === 'void' || cur && cur.st === 'void') return 'DONE'; if (!dated(next.d)) return 'DAY'; if (shut(next.d) || cur && shut(cur.d)) return 'SHUT';
        if (next.st === 'void') return sign(Object.assign({}, cur, { st: 'void' }), 'void', next.n2); if (cur) return 'DONE';
        const cnt = next.k === 'cnt', c = cnt ? { amt: nm(next.amt), cur: 'LAK', rate: 1 } : cash(next); if (!c || !(c.amt >= 0) || !['dep', 'top', 'cnt', 'rec'].includes(next.k) || next.k === 'top' && c.cur !== 'LAK') return 'BAD';
        const o = Object.assign({ k: next.k, d: next.d, from: next.from === 'cash' ? 'cash' : 'bank', n: tx(next.n, 300), ph: pics(next.ph), st: 'ok' }, c);
        if (cnt) o.sys = balance(box.all().filter(x => !(x[0] in now1)).concat(Object.keys(now1).map(x => [x, now1[x]])), p, start(C, p), '', o.d).petty;
        if (o.k === 'rec') { o.bill = tx(next.bill, 24); const B = get('bill/' + p + '_' + o.bill); if (!B || B.t !== 'ar' || B.st === 'void' || B.cur !== o.cur || r2((B.paid || 0) + o.amt) > B.amt) return 'BILL'; }
        return sign(o);
      }
      if (g === 'bill') {
        if (cur && cur.st === 'void') return 'DONE'; if (next.st === 'void') return cur && !cur.paid ? sign(Object.assign({}, cur, { st: 'void' }), 'void', next.n2) : 'PAID';
        const c = cash(next), vat = nm(next.vat); if (!isDay(next.d) || !isDay(next.due) || next.due < next.d) return 'DAY'; if (!c || !(vat >= 0) || vat > c.amt || !tx(next.who) || !['ap', 'ar'].includes(next.t) || cur && cur.t !== next.t || next.t === 'ap' && !C.exp.some(x => x.k === next.cat)) return 'BAD'; if (cur && cur.paid && (c.amt < cur.paid || c.cur !== cur.cur)) return 'PAID';
        const o = Object.assign({ t: next.t, who: tx(next.who, 120), no: tx(next.no, 60), d: next.d, due: next.due, cat: next.t === 'ap' ? next.cat : '', vat, tx: tx(next.tx, 300), ph: pics(next.ph), paid: (cur || {}).paid || 0, pd: (cur || {}).pd || '' }, c); o.st = o.paid >= o.amt ? 'paid' : 'open';
        /* The same bill from the same supplier twice would be paid twice. */
        const id = s => s.toLowerCase().replace(/\s+/g, ''); if (o.t === 'ap' && o.no && list('bill').some(([k2, v]) => k2 !== k && v.st !== 'void' && v.t === 'ap' && id(v.no || '') === id(o.no) && id(v.who) === id(o.who))) return 'DUP'; return sign(o);
      }
      if (g === 'ask') {
        const to = next.st, was = cur ? cur.st : ''; if (!['wait', 'ok', 'no', 'back', 'off'].includes(to)) return 'BAD'; if (!cur && to !== 'wait' && !(to === 'ok' && R.own)) return 'OWNER';
        const open = !cur || was === 'wait' || was === 'back'; if (cur && to !== was && !(was === 'wait' && ['ok', 'no', 'back'].includes(to) && R.own || was === 'back' && to === 'wait' || open && to === 'off' || was === 'ok' && to === 'off' && !cur.paid)) return ['ok', 'no', 'back'].includes(to) && !R.own ? 'OWNER' : 'DONE';
        if (!open || to === 'off') return cur && to !== was ? sign(Object.assign({}, cur, { st: to }), to, next.n2) : 'DONE';
        const c = next.k === 'disc' || next.k === 'oth' ? cash(next) || { amt: 0, cur: 'LAK', rate: 1 } : cash(next); if (!c || !KINDS.includes(next.k) || !tx(next.tt) || next.need && !isDay(next.need)) return 'BAD';
        const o = Object.assign({ k: next.k, tt: tx(next.tt, 160), dep: tx(next.dep, 20), who: tx(next.who, 120), sup: tx(next.sup, 160), need: next.need || '', why: tx(next.why, 1000), q: tx(next.q, 1000), ph: pics(next.ph), paid: (cur || {}).paid || 0, st: to }, c);
        /* An owner decides on what was sent. The figures cannot change in the same step. */
        if (cur && ['ok', 'no', 'back'].includes(to) && to !== was && ['amt', 'cur', 'rate', 'tt', 'sup', 'k'].some(f => !same(o[f], cur[f]))) return 'BAD'; return sign(o, cur && to !== was ? to : cur ? 'edit' : to === 'ok' ? 'ok' : 'wait', next.n2);
      }
      if (g === 'bud') { const inc = nums(next.inc), exp = nums(next.exp); return inc && exp ? sign({ inc, exp }) : 'BAD'; }
      if (g === 'close') { if (!['ok', 'open'].includes(next.st)) return 'BAD'; if (next.st === 'open' && !R.own) return 'OWNER'; if (tail(k) >= now.d.slice(0, 7)) return 'DAY'; return sign({ st: next.st }, next.st); }
      return 'BAD';
    }
  };
  return { DEF, PAY, KINDS, LISTS, PL, KEY, isFin, conf, kip, sum, dayOf, start, step, balance, month, rights, api, kind, place, tail };
})();
