/* HR rules: shifts, clocking in and out, leave, overtime, pay, and who may see or change what.
   The same file runs in the page and in Google Apps Script, so both sides always agree.
   Nothing here touches the screen, the clock or the Sheet; those are handed in.

   Records, all kept in one private place away from the shared daily data:
     set/main              the rules of the house (only what differs from DEF)
     emp/<staff>           one employee file; `pay` and `code` are the private part
     att/<yyyy-mm>_<staff> one month of clock times: { "05": { w: [{ i, o, iv, ov, ip, op, il, ol, x }], n, e } }
                           i/o time in and out, iv/ov how (k house device, p own phone, m typed by a manager),
                           ip/op picture, il/ol metres away, x = came in after midnight, n note, e earlier values
     leave/<id>            { s, k, from, to, half, days, why, tel, cover, ph, st, was, by, at, hist }
     ot/<id>               { s, d, a, b, why, st, by, at, hist }
     slip/<yyyy-mm>_<staff> { adj: [{ n, v }], c } c = the figures as they were when the month was closed
     pay/<yyyy-mm>_<place>  { st: 'ok' } when the month is closed
   st of a request: 'wait' → 'chk' (a manager approved it, HR has not) → 'ok', or 'no', or 'off' (taken back).
   Only 'ok' counts, and nothing gets there except through 'chk'. */
