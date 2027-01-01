/* Shared data, used only when the page is served by Google Apps Script (GS).
   The screens keep working on the copy in memory (DBS). Every commit sends just the changed records, and the answer
   brings back whatever other people changed. Unsent changes are also kept on the device until Google has them. */
const PHC = {};     /* pictures already loaded, by Drive id */
const picId = x => String(x || '').startsWith('drive:') ? String(x).slice(6) : '';
/** Attributes for showing a picture that is either in the record itself or in Drive. */
const pic = x => { const id = picId(x); return !id ? `src="${esc(x)}"` : PHC[id] ? `src="${PHC[id]}"` : `src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" data-ph="${esc(id)}"`; };
const picGet = async x => { const id = picId(x); if (!id) return x || ''; if (!PHC[id]) PHC[id] = (await Sync.call('apiPhoto', { t: Sync.tok, id })).url; return PHC[id]; };

const readJ = s => { try { return JSON.parse(s); } catch (e) { return undefined; } };
const LISTS = ['subs', 'alerts', 'repairs', 'hand', 'notices', 'audits', 'reqs', 'fb', 'log'], MAPS = ['stock', 'ordered', 'sched', 'pub', 'appr', 'docs', 'rev'];
const blankDb = () => ({ last: today(), start: Sync.start, ...Object.fromEntries(LISTS.map(k => [k, []])), ...Object.fromEntries(MAPS.map(k => [k, {}])) });
/** All records of one property as key → JSON text. */
function flat(D) { const m = new Map(); LISTS.forEach(k => D[k].forEach(x => m.set(k + '/' + x.id, JSON.stringify(x)))); MAPS.forEach(k => Object.entries(D[k]).forEach(([i, x]) => m.set(k + '/' + i, JSON.stringify(x)))); return m; }
function putRec(D, key, val) {
  const [k, id] = [key.slice(0, key.indexOf('/')), key.slice(key.indexOf('/') + 1)];
  if (MAPS.includes(k)) { if (val == null) delete D[k][id]; else D[k][id] = val; return; }
  const i = D[k].findIndex(x => x.id === id); if (val == null) { if (i >= 0) D[k].splice(i, 1); } else if (i >= 0) D[k][i] = val; else D[k].push(val);
}

