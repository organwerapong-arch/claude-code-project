/* A stand-in for Google Apps Script, strict about the things the real one refuses: writing outside the grid, uneven rows,
   cells over 50,000 characters, text that would turn into a formula. Runs apps-script/Code.gs and serves the page inside it. */
const fs = require('fs'), path = require('path'), vm = require('vm'), http = require('http'), crypto = require('crypto');
const dir = path.join(__dirname, '..', 'apps-script'), HEAD = ['doGet', 'setup', 'ownerCode', 'apiLogin', 'apiLoad', 'apiSync', 'apiPhoto', 'apiHr', 'apiFin'];
/** `script` is Code.gs or Short.gs; the short one may fetch only from our own parts folder. */
exports.world = (script = process.env.GS || 'Code.gs') => {
  let seq = 0; const W = { props: {}, cache: {}, files: {}, folders: {}, books: {}, logs: [], calls: 0, reads: 0, locked: 0 };
  class Range {
    constructor(sh, r, c, n, m) { if (!(r >= 1 && c >= 1 && n >= 1 && m >= 1) || r + n - 1 > sh.max || c + m - 1 > sh.maxC) throw new Error(`Range outside the sheet: ${sh.name} ${r},${c},${n},${m} max ${sh.max}`); Object.assign(this, { sh, r, c, n, m }); }
    each(f) { for (let i = 0; i < this.n; i++) for (let j = 0; j < this.m; j++) f(this.r + i, this.c + j, i, j); return this; }
    setValues(v) { if (v.length !== this.n || v.some(x => x.length !== this.m)) throw new Error('Wrong number of rows or columns'); return this.each((r, c, i, j) => { let x = v[i][j]; if (x === undefined || x === null) x = ''; if (typeof x === 'string') { if (x.length > 50000) throw new Error('Cell too long'); if (/^[=+]/.test(x)) throw new Error('Would become a formula: ' + x); if (this.sh.fmt(c) !== '@' && x !== '' && !isNaN(x)) x = Number(x); } else if (this.sh.fmt(c) === '@') x = String(x); (this.sh.rows[r - 1] = this.sh.rows[r - 1] || [])[c - 1] = x; }); }
    setValue(v) { return this.setValues([[v]]); }
    getValues() { W.reads++; return Array.from({ length: this.n }, (_, i) => Array.from({ length: this.m }, (_y, j) => { const x = (this.sh.rows[this.r - 1 + i] || [])[this.c - 1 + j]; return x === undefined ? '' : x; })); }
    getDisplayValues() { return this.getValues().map(r => r.map(String)); }
    setNumberFormat(f) { for (let j = 0; j < this.m; j++) this.sh.formats[this.c + j] = f; return this; }
    setDataValidation(v) { if (!v) throw new Error('No rule'); return this; }
  }
  ['setFontWeight', 'setFontSize', 'setBackground', 'setWrap', 'setWrapStrategy'].forEach(k => { Range.prototype[k] = function (x) { if (x === undefined) throw new Error(k); return this; }; });
  class Sheet {
    constructor(name) { Object.assign(this, { name, id: ++seq * 7, rows: [], max: 1000, maxC: 26, formats: {} }); }
    fmt(c) { return this.formats[c]; } setName(n) { this.name = n; return this; } getSheetId() { return this.id; } getMaxRows() { return this.max; }
    getLastRow() { for (let i = this.rows.length; i > 0; i--) if ((this.rows[i - 1] || []).some(x => x !== '' && x !== undefined)) return i; return 0; }
    getRange(r, c, n = 1, m = 1) { return new Range(this, r, c, n, m); } setFrozenRows() {} setColumnWidth() {}
    insertRowsAfter(_a, n) { this.max += n; } deleteRows(r, n) { if (r + n - 1 > this.max) throw new Error('Out of bounds'); this.rows.splice(r - 1, n); this.max -= n; }
    protect() { const p = { setDescription: () => p, setWarningOnly: () => p }; return p; }
  }
  class Book { constructor(name) { this.name = name; this.id = 'book' + ++seq + 'xxxxxxxxxx'; this.sheets = [new Sheet('Sheet1')]; W.books[this.id] = this; } getId() { return this.id; } setSpreadsheetTimeZone() {} getSheets() { return this.sheets; } getSheetByName(n) { return this.sheets.find(s => s.name === n) || null; } insertSheet(n) { if (this.getSheetByName(n)) throw new Error('Name taken'); const s = new Sheet(n); this.sheets.push(s); return s; } }
  class Blob { constructor(b, t, n) { this.b = Buffer.from(b); this.t = t; this.n = n; } getBytes() { return [...this.b]; } getDataAsString() { return this.b.toString('utf8'); } getContentType() { return this.t; } }
  const file = (blob, parent) => { const id = 'file' + ++seq + 'yyyyyyyyyyyy', f = { getId: () => id, getBlob: () => blob, parent, moveTo: d => { f.parent = d; }, getParents: () => { let n = f.parent ? 1 : 0; return { hasNext: () => n-- > 0, next: () => f.parent }; } }; W.files[id] = f; return f; };
  const folder = (name) => { const id = 'dir' + ++seq + 'zzzzzzzzzzzz', d = { getId: () => id, name, createFolder: folder, createFile: (b, s) => file(typeof b === 'string' ? new Blob(Buffer.from(s, 'utf8'), 'text/plain', b) : b, d) }; W.folders[id] = d; return d; };
  W.addFile = blob => file(blob, folder('other')).getId(); W.Blob = Blob;
  const pad = n => String(n).padStart(2, '0'), v = () => { const o = { requireValueInList: l => { if (!l.length) throw new Error('Empty list'); return o; }, requireFormulaSatisfied: () => o, setAllowInvalid: () => o, setHelpText: () => o, build: () => ({}) }; return o; };
  const lock = { waitLock() { W.locked++; }, tryLock: () => true, releaseLock() {} };
  const ctx = vm.createContext({
    console: { log: x => W.logs.push(x), error: x => W.logs.push('ERROR ' + x) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => (W.propReads = (W.propReads || 0) + 1, k in W.props) ? W.props[k] : null, setProperty: (k, x) => { W.props[k] = String(x); }, setProperties: o => Object.keys(o).forEach(k => { W.props[k] = String(o[k]); }) }) },
    CacheService: { getScriptCache: () => ({ get: k => W.cache[k] ?? null, put: (k, x) => { if (typeof x !== 'string' || Buffer.byteLength(x) > 1e5) throw new Error('Cache value'); W.cache[k] = x; }, remove: k => { delete W.cache[k]; }, removeAll: l => { l.forEach(k => { delete W.cache[k]; }); } }) },
    LockService: { getScriptLock: () => lock },
    UrlFetchApp: { fetch: u => { W.fetched = (W.fetched || 0) + 1; const m = /^https:\/\/raw\.githubusercontent\.com\/organwerapong-arch\/claude-code-project\/main\/apps-script\/parts\/([\w-]+\.txt)$/.exec(u); if (!m || W.offline) throw new Error('Cannot fetch ' + u); const s = fs.readFileSync(path.join(dir, 'parts', m[1]), 'utf8'); return { getContentText: () => W.tamper ? s + ' ' : s }; } },
    Utilities: { Charset: { UTF_8: 'utf8' }, DigestAlgorithm: { SHA_256: 'sha256' }, computeDigest: (a, s) => [...crypto.createHash(a).update(s, 'utf8').digest()], getUuid: () => crypto.randomUUID(), base64Encode: b => Buffer.from(b).toString('base64'), base64Decode: s => [...Buffer.from(s, 'base64')], base64EncodeWebSafe: b => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_'), computeHmacSha256Signature: (x, k) => [...crypto.createHmac('sha256', k).update(x).digest()], newBlob: (b, t, n) => new Blob(b, t, n), formatDate: (d, tz, f) => { if (tz !== 'Asia/Vientiane') throw new Error('Zone'); const x = new Date(d.getTime() + 7 * 36e5); return f.replace('yyyy', x.getUTCFullYear()).replace('MM', pad(x.getUTCMonth() + 1)).replace('dd', pad(x.getUTCDate())).replace('HH', pad(x.getUTCHours())).replace('mm', pad(x.getUTCMinutes())).replace('ss', pad(x.getUTCSeconds())); } },
    DriveApp: { createFolder: folder, getFolderById: id => W.folders[id], getFileById: id => { if (W.books[id]) return { moveTo() {} }; if (!W.files[id]) throw new Error('No such file'); return W.files[id]; } },
    SpreadsheetApp: { WrapStrategy: { CLIP: 1 }, create: n => new Book(n), openById: id => { if (!W.books[id]) throw new Error('No such book'); return W.books[id]; }, flush() {}, newDataValidation: v },
    HtmlService: { XFrameOptionsMode: { ALLOWALL: 'ALLOWALL', DEFAULT: 'DEFAULT' }, createHtmlOutput: html => { const o = { html, meta: '', setTitle: () => o, setXFrameOptionsMode: m => { if (m !== 'ALLOWALL' || W.plain) throw new Error('Frame mode refused'); o.open = 1; return o; }, setFaviconUrl: u => { if (W.plain || !/^https:\/\/[^ ]+\.(png|ico|gif|jpg)$/.test(u)) throw new Error('Favicon refused'); o.icon = u; return o; }, addMetaTag: (k, x) => { if (!['viewport', 'mobile-web-app-capable', 'apple-mobile-web-app-capable', 'google-site-verification'].includes(k) || W.plain && k !== 'viewport') throw new Error('Meta tag refused: ' + k); o.meta += `<meta name="${k}" content="${x}">`; return o; } }; return o; } },
  });
  vm.runInContext(fs.readFileSync(path.join(dir, script), 'utf8'), ctx);
  W.run = (fn, text) => { if (!HEAD.includes(fn)) throw new Error('Not callable: ' + fn); W.calls++; return ctx[fn](text); };
  W.api = (fn, q) => JSON.parse(W.run(fn, JSON.stringify(q)));
  W.sheet = n => Object.values(W.books)[0].getSheetByName(n);
  /** Changed records of one property as they stand in the Sheet. */
  W.recs = (p, kind) => W.sheet(p).rows.slice(1).filter(r => r[0].startsWith(kind + '/') && !r[9]).map(r => JSON.parse(r[2]));
  W.code = (lv, place) => W.sheet('ผู้ใช้').rows.slice(1).find(r => r[4] === lv && r[5] === place)[0];
  return W;
};
/** W.mode: 'ok', 'lost' (done, but the answer never arrives; 'lostfin' the same for accounting) or 'down' (never reaches Google). */
exports.serve = (W, port) => new Promise(go => { W.mode = 'ok'; W.delay = 60; const s = http.createServer((q, a) => {
  if (q.method === 'GET') { if (q.url !== '/') { a.statusCode = 404; return a.end(); } const o = W.run('doGet'); a.setHeader('Content-Type', 'text/html; charset=utf-8'); if (!o.open) a.setHeader('X-Frame-Options', 'SAMEORIGIN'); return a.end(o.html.replace('<head>', '<head>' + o.meta)); }
  const b = []; q.on('data', x => b.push(x)).on('end', () => setTimeout(() => { if (W.mode === 'down') { a.statusCode = 503; return a.end(); } let r; try { r = W.run(q.url.slice(1), Buffer.concat(b).toString()); } catch (e) { W.logs.push('THROWN ' + e.stack); a.statusCode = 500; return a.end(e.message); } if (W.mode === 'lost' && q.url === '/apiSync' || W.mode === 'lostfin' && q.url === '/apiFin') { a.statusCode = 504; return a.end(); } a.end(r); }, W.delay));
}).listen(port, () => go(s)); });
/** What Google puts into the page before our scripts run. */
exports.client = () => { const mk = (ok, no) => new Proxy({}, { get: (_t, k) => k === 'withSuccessHandler' ? f => mk(f, no) : k === 'withFailureHandler' ? f => mk(ok, f) : x => { fetch('/' + k, { method: 'POST', body: x }).then(async r => r.ok ? ok(await r.text()) : no(new Error('HTTP ' + r.status))).catch(no); } }); window.google = { script: { run: mk(() => {}, () => {}) } }; };