const HRC = (() => {
  /* ---------- dates and times as plain text ---------- */
  const two = n => String(n).padStart(2, '0');
  const isDay = s => /^\d{4}-\d\d-\d\d$/.test(s || '') && add(s, 0) === s;
  const min = s => { const m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(s || ''); return m ? +m[1] * 60 + +m[2] : null; };
  const hhmm = m => { m = (Math.round(m) % 1440 + 1440) % 1440; return two(Math.floor(m / 60)) + ':' + two(m % 60); };
  const utc = d => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
  const add = (d, n) => { const x = new Date(utc(d) + n * 864e5); return isNaN(x) ? '' : x.toISOString().slice(0, 10); };
  const gap = (a, b) => Math.round((utc(b) - utc(a)) / 864e5);
  const range = (a, b) => { const out = []; for (let d = a; d <= b && out.length < 400; d = add(d, 1)) out.push(d); return out; };
  const addM = (ym, n) => { const k = +ym.slice(0, 4) * 12 + +ym.slice(5, 7) - 1 + n; return Math.floor(k / 12) + '-' + two(k % 12 + 1); };

  /* ---------- rules of the house ---------- */
  const SH = { M: ['07:00', '15:00', 0], A: ['15:00', '23:00', 0], N: ['23:00', '07:00', 0] };
  const DEF = {
    from: '',                                     /* first day that is checked; earlier days are never called absent */
    sh: { davoni: { all: SH }, namkhan: { all: SH } },   /* place → department or "all" → shift → start, end, unpaid break */
    grace: 10, own: 'no', geo: {}, pho: 0, kv: {},
    otStep: 30, otDay: 3, otMonth: 45, otClock: 1, holShift: 1,
    rate: { w1: 150, w2: 200, h1: 250, h2: 300, h3: 350 }, night: 15,
    cut: 0, days: 26, hours: 8, week: 48, lateCut: 0,
    ss: { me: 5.5, er: 6, cap: 4500000 }, taxSS: 1,
    tax: [[2500000, 0], [5000000, 5], [15000000, 10], [25000000, 15], [65000000, 20], [0, 25]],
    hol: [
      { d: '01-01', n: ['วันปีใหม่สากล', 'ວັນປີໃໝ່ສາກົນ', 'New Year’s Day'] }, { d: '03-08', n: ['วันสตรีสากล', 'ວັນແມ່ຍິງສາກົນ', 'International Women’s Day'] },
      { d: '04-14', n: ['ปีใหม่ลาว', 'ບຸນປີໃໝ່ລາວ', 'Lao New Year'] }, { d: '04-15', n: ['ปีใหม่ลาว', 'ບຸນປີໃໝ່ລາວ', 'Lao New Year'] }, { d: '04-16', n: ['ปีใหม่ลาว', 'ບຸນປີໃໝ່ລາວ', 'Lao New Year'] },
      { d: '05-01', n: ['วันกรรมกรสากล', 'ວັນກຳມະກອນສາກົນ', 'Labour Day'] }, { d: '12-02', n: ['วันชาติลาว', 'ວັນຊາດລາວ', 'Lao National Day'] },
    ],
    /* days: a year, 0 = no limit · pay: percent of wage · sm: months of service before it starts · cal: counts every calendar day */
    lt: [
      { k: 'annual', n: ['ลาพักประจำปี', 'ພັກປະຈຳປີ', 'Annual leave'], days: 15, pay: 100, sm: 12, cert: 0, cal: 0, on: 1, tx: '' },
      { k: 'sick', n: ['ลาป่วย', 'ລາປ່ວຍ', 'Sick leave'], days: 30, pay: 100, sm: 0, cert: 1, cal: 0, on: 1, tx: '' },
      { k: 'personal', n: ['ลากิจ', 'ລາກິດ', 'Personal leave'], days: 3, pay: 100, sm: 0, cert: 0, cal: 0, on: 1, tx: '' },
      { k: 'maternity', n: ['ลาคลอด', 'ລາເກີດລູກ', 'Maternity leave'], days: 105, pay: 100, sm: 0, cert: 1, cal: 1, on: 1, tx: '' },
      { k: 'unpaid', n: ['ลาไม่รับค่าจ้าง', 'ລາບໍ່ຮັບຄ່າແຮງ', 'Unpaid leave'], days: 0, pay: 0, sm: 0, cert: 0, cal: 0, on: 1, tx: '' },
    ],
  };
  /** Saved rules laid over the standard ones. */
  const conf = s => { s = s || {}; const C = Object.assign({}, DEF, s); ['rate', 'ss', 'geo', 'kv'].forEach(k => { C[k] = Object.assign({}, DEF[k], s[k]); }); C.sh = {}; Object.keys(DEF.sh).forEach(p => { C.sh[p] = Object.assign({}, DEF.sh[p], (s.sh || {})[p]); C.sh[p].all = Object.assign({}, SH, C.sh[p].all); }); return C; };
  /** Start, end and break of a shift in minutes. A night shift ends after 1440. */
  const shift = (C, p, dep, code) => { const S = C.sh[p] || C.sh.davoni, x = (S[dep] || {})[code] || S.all[code]; if (!x) return null; const a = min(x[0]), b = min(x[1]); return { a, b: b <= a ? b + 1440 : b, br: +x[2] || 0 }; };
  const holiday = (C, d) => C.hol.find(h => h.d === d || h.d === d.slice(5)) || null;
  const leaveType = (C, k) => C.lt.find(x => x.k === k) || { k, n: [k, k, k], days: 0, pay: 100, sm: 0, cal: 0 };
  /** First and last day of a pay month. With cut 25, December runs from 26 November to 25 December. */
  const period = (C, ym) => C.cut ? { a: add(addM(ym, -1) + '-' + two(C.cut), 1), b: ym + '-' + two(C.cut) } : { a: ym + '-01', b: add(addM(ym, 1) + '-01', -1) };
  const monthOf = (C, d) => C.cut && +d.slice(8) > C.cut ? addM(d.slice(0, 7), 1) : d.slice(0, 7);

  /* ---------- stretches of time: [[from, to], …] in minutes ---------- */
  const len = l => l.reduce((n, x) => n + x[1] - x[0], 0);
  const join = l => l.filter(x => x[1] > x[0]).sort((a, b) => a[0] - b[0]).reduce((o, x) => { const q = o[o.length - 1]; if (q && x[0] <= q[1]) q[1] = Math.max(q[1], x[1]); else o.push([x[0], x[1]]); return o; }, []);
  const both = (l, m) => join(l.flatMap(x => m.map(y => [Math.max(x[0], y[0]), Math.min(x[1], y[1])])));
  const less = (l, m) => m.reduce((o, y) => o.flatMap(x => [[x[0], Math.min(x[1], y[0])], [Math.max(x[0], y[1]), x[1]]]).filter(x => x[1] > x[0]), l);
  /** Keeps only the first n minutes. */
  const first = (l, n) => l.reduce((o, x) => { const k = Math.min(n, x[1] - x[0]); n -= k; if (k > 0) o.push([x[0], x[0] + k]); return o; }, []);
  const NIGHT = [[-120, 360], [1320, 1800], [2760, 3240]], EVE = [[960, 1320], [2400, 2760]];
  /** Minutes at each overtime rate. Ordinary day: w1, w2 (22:00 to 06:00). Rest day or holiday: h1, h2 (16:00 to 22:00), h3 (22:00 to 06:00). */
  const bands = (l, rest) => { const n = len(both(l, NIGHT)), e = len(both(l, EVE)), all = len(l); return rest ? { h1: all - n - e, h2: e, h3: n } : { w1: all - n, w2: n }; };

  /* ---------- one person, one day ---------- */
  /** Clock times as minutes from the day's midnight. */
  const pairs = rec => ((rec && rec.w) || []).map(w => { let i = min(w.i), o = min(w.o); if (i != null && w.x) i += 1440; if (i != null && o != null) while (o <= i) o += 1440; return [i, o]; });
  const isWork = c => c === 'M' || c === 'A' || c === 'N';
  /**
   * x = { d, p, dep, code, rec, leave, now: { d, m } }. Returns what happened that day.
   * st: plan (not yet), none (no shift planned), off, leave, hol, abs, notin (late and not here yet), in, ok, late, early, noin, noout, rest (worked on a day off), free (worked with no shift planned)
   */
  const day = (C, x) => {
    const s = isWork(x.code) ? shift(C, x.p, x.dep, x.code) : null, hol = holiday(C, x.d), P = pairs(x.rec), now = gap(x.d, x.now.d) * 1440 + x.now.m, lv = x.leave || null, half = !!(lv && lv.half);
    const done = join(P.filter(q => q[0] != null && q[1] != null)), open = P.find(q => q[0] != null && q[1] == null), noin = P.find(q => q[0] == null), last = P.length ? P[P.length - 1] : null;
    const r = { d: x.d, code: x.code || '', hol, s, rest: !!hol || x.code === 'O', half, leave: lv, in: P.length ? P[0][0] : null, out: last ? last[1] : null, iv: done, late: 0, early: 0, reg: 0, night: 0, hw: null, more: null, st: 'none' };
    /* Someone still at work counts up to now, but only for the moment. */
    const live = open && !noin && now >= open[0] && now - open[0] < 1080 && !(s && now > s.b + 240);
    if (lv && !half && !P.length) { const cal = leaveType(C, lv.k).cal; r.st = cal ? 'leave' : x.code === 'O' ? 'off' : hol ? 'hol' : 'leave'; return r; }
    if (!P.length) {
      if (x.code === 'O') r.st = 'off'; else if (x.code === 'L') r.st = 'leave';
      else if (s) r.st = now < s.a + C.grace || x.d < C.from ? 'plan' : now < s.b ? 'notin' : 'abs';
      if (s && hol && r.st === 'abs') r.st = 'hol';
      return r;
    }
    const at = s ? [[s.a, s.b]] : null, inside = s ? both(done, at) : x.code === 'O' ? [] : first(done, C.hours * 60);
    r.reg = Math.max(0, len(inside) - (s && len(inside) > 240 ? s.br : 0)); r.night = Math.min(r.reg, len(both(inside, NIGHT)));
    if (s && !half) { if (r.in != null && r.in - s.a > C.grace) r.late = r.in - s.a; if (r.out != null && !open && s.b - r.out > C.grace) r.early = s.b - r.out; }
    r.st = live ? 'in' : noin ? 'noin' : open ? 'noout' : x.code === 'O' ? 'rest' : !s ? 'free' : r.late ? 'late' : r.early ? 'early' : 'ok';
    if (s && hol && C.holShift) { r.hw = bands(inside, true); r.hw.h1 = Math.max(0, r.hw.h1 - (len(inside) - r.reg)); r.night = 0; }
    /* Time past the shift, or all of it on a day off: offered as overtime, never paid until someone approves it. */
    const over = less(done, s ? [[-1440, s.b]] : x.code === 'O' ? [] : [[-1440, inside.length ? inside[inside.length - 1][1] : -1440]]), n = Math.floor(len(over) / C.otStep) * C.otStep;
    if (n > 0) { const k = first(over, n); r.more = [k[0][0], k[k.length - 1][1]]; }
    return r;
  };
  /** Minutes of overtime to pay for a day, by rate. `recs` are the overtime records of that person and day. */
  const overtime = (C, r, recs) => {
    const ok = recs.filter(o => o.st === 'ok'), at = r.s ? [[r.s.a, r.s.b]] : [];
    const win = join(ok.map(o => { const a = min(o.a); let b = min(o.b); if (b <= a) b += 1440; const fit = k => len(both(less([[a + k, b + k]], at), r.iv)), p = fit(0), q = fit(1440); return q > p || q === p && r.s && r.s.b > 1440 && a < 720 ? [a + 1440, b + 1440] : [a, b]; }));
    const free = less(win, at), did = C.otClock ? both(free, r.iv) : free, n = Math.floor(len(did) / C.otStep) * C.otStep, l = first(did, n);
    return { asked: len(free), min: n, by: bands(l, r.rest), days: 0 };
  };

  /* ---------- a month ---------- */
  /**
   * Everything about one person between two days.
   * x = { s: staff, e: employee file, p, a, b, sched, att(ym), leaves, ots, now }
   */
  const sheet = (C, x) => {
    const e = x.e || {}, a = e.start && e.start > x.a ? e.start : x.a, b = e.end && e.end < x.b ? e.end : x.b, mine = x.leaves.filter(l => l.s === x.s.id && l.st === 'ok'), ots = x.ots.filter(o => o.s === x.s.id);
    const o = { s: x.s, a: x.a, b: x.b, full: gap(x.a, x.b) + 1, emp: Math.max(0, gap(a, b) + 1), days: [], n: { work: 0, late: 0, lateMin: 0, earlyMin: 0, abs: 0, off: 0, paid: 0, cutLeave: 0 }, lv: {}, reg: 0, night: 0, ot: 0, by: {}, fix: 0, wait: ots.filter(q => (q.st === 'wait' || q.st === 'chk') && q.d >= x.a && q.d <= x.b).length };
    range(a, b).forEach(d => {
      const r = day(C, { d, p: x.p, dep: x.s.d, code: (x.sched[d] || {})[x.s.id], rec: (x.att(d.slice(0, 7)) || {})[d.slice(8)], leave: mine.find(l => l.from <= d && l.to >= d), now: x.now });
      const t = r.ot = overtime(C, r, ots.filter(q => q.d === d)); r.ots = ots.filter(q => q.d === d && q.st !== 'off'); r.rec = (x.att(d.slice(0, 7)) || {})[d.slice(8)] || null;
      if (r.ots.some(q => q.st === 'ok' || q.st === 'wait' || q.st === 'chk')) r.more = null;
      o.days.push(r); o.reg += r.reg; o.night += r.night; o.ot += t.min;
      [t.by, r.hw].forEach(y => y && Object.keys(y).forEach(k => { o.by[k] = (o.by[k] || 0) + y[k]; }));
      if (r.in != null || r.out != null) { if (r.st !== 'rest') o.n.work += r.half ? .5 : 1; }
      if (r.late) { o.n.late++; o.n.lateMin += r.late; } o.n.earlyMin += r.early;
      if (r.st === 'abs') o.n.abs += r.half ? .5 : 1; if (r.st === 'off') o.n.off++;
      if (r.st === 'leave' || r.half) { const w = r.half ? .5 : 1, k = r.leave ? r.leave.k : ''; o.lv[k] = (o.lv[k] || 0) + w; const pc = (r.leave ? leaveType(C, k).pay : 100) / 100; o.n.paid += w * pc; o.n.cutLeave += w * (1 - pc); }
      r.bad = r.st === 'noin' || r.st === 'noout' || r.st === 'free' || r.st === 'leave' && !r.leave || !!(r.leave && !r.half && r.in != null); if (r.bad) o.fix++;
    });
    return o;
  };
  const taxOf = (C, v) => { let low = 0, sum = 0; C.tax.forEach(([to, pc]) => { const hi = to || Infinity; if (v > low) sum += (Math.min(v, hi) - low) * pc / 100; low = hi; }); return Math.round(sum); };
  /** Pay for one month, from sheet(). Every line is a whole number of kip. */
  const wage = (C, e, m, adj) => {
    const P = Object.assign({ type: 'month', base: 0, al: [], ss: 1, tax: 1 }, (e || {}).pay), base = +P.base || 0, R = Math.round, share = m.full ? m.emp / m.full : 0;
    const hour = P.type === 'hour' ? base : P.type === 'day' ? base / C.hours : base / C.days / C.hours, dayW = P.type === 'hour' ? base * C.hours : P.type === 'day' ? base : base / C.days;
    const main = R(P.type === 'month' ? base * share : P.type === 'day' ? base * (m.n.work + m.n.paid) : base * m.reg / 60 + dayW * m.n.paid);
    const cutAbs = P.type === 'month' ? R(Math.min(main, dayW * m.n.abs)) : 0, cutLeave = P.type === 'month' ? R(Math.min(main - cutAbs, dayW * m.n.cutLeave)) : 0;
    const cutLate = C.lateCut && P.type !== 'hour' ? R(Math.min(main - cutAbs - cutLeave, hour * (m.n.lateMin + m.n.earlyMin) / 60)) : 0;
    const ot = Object.keys(C.rate).map(k => ({ k, min: m.by[k] || 0, pc: +C.rate[k], v: R((m.by[k] || 0) / 60 * hour * C.rate[k] / 100) })).filter(x => x.min);
    const night = R(m.night / 60 * hour * C.night / 100), al = (P.al || []).filter(x => +x.v).map(x => ({ n: x.n, v: R(+x.v * (P.type === 'month' ? share : 1)) }));
    const sum = l => l.reduce((n, x) => n + x.v, 0), plus = (adj || []).filter(x => x.v > 0), minus = (adj || []).filter(x => x.v < 0), otV = sum(ot), alV = sum(al);
    const gross = main - cutAbs - cutLeave - cutLate + otV + night + alV + sum(plus), ins = Math.min(C.ss.cap || Infinity, Math.max(0, main - cutAbs - cutLeave - cutLate + alV));
    const ss = P.ss ? R(ins * C.ss.me / 100) : 0, er = P.ss ? R(ins * C.ss.er / 100) : 0, taxable = Math.max(0, gross - (C.taxSS ? ss : 0)), tax = P.tax ? taxOf(C, taxable) : 0;
    return { type: P.type, base, hour: R(hour), main, share, cutAbs, cutLeave, cutLate, ot, otV, night, nightMin: m.night, al, alV, plus, minus, gross, ss, er, taxable, tax, net: gross - ss - tax + sum(minus), n: m.n, lv: m.lv, reg: m.reg, otMin: m.ot, a: m.a, b: m.b };
  };

  /* ---------- leave ---------- */
  /** How many days a request uses. Days off and public holidays are free, except for leave counted by the calendar. */
  const leaveDays = (C, l, sched) => l.half ? .5 : range(l.from, l.to).filter(d => leaveType(C, l.k).cal || (sched[d] || {})[l.s] !== 'O' && !holiday(C, d)).length;
  const served = (from, on) => (+on.slice(0, 4) - +from.slice(0, 4)) * 12 + +on.slice(5, 7) - +from.slice(5, 7) - (on.slice(8) < from.slice(8) ? 1 : 0);
  /** What someone may take in the year of `on`, has taken, and has asked for. max is null when there is no limit, early: 1 when they have not worked here long enough. */
  const balance = (C, e, sid, leaves, k, on) => {
    const T = leaveType(C, k), own = ((e || {}).lv || {})[k], set = own != null && own !== '', early = !set && T.sm && e && e.start && served(e.start, on) < T.sm ? 1 : 0;
    const max = set ? +own : early ? 0 : T.days || null, sum = st => leaves.filter(l => l.s === sid && l.k === k && l.st === st && l.from.slice(0, 4) === on.slice(0, 4)).reduce((n, l) => n + (+l.days || 0), 0);
    return { max, early, used: sum('ok'), wait: sum('wait') + sum('chk'), left: max == null ? null : max - sum('ok') };
  };

  /* ---------- checking a week's schedule before it is approved ---------- */
  /** Returns [{ k, s, d, n }]: blank day, empty department, no day off, seven days in a row, over the weekly hours, short rest, leave clash, leave still waiting. */
  const roster = (C, p, staff, ds, sched, leaves) => {
    const out = [], code = (d, s) => (sched[d] || {})[s.id], on = (d, s) => isWork(code(d, s)), deps = [...new Set(staff.map(s => s.d))];
    ds.forEach(d => { if (!staff.some(s => on(d, s))) out.push({ k: 'blank', d }); else deps.forEach(q => { const t = staff.filter(s => s.d === q); if (t.length > 1 && !t.some(s => on(d, s))) out.push({ k: 'empty', d, dep: q }); }); });
    staff.forEach(s => {
      const w = ds.filter(d => on(d, s)), h = w.reduce((n, d) => { const x = shift(C, p, s.d, code(d, s)); return n + x.b - x.a - x.br; }, 0) / 60; let run = 0, seven = '';
      range(add(ds[0], -6), ds[ds.length - 1]).forEach(d => { run = on(d, s) ? run + 1 : 0; if (run >= 7 && d >= ds[0] && !seven) seven = d; });
      if (w.length === 7) out.push({ k: 'nooff', s: s.id }); else if (seven) out.push({ k: 'seven', s: s.id, d: seven }); else if (h > C.week) out.push({ k: 'hours', s: s.id, n: Math.round(h * 10) / 10 });
      ds.forEach(d => { const q = add(d, -1); if (on(d, s) && on(q, s) && shift(C, p, s.d, code(d, s)).a + 1440 - shift(C, p, s.d, code(q, s)).b < 480) out.push({ k: 'tight', s: s.id, d }); if (on(d, s)) { const l = leaves.find(x => x.s === s.id && !x.half && x.from <= d && x.to >= d && (x.st === 'ok' || x.st === 'wait' || x.st === 'chk')); if (l) out.push({ k: l.st === 'ok' ? 'onleave' : 'askleave', s: s.id, d }); } });
    });
    return out;
  };

  /* ---------- clocking ---------- */
  const metres = (a, b) => { const r = Math.PI / 180, x = (b.lo - a.lo) * r * Math.cos((a.la + b.la) / 2 * r), y = (b.la - a.la) * r; return Math.round(Math.sqrt(x * x + y * y) * 6371000); };
  /** Is this person at work now? `att` gives a month's record. */
  const openAt = (att, now) => { for (const k of [0, -1]) { const d = add(now.d, k), w = (((att(d.slice(0, 7)) || {})[d.slice(8)] || {}).w || []).slice(-1)[0]; if (w && w.i && !w.o) { const i = min(w.i) + (w.x ? 1440 : 0), t = now.m - k * 1440; if (t >= i && t - i < 1080) return { d, i: w.i }; } } return null; };
  /** Adds one time to the record. Returns { d, rec } for the day it belongs to, or { same: 1, d } when it was pressed twice. */
  const punch = (att, now, way, code, more) => {
    const time = hhmm(now.m), get = d => JSON.parse(JSON.stringify((att(d.slice(0, 7)) || {})[d.slice(8)] || { w: [] })), y = add(now.d, -1), put = (w, c) => { w[c] = time; Object.keys(more).forEach(k => { if (more[k] != null && more[k] !== '') w[c + k] = more[k]; }); return w; };
    const T = get(now.d), Y = get(y), near = t => t != null && now.m - min(t) >= 0 && now.m - min(t) <= 3, lastT = T.w[T.w.length - 1], open = openAt(att, now), lateN = now.m < 720 && code(y) === 'N' && !Y.w.length && !T.w.length;
    if (way === 'i') {
      if (open && open.d === now.d) return near(open.i) ? { same: 1, d: now.d } : stop('HAVE');
      if (lateN && now.m < 420) { Y.w.push(Object.assign(put({}, 'i'), { x: 1 })); return { d: y, rec: Y }; }
      if (T.w.length >= 4) stop('MANY'); T.w.push(put({}, 'i')); return { d: now.d, rec: T };
    }
    if (open) { const R = open.d === y ? Y : T; put(R.w[R.w.length - 1], 'o'); return { d: open.d, rec: R }; }
    if (lastT && near(lastT.o)) return { same: 1, d: now.d };
    const lastY = Y.w[Y.w.length - 1]; if (lastY && lastY.o && !T.w.length && near(lastY.o)) return { same: 1, d: y };
    if (T.w.length >= 4) stop('MANY'); const R = lateN ? Y : T; R.w.push(put({}, 'o')); return { d: lateN ? y : now.d, rec: R };
  };

  /* ---------- who may do what ---------- */
  const stop = (code, more) => { throw Object.assign(new Error(code), { code, more }); };
  const KEY = /^(?:set\/main|emp\/[a-z0-9_]{1,30}|(?:att|slip)\/\d{4}-\d\d_[a-z0-9_]{1,30}|(?:leave|ot)\/[a-z0-9]{6,24}|pay\/\d{4}-\d\d_[a-z]{3,12})$/;
  const kind = k => k.slice(0, k.indexOf('/')), rest = k => k.slice(k.indexOf('/') + 1);
  /** Only these levels open people's records, decide on requests and approve schedules. */
  const isHr = lv => lv === 'hr' || lv === 'owner';
  /** who = { type: 'user', id, hr, lv, places } or { type: 'staff', id, p } or { type: 'kiosk', p }. Managers (lv 2 and up) may only hand in leave for someone. */
  const rights = w => { const hr = w.type === 'user' && !!w.hr; const one = w.type === 'user' && w.lv >= 2; return { hr, one, ask: hr || one }; };
  /** The rules a schedule needs. Nothing about pay, tax or codes. */
  const openSet = s => { const o = {}; ['from', 'sh', 'hol', 'week', 'lt', 'otDay', 'otMonth', 'cut'].forEach(k => { if (s[k] !== undefined) o[k] = s[k]; }); return o; };
  const inPlace = (s, p) => !!s && (s.place === p || s.place === 'all');
  /* What the owner set for the documents, for a person's own phone: a hidden or managers' document arrives without its note. */
  const openDocs = D => Object.fromEntries(Object.entries(D || {}).map(([id, v]) => [id, v.arch || v.acc && v.acc !== 'sup' ? { arch: 1 } : { acc: 'sup', note: v.note || '', day: v.day || '' }]));
  /** The part of a record this person may see, or null. */
  const show = (R, w, k, v) => {
    const g = kind(k);
    if (w.type === 'staff') { if (g === 'emp') { const o = Object.assign({}, v); delete o.code; return o; } return g === 'slip' ? (v.c ? { c: v.c } : null) : g === 'pay' ? null : v; }
    if (R.hr) return v; if (!R.ask) return null; if (g === 'ot') return v; if (g !== 'leave') return null; if (v.by === w.id) return v;
    /* A manager reads the reason while a request is open, and of those they decided on. The certificate and phone number stay with HR. */
    const o = {}, H = v.hist || [], full = v.st === 'wait' || v.st === 'chk' || H.some(x => x.by === w.id);
    ['s', 'k', 'from', 'to', 'half', 'days', 'st', 'by', 'at'].concat(full ? ['why', 'cover'] : []).forEach(c => { if (v[c] !== undefined) o[c] = v[c]; });
    o.hist = H.map(x => full ? x : { a: x.a, by: x.by, at: x.at }); if (full && v.ph) o.doc = 1; return o;
  };
  /**
   * One request from the page.
   * box = { all() → [[key, value]], get(key), put([[key, value|null]]), staff() → list, sched(p) → { sched, pub, docs }, now: { d, m, s }, newCode(), putStaff(row) → id, miss(sid, 1 wrong | -1 right) → true when locked }
   */
  const api = (q, w, box) => {
    const C = conf(box.get('set/main')), R = rights(w), S = box.staff(), by = {}; S.forEach(s => { by[s.id] = s; });
    const p = w.type === 'user' ? String(q.p) : w.p, now = box.now; if (w.type === 'user' && !w.places.includes(p)) stop('PLACE');
    const sidOf = (k, v) => { const g = kind(k); return g === 'emp' ? rest(k) : g === 'att' || g === 'slip' ? rest(k).slice(8) : g === 'leave' || g === 'ot' ? v.s : ''; };
    const att = sid => ym => box.get('att/' + ym + '_' + sid);

    if (q.a === 'load') {
      if (w.type === 'kiosk') return { now, place: p, pho: C.pho, staff: S.filter(s => s.on && inPlace(s, p)).map(s => ({ id: s.id, d: s.d, n: s.n, in: (openAt(att(s.id), now) || {}).i || '', code: (box.get('emp/' + s.id) || {}).code ? 1 : 0 })) };
      const ym = /^\d{4}-\d\d$/.test(q.ym) ? q.ym : monthOf(C, now.d), months = [addM(ym, -1), ym], a = months[0] + '-01', b = add(addM(ym, 1) + '-01', -1), year = (+now.d.slice(0, 4) - 1) + '-01-01', mine = w.type === 'staff';
      const rows = []; box.all().forEach(([k, v]) => {
        const g = kind(k); if (g === 'set' || !v) return; const sid = sidOf(k, v);
        if (mine ? sid !== w.id : g === 'pay' ? rest(k).slice(8) !== p : !inPlace(by[sid], p)) return;
        if (g === 'att' && !months.includes(rest(k).slice(0, 7))) return; if ((g === 'slip' || g === 'pay') && !mine && !months.includes(rest(k).slice(0, 7))) return;
        if (g === 'ot' && v.st !== 'wait' && v.st !== 'chk' && (v.d < a || v.d > b)) return; if (g === 'leave' && v.st !== 'wait' && v.st !== 'chk' && v.to < year) return;
        const o = show(R, w, k, v); if (o) rows.push([k, o]);
      });
      const set = box.get('set/main') || {}, out = { rows, set: R.hr || mine ? set : openSet(set), r: R, months, now };
      if (mine) { const s = by[w.id], g = box.sched(p), ok = {}; Object.keys(g.sched).forEach(d => { if (g.pub[d] && d >= a && g.sched[d][w.id]) ok[d] = { [w.id]: g.sched[d][w.id] }; }); out.sched = ok; out.docs = openDocs(g.docs); out.me = { id: s.id, d: s.d, n: s.n, head: s.head }; out.place = p; }
      return out;
    }

    if (q.a === 'punch') {
      if (q.way !== 'i' && q.way !== 'o') stop('BAD'); let sid = w.id, more = { v: 'p' };
      if (w.type === 'kiosk') {
        sid = String(q.s); if (!by[sid] || !by[sid].on || !inPlace(by[sid], p)) stop('NONE'); const e = box.get('emp/' + sid) || {};
        if (!e.code) stop('NOCODE'); if (box.miss(sid)) stop('LOCKED'); if (String(q.pin) !== String(e.code).slice(-4)) { box.miss(sid, 1); stop('CODE'); } box.miss(sid, -1); more = { v: 'k' };
      } else if (w.type === 'staff') {
        if (C.own === 'no') stop('OWN');
        if (C.own === 'gps') { const g = C.geo[p]; if (!g || g.la == null) stop('NOGEO'); const la = Number(q.la), lo = Number(q.lo); if (!isFinite(la) || !isFinite(lo) || q.la == null) stop('NOPOS'); const m = metres(g, { la, lo }); if (m > (+g.r || 150) + Math.min(100, Math.max(0, Number(q.ac) || 0))) stop('FAR', { m }); more.l = m; }
      } else stop('DENIED');
      if (C.pho) { if (!q.ph) stop('PHOTO'); more.p = q.ph; }
      const plan = box.sched(by[sid].place === 'all' ? p : by[sid].place, [now.d, add(now.d, -1)]).sched, r = punch(att(sid), now, q.way, d => (plan[d] || {})[sid], more);
      if (!r.same) box.put([['att/' + r.d.slice(0, 7) + '_' + sid, Object.assign({}, att(sid)(r.d.slice(0, 7)), { [r.d.slice(8)]: r.rec })]]);
      return { ok: 1, d: r.d, at: hhmm(now.m), way: q.way, s: sid, n: by[sid].n, rows: w.type === 'staff' ? [['att/' + r.d.slice(0, 7) + '_' + sid, att(sid)(r.d.slice(0, 7))]] : [] };
    }
    if (w.type === 'kiosk') stop('DENIED');

    if (q.a === 'save') {
      const bad = [], put = [], rows = [], now1 = {};
      (Array.isArray(q.ops) ? q.ops : []).slice(0, 200).forEach(o => {
        const k = String(o && o[0]), op = o && o[1]; if (!KEY.test(k) || !isObj(op)) return bad.push(k);
        const cur = k in now1 ? now1[k] : box.get(k) || null; if (kind(k) === 'emp' && 'v' in op) op.m = 1; if (cur == null && !('v' in op)) return bad.push(k);
        let next = applyOp(cur, op); next = may(k, cur, next); if (next === undefined) return bad.push(k);
        now1[k] = next; put.push([k, next]);
      });
      if (put.length) box.put(put); Object.keys(now1).forEach(k => { const v = now1[k] && show(R, w, k, now1[k]); rows.push([k, v || null]); });
      return { rows, bad, set: 'set/main' in now1 ? now1['set/main'] : undefined };
    }
    /** The record as it will be stored, or undefined when this person may not make the change. */
    function may(k, cur, next) {
      const g = kind(k), sid = next || cur ? sidOf(k, next || cur) : '', staff = by[sid], same = (x, y) => JSON.stringify(x) === JSON.stringify(y);
      if (g === 'set') return R.hr && isObj(next) ? next : undefined;
      if (g === 'pay') return R.hr && w.places.includes(rest(k).slice(8)) ? next && Object.assign({}, next, { by: w.id, at: now.s }) : undefined;
      if (!staff || cur && sidOf(k, cur) !== sid) return undefined;
      if (w.type === 'staff' ? sid !== w.id : !w.places.some(q2 => inPlace(staff, q2))) return undefined;
      if (g === 'slip') return R.hr ? next : undefined;
      if (g === 'emp') return R.hr && next && same((cur || {}).code, next.code) ? next : undefined;
      if (g === 'att') {
        if (!R.hr || !next) return undefined; const out = {};
        for (const d of Object.keys(next)) {
          if (!/^\d\d$/.test(d)) return undefined; const was = (cur || {})[d], n = next[d]; if (same(was, n)) { out[d] = was; continue; }
          if (!isObj(n) || !Array.isArray(n.w) || n.w.length > 4 || n.w.some(x => !isObj(x) || x.i && min(x.i) == null || x.o && min(x.o) == null || !x.i && !x.o)) return undefined;
          const old = ((was || {}).w || []).map(x => (x.i || '–') + ' ' + (x.o || '–')).join(', ');
          out[d] = { w: n.w.map((x, i) => { const y = ((was || {}).w || [])[i] || {}, z = {}; ['i', 'o'].forEach(c => { if (!x[c]) return; z[c] = x[c]; if (x[c] === y[c]) ['v', 'p', 'l'].forEach(m => { if (y[c + m] != null) z[c + m] = y[c + m]; }); else z[c + 'v'] = 'm'; }); if (x.x) z.x = 1; return z; }), n: String(n.n || '').slice(0, 300), e: ((was || {}).e || []).concat({ by: w.id, at: now.s, was: old }).slice(-8) };
        }
        return Object.keys(cur || {}).some(d => !(d in out)) ? undefined : out;
      }
      /* Leave and overtime take two approvals, a manager's and then HR's. People ask for themselves. What a manager hands in for someone has passed the first. The owner may do either step. Every step is signed by this side. */
      if (!next) return undefined; const ST = ['wait', 'chk', 'ok', 'no', 'off'], own = w.type === 'staff' ? sid === w.id : !!cur && cur.by === w.id;
      if (!ST.includes(next.st)) return undefined;
      if (g === 'leave' && !(isDay(next.from) && isDay(next.to) && next.from <= next.to && gap(next.from, next.to) < 200 && C.lt.some(x => x.k === next.k) && +next.days >= 0)) return undefined;
      if (g === 'ot' && !(isDay(next.d) && min(next.a) != null && min(next.b) != null && next.a !== next.b)) return undefined;
      if (w.type === 'user' && !R.ask) return undefined;
      const was = cur && cur.st, to = next.st, open = was === 'wait' || was === 'chk', fixed = g === 'ot' ? ['s', 'd', 'a', 'b', 'why'] : ['s', 'k', 'from', 'to', 'half', 'days', 'why', 'cover', 'tel', 'ph'];
      if (cur && !fixed.every(c => same(cur[c], next[c])) || !R.hr && !same((cur || {}).was, next.was)) return undefined; if (cur && was === to) return cur;
      if (!(!cur ? to === (R.one ? 'chk' : 'wait') : R.one && was === 'wait' && (to === 'chk' || to === 'no') || R.hr && (was === 'chk' && (to === 'ok' || to === 'no') || was === 'ok' && to === 'off') || own && open && to === 'off')) return undefined;
      const o = Object.assign({}, next, { by: cur ? cur.by : w.id, at: cur ? cur.at : now.s, hist: (cur || {}).hist || [] }); if (!cur || cur.st !== next.st) o.hist = o.hist.concat({ a: next.st, by: w.id, at: now.s, n: String(next.note || '').slice(0, 300) }); return o;
    }

    if (q.a === 'code') { if (!R.hr) stop('DENIED'); const s = by[String(q.s)]; if (!inPlace(s, p)) stop('NONE'); const k = 'emp/' + s.id, v = Object.assign({}, box.get(k), { code: box.newCode() }); box.put([[k, v]]); return { rows: [[k, v]] }; }
    if (q.a === 'staff') {
      if (!R.hr) stop('DENIED'); const x = q.row || {}, cur = x.id ? by[x.id] : null, t = s => String(s || '').replace(/^[\s=+@-]+/, '').trim().slice(0, 60), n = (x.n || []).slice(0, 3).map(t), place = String(x.place);
      if (x.id && !cur || !n.some(Boolean)) stop('BAD'); if (cur && !w.places.some(z => inPlace(cur, z))) stop('PLACE'); if (!(place === 'all' ? w.places.length > 1 : w.places.includes(place))) stop('PLACE');
      const id = box.putStaff({ id: cur ? cur.id : '', n: [0, 1, 2].map(i => n[i] || ''), d: String(x.d), place, head: !!x.head, on: !!x.on }); return { id };
    }
    return stop('BAD');
  };
  return { DEF, two, isDay, min, hhmm, add, gap, range, addM, conf, shift, holiday, leaveType, period, monthOf, day, overtime, sheet, wage, taxOf, leaveDays, served, balance, roster, metres, openAt, punch, isHr, inPlace, api, KEY, kind };
})();