const Sync = {
  tok: null, start: '', down: false, seen: {}, sent: {}, rev: {}, abs: {}, busy: {}, timer: {}, wait: 0, stale: false, drawn: 0,
  /** Calls one function on the Google side. Refusals come back as an Error with .code. */
  call: (fn, q) => new Promise((ok, no) => google.script.run
    .withSuccessHandler(s => { const r = JSON.parse(s); if (r.err) no(Object.assign(new Error(r.err), { code: r.err, more: r.more })); else ok(r); })
    .withFailureHandler(e => no(Object.assign(new Error(String(e && e.message || e)), { code: 'NET' })))[fn](JSON.stringify(q))),
  box: p => 'out_' + p + '_' + (ST.user ? ST.user.id : ''),

  /* ---------- starting ---------- */
  boot() {
    this.tok = LS.get('tok', null); ST.user = null; if (!this.tok) return render();
    $('root').innerHTML = `<div class="boot" data-p="${ST.prop}">${logo(ST.prop, 'llogo')}<p role="status">${t('loading')}</p></div>`;
    this.call('apiLoad', { t: this.tok }).then(r => this.enter(r)).catch(e => {
      if (e.code === 'AUTH') { this.forget(); LX.msg = tr('eSession'); return render(); }
      $('root').innerHTML = `<div class="boot" data-p="${ST.prop}">${logo(ST.prop, 'llogo')}<p role="alert">${t('eServer')}</p>${btn('bootAgain', '', ic('refresh') + t('tryAgain'), 'btn pri')}</div>`;
    });
  },
  async signIn(code) {
    if (LX.busy) return; LX.busy = 1; LX.msg = ''; render();
    try {
      let dev = LS.get('dev', null); if (!dev) LS.set('dev', dev = uid() + uid());
      const r = await this.call('apiLogin', { code, p: LX.p, dev }); LX.busy = 0; if (r.staff) return meIn(r.t); this.tok = r.t; LS.set('tok', r.t); ST.tab = 'home'; ST.prop = LX.p; this.enter(r); log('login'); scrollTo(0, 0);
    } catch (e) { LX.busy = 0; LX.msg = e.code === 'LOCKED' ? tr('eLocked', 15) : tr({ CODE: 'eCodeBad', PLACE: 'ePlace' }[e.code] || 'eServer'); render(); $('code')?.focus({ preventScroll: true }); }
  },
  forget() { this.tok = null; LS.set('tok'); clearInterval(this.tick); PK.forEach(p => { delete DBS[p]; delete this.seen[p]; clearTimeout(this.timer[p]); }); this.sent = {}; this.down = false; hrForget(); },
  enter(r) {
    CLK = r.now - Date.now() + (420 + new Date().getTimezoneOffset()) * 6e4; this.start = r.start; this.config(r.cfg);
    ST.user = r.user; const mine = Object.keys(r.data); if (!mine.includes(ST.prop)) ST.prop = mine[0];
    mine.forEach(p => {
      const D = DBS[p] = blankDb(), S = this.seen[p] = new Map(); this.rev[p] = r.data[p].rev; this.abs[p] = new Set();
      r.data[p].rows.forEach(([k, j]) => { const v = readJ(j); if (v === undefined) return; putRec(D, k, v); S.set(k, JSON.stringify(v)); });
      /* Changes this person made here that never reached Google: the batch on its way goes first, unchanged. */
      const left = LS.get(this.box(p), null); if (!left) return;
      const play = ops => ops.forEach(([k, op]) => { const c = S.has(k) ? JSON.parse(S.get(k)) : null, v = applyOp(c, op); putRec(D, k, v); return v; });
      if (left.sent) { this.sent[p] = left.sent; left.sent.ops.forEach(([k, op]) => { const v = applyOp(S.has(k) ? JSON.parse(S.get(k)) : null, op); putRec(D, k, v); v == null ? S.delete(k) : S.set(k, JSON.stringify(v)); }); }
      play(left.ops); this.touch(p);
    });
    saveUI(); render(); hrLoad(ST.prop, undefined, 1).then(x => { if (x && ST.user) { this.stale = true; this.refresh(); } }); clearInterval(this.tick); this.tick = setInterval(() => this.poll(), 40000);
  },
  config(c) {
    const fill = (o, x) => { Object.keys(o).forEach(k => { delete o[k]; }); Object.assign(o, x); }, at = (x, p) => x.place === 'all' || x.place === p;
    fill(USERS, Object.fromEntries(c.users.map(u => [u.id, u]))); fill(WHO, {});
    PK.forEach(p => { STAFFX[p] = c.staff.filter(s => at(s, p) && DKEYS[p].includes(s.d)); STAFF[p] = STAFFX[p].filter(s => s.on); PROPS[p].rooms = c.rooms.filter(r => r[0] === 'all' || r[0] === p).map(r => r[1]); });
    c.staff.concat(c.users).forEach(x => { WHO[x.id] = x; }); STOCK.splice(0, STOCK.length, ...c.stock);
  },

  /* ---------- sending ---------- */
  ops(p) { const S = this.seen[p], now = flat(DBS[p]), out = []; now.forEach((j, k) => { const op = diffOp(k, S.get(k), j, this.abs[p].has(k)); if (op) out.push([k, op]); }); S.forEach((_j, k) => { if (!now.has(k)) out.push([k, { x: 1 }]); }); return out; },
  keep(p) { const ops = this.ops(p), sent = this.sent[p]; LS.set(this.box(p), ops.length || sent ? { ops, sent } : undefined); return ops; },
  touch(p) { if (!this.seen[p]) return; this.keep(p); clearTimeout(this.timer[p]); this.timer[p] = setTimeout(() => this.flush(p), 350); this.mark(); },
  /** Sends what changed and takes in what others changed. A batch that got no answer is sent again as it was. */
  async flush(p) {
    if (!this.seen[p] || this.busy[p]) return; const S = this.seen[p]; clearTimeout(this.timer[p]); this.busy[p] = 1;
    if (!this.sent[p]) { const ops = this.ops(p).slice(0, 300); if (ops.length) { this.sent[p] = { id: uid() + uid(), ops }; const now = flat(DBS[p]); ops.forEach(([k]) => { now.has(k) ? S.set(k, now.get(k)) : S.delete(k); this.abs[p].delete(k); }); this.keep(p); } }
    let again = 0;
    try {
      const own = new Set((this.sent[p]?.ops || []).map(o => o[0])), r = await this.call('apiSync', { t: this.tok, p, since: this.rev[p], b: this.sent[p] || null }); if (this.seen[p] !== S) return;
      this.down = false; this.wait = 0; delete this.sent[p]; r.bad.forEach(k => own.delete(k)); const news = this.take(p, r.rows, own); this.rev[p] = r.rev; again = this.keep(p).length ? 50 : 0;
      if (r.bad.length) toast(tr('eDenied', r.bad.length), 'bad');
      if (news) this.stale = true; this.refresh();
    } catch (e) {
      if (this.seen[p] !== S) return;
      if (e.code === 'AUTH') { this.forget(); A.logout(); LX.msg = tr('eSession'); render(); return; }
      this.down = true; this.wait = Math.min(60000, (this.wait || 2500) * 2); again = this.wait;
    } finally { this.busy[p] = 0; this.mark(); if (again && this.seen[p] === S) { clearTimeout(this.timer[p]); this.timer[p] = setTimeout(() => this.flush(p), again); } }
  },
  /** Puts changed records from Google in place, keeping edits made here since the last send. */
  take(p, rows, own) {
    const D = DBS[p], S = this.seen[p], now = flat(D); let n = 0;
    rows.forEach(([k, j]) => {
      const was = S.get(k), mine = now.get(k), op = diffOp(k, was, mine, this.abs[p].has(k)), srv = j == null ? null : readJ(j) ?? null;
      const val = op ? applyOp(srv, op) : srv; if (JSON.stringify(val ?? undefined) !== mine) { putRec(D, k, val); if (!own.has(k)) n++; }
      srv == null ? S.delete(k) : S.set(k, JSON.stringify(srv));
    });
    return n;
  },
  pending() { return PK.reduce((n, p) => n + (this.seen[p] ? this.ops(p).length + (this.sent[p] ? this.sent[p].ops.length : 0) : 0), 0); },
  mark() { clearTimeout(this.bar); this.bar = setTimeout(netBar, this.down ? 0 : 1500); },
  poll() { if (document.visibilityState !== 'visible' || !ST.user) return; Object.keys(this.seen).forEach(p => this.flush(p)); hrPoll(); if (Date.now() - this.drawn > 3e5) this.stale = true; this.refresh(); },
  /** Shows other people's changes, but never while someone is typing or filling in a form. */
  refresh() {
    if (!this.stale || !ST.user || FM || AU.form || $('dlg').open || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '')) return;
    if (ST.tab === 'sop' && AU.view && (DL.op || '').trim()) return;
    this.stale = false; this.drawn = Date.now(); redraw();
  },
};
A.bootAgain = () => Sync.boot();
if (GS) {
  /* Pictures in Drive are fetched when they appear on the screen. */
  const load = () => document.querySelectorAll('img[data-ph]').forEach(e => { const id = e.dataset.ph; delete e.dataset.ph; picGet('drive:' + id).then(u => { e.src = u; }).catch(() => { e.alt = tr('picFail'); e.removeAttribute('src'); }); });
  new MutationObserver(load).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('online', () => { Sync.wait = 0; Object.keys(Sync.seen).forEach(p => Sync.flush(p)); });
  document.addEventListener('visibilitychange', () => Sync.poll());
  addEventListener('beforeunload', e => { if (ST.user && Sync.pending()) e.preventDefault(); });
}
