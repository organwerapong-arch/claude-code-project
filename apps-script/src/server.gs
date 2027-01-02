/**
 * Davoni & Namkhan Workspace: the Google side.
 * Checks access codes, keeps everything in one Google Sheet and keeps pictures in one Drive folder.
 *
 * Run setup() once from the editor. It makes the Sheet and the folder, and prints the Sheet's link in the log.
 * Functions whose name ends in _ cannot be called from the web page.
 */
const TZ = 'Asia/Vientiane';
const APP_NAME = 'Davoni & Namkhan Workspace';
const ICON = 'https://raw.githubusercontent.com/organwerapong-arch/claude-code-project/main/img/icon-192.png';
const SIGN_IN_HOURS = 16;
const PLACES = ['davoni', 'namkhan'];
const RANKS = { sup: 1, hr: 1, acc: 1, mgr: 2, area: 3, owner: 4 };   /* HR and accounting stand beside the ladder: what they may do is asked with HRC.isHr() and FINC.isFin() */

/* Choices shown in the Sheet, and what the app calls them. */
const PICK = {
  lv: [['owner', 'เจ้าของ'], ['hr', 'ฝ่ายบุคคล (HR)'], ['acc', 'ฝ่ายบัญชีการเงิน'], ['area', 'ผู้จัดการพื้นที่'], ['mgr', 'ผู้จัดการ'], ['sup', 'หัวหน้าแผนก']],
  place: [['all', 'ทั้งสองแห่ง'], ['davoni', 'Davoni Hotel'], ['namkhan', 'Namkhan Rivora']],
  dept: START_DATA.dept,
  on: [['1', 'ใช้'], ['0', 'ไม่ใช้']],
  head: [['1', 'ใช่'], ['0', 'ไม่ใช่']],
};
const TABS = {
  users: { name: 'ผู้ใช้', cols: ['code', 'th', 'lo', 'en', 'lv', 'place', 'on', 'id'], head: ['รหัสเข้าใช้', 'ชื่อไทย', 'ชื่อลาว', 'ชื่ออังกฤษ', 'ระดับ', 'สถานที่', 'สถานะ', 'id (ห้ามแก้)'] },
  staff: { name: 'พนักงาน', cols: ['th', 'lo', 'en', 'dept', 'place', 'head', 'on', 'id'], head: ['ชื่อไทย', 'ชื่อลาว', 'ชื่ออังกฤษ', 'แผนก', 'สถานที่', 'หัวหน้าแผนก', 'สถานะ', 'id (ห้ามแก้)'] },
  stock: { name: 'สต๊อก', cols: ['th', 'lo', 'en', 'unit', 'min', 'par', 'price', 'dept', 'sup', 'place', 'on', 'id'], head: ['ชื่อไทย', 'ชื่อลาว', 'ชื่ออังกฤษ', 'หน่วย (ไทย|ลาว|อังกฤษ)', 'ขั้นต่ำ', 'เต็มคลัง', 'ราคา (กีบ)', 'แผนก', 'ผู้ขาย (ไทย|ลาว|อังกฤษ)', 'สถานที่', 'สถานะ', 'id (ห้ามแก้)'] },
  rooms: { name: 'ห้องพัก', cols: ['room', 'place', 'on'], head: ['เลขห้อง', 'สถานที่', 'สถานะ'] },
};
const DATA_HEAD = ['key', 'rev', 'ข้อมูล (ห้ามแก้)', 'วันที่', 'ประเภท', 'ผู้บันทึก', 'สถานะ', 'แก้ไขล่าสุด', 'แก้ไขโดย', 'ลบแล้ว'];
const KIND_TH = { subs: 'แบบตรวจ', alerts: 'ค่าผิดปกติ', repairs: 'แจ้งซ่อม', hand: 'ส่งต่อกะ', notices: 'ประกาศ', audits: 'ประเมิน SOP', reqs: 'เบิกของ', fb: 'แจ้งปัญหาแอป', log: 'การใช้งาน', stock: 'ยอดสต๊อก', ordered: 'สั่งซื้อแล้ว', sched: 'ตารางกะ', pub: 'อนุมัติตารางกะ', appr: 'ขออนุมัติตารางกะ', docs: 'ตั้งค่าเอกสาร', rev: 'ตรวจห้องน้ำแล้ว',
  set: 'ตั้งค่าบุคคล', emp: 'แฟ้มพนักงาน', att: 'เวลาเข้าออก', leave: 'การลา', ot: 'โอที', slip: 'เงินเดือน', pay: 'ปิดยอดเดือน',
  fin_set: 'ตั้งค่าบัญชี', day: 'รายรับ', exp: 'รายจ่าย', mv: 'เงินเข้าออก', bill: 'บิล', ask: 'ขออนุมัติ', chk: 'Checklist บัญชี', bud: 'งบประมาณ', close: 'ล็อกเดือน' };
/* How many days of each kind the page loads (45 when not listed). Older rows stay in the Sheet. */
const LOAD_DAYS = { audits: 200, fb: 200, repairs: 200, alerts: 60, sched: 200, pub: 200, appr: 200 };
const KEY_OK = /^(?:(?:subs|alerts|repairs|hand|notices|audits|reqs|fb|log)\/[a-z0-9]{6,24}|(?:stock|ordered|docs)\/[a-z0-9_]{1,30}|(?:sched|pub|rev|appr)\/\d{4}-\d\d-\d\d)$/;
const LEVEL_TO_WRITE = { notices: 2, sched: 2, pub: 2, appr: 2, rev: 2, docs: 4 }, HR_WRITES = ['sched', 'pub', 'appr', 'fb', 'log'], FIN_WRITES = ['docs', 'fb', 'log'];
const STAFF_DAYS = 60, KIOSK_DAYS = 365;   /* how long a person's own phone, and the house clock device, stay signed in */

/* ================= the page ================= */
function doGet() {
  if (!props_().getProperty('SHEET_ID')) setup(); else if (conf_('ROLES') !== '3') { try { addRoles_(); } catch (e) { console.error(e); } }
  const out = HtmlService.createHtmlOutput(page_()).setTitle(APP_NAME).addMetaTag('viewport', 'width=device-width, initial-scale=1');
  /* Our install page (app/) shows this page full screen, so other sites may frame it; js/phone.js turns strangers away.
     The rest is our icon, and no address bar. If Google refuses one of these, the app still opens. */
  [() => out.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL), () => out.setFaviconUrl(ICON), () => out.addMetaTag('mobile-web-app-capable', 'yes'), () => out.addMetaTag('apple-mobile-web-app-capable', 'yes')].forEach(f => { try { f(); } catch (e) { console.error(e); } });
  return out;
}

/* ================= first run ================= */
/** Makes the Sheet, the picture folder and the first access codes. Running it again changes nothing. */
function setup() {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const P = props_(); let id = P.getProperty('SHEET_ID');
    if (!id) {
      const had = P.getProperty('APP_DIR'), dir = had ? DriveApp.getFolderById(had) : DriveApp.createFolder(APP_NAME), pics = dir.createFolder('รูปถ่าย'), ss = SpreadsheetApp.create(APP_NAME + ' (ข้อมูล)');
      id = ss.getId(); DriveApp.getFileById(id).moveTo(dir); ss.setSpreadsheetTimeZone(TZ);
      const ids = build_(ss);
      P.setProperties({ TABS: JSON.stringify(ids), PHOTO_DIR: pics.getId(), SECRET: Utilities.getUuid() + Utilities.getUuid(), ROLES: '3', START: Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm') });
      SpreadsheetApp.flush(); P.setProperty('SHEET_ID', id);
    }
    console.log('เสร็จแล้ว รหัสเข้าใช้อยู่ในแท็บ "' + TABS.users.name + '" ของชีตนี้: https://docs.google.com/spreadsheets/d/' + id + '/edit');
  } finally { lock.releaseLock(); }
}
/** Run by hand in the editor when a code is refused: which Sheet this project really uses, and the owner's code, tried for real.
    It only writes to the owner's own log, returns nothing and leaves the count of wrong codes alone, because a visitor's page could call it too. */
function ownerCode() {
  setup(); CacheService.getScriptCache().removeAll(['conf', 'users']); CONF_ = null;
  const U = users_(), own = U.filter(u => u.lv === 'owner' && u.on);
  console.log('แท็บ "' + TABS.users.name + '" ในชีตนี้มี ' + U.length + ' คน');
  if (!own.length) console.log('ไม่มีแถวระดับ "เจ้าของ" ที่สถานะเป็น "ใช้"');
  own.forEach(u => { const r = JSON.parse(apiLogin(JSON.stringify({ code: u.code, p: places_(u)[0], dev: 'owner' }))); console.log(u.n[0] + ' | รหัส ' + u.code + ' | ' + (r.t ? 'ทดสอบแล้ว เข้าได้' : 'เข้าไม่ได้: ' + r.err + (r.err === 'LOCKED' ? ' มีการใส่รหัสผิดหลายครั้ง รอ 30 นาที' : u.code.length < 6 ? ' รหัสสั้นกว่า 6 ตัว' : U.filter(x => x.on && x.code === u.code).length > 1 ? ' รหัสซ้ำกับคนอื่น' : ''))); });
}
/** Gives a Sheet from before the HR or the accounting level that choice, and one person for it with a new code. */
function addRoles_() {
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    const P = props_(), had = P.getProperty('ROLES'); if (had !== '3') {
      const T = TABS.users, sh = tab_('users'), n = T.cols.length, list = table_('users'), lv = T.cols.indexOf('lv') + 1, add = [['hr', 'ฝ่ายบุคคล', 'ຝ່າຍບຸກຄະລາກອນ', 'HR'], ['acc', 'ฝ่ายบัญชีการเงิน', 'ຝ່າຍບັນຊີການເງິນ', 'Accounting']].filter(x => (x[0] !== 'hr' || had !== '2') && !list.some(u => u.lv === x[0])); let last = sh.getLastRow(); if (last + 2 > sh.getMaxRows()) sh.insertRowsAfter(last, 50);
      sh.getRange(2, lv, sh.getMaxRows() - 1, 1).setDataValidation(pickRule_('lv')); const used = list.map(u => u.code);
      add.forEach(x => { let code; do { code = String(100000 + parseInt(Utilities.getUuid().replace(/-/g, '').slice(0, 8), 16) % 900000); } while (used.includes(code)); used.push(code); const r = { code, th: x[1], lo: x[2], en: x[3], lv: label_('lv', x[0]), place: label_('place', 'all'), on: label_('on', '1'), id: 'u' + Utilities.getUuid().replace(/-/g, '').slice(0, 9) }; sh.getRange(++last, 1, 1, n).setValues([T.cols.map(c => r[c])]); });
      SpreadsheetApp.flush(); P.setProperty('ROLES', '3');
    }
    const c = CacheService.getScriptCache(); c.remove('conf'); c.remove('users'); CONF_ = null;
  } finally { lock.releaseLock(); }
}
const pickRule_ = c => SpreadsheetApp.newDataValidation().requireValueInList(PICK[c].map(x => x[1]), true).setAllowInvalid(false).build();
function build_(ss) {
  const S = START_DATA, ids = {}, used = {};
  const newCode = () => { let c; do { c = String(100000 + parseInt(Utilities.getUuid().replace(/-/g, '').slice(0, 8), 16) % 900000); } while (used[c]); used[c] = 1; return c; };
  const rowsFor = {
    users: S.users.map(u => ({ code: newCode(), th: u.n[0], lo: u.n[1], en: u.n[2], lv: u.lv, place: u.place, on: '1', id: u.id })),
    staff: S.staff.map(s => ({ th: s.n[0], lo: s.n[1], en: s.n[2], dept: s.d, place: s.place, head: s.head ? '1' : '0', on: '1', id: s.id })),
    stock: S.stock.map(s => ({ th: s.n[0], lo: s.n[1], en: s.n[2], unit: s.u.join('|'), min: s.min, par: s.par, price: s.price, dept: s.d, sup: s.sup.join('|'), place: s.only || 'all', on: '1', id: s.k })),
    rooms: S.rooms.map(r => ({ room: r[1], place: r[0], on: '1' })),
  };
  const first = ss.getSheets()[0]; first.setName('อ่านก่อน');
  first.getRange(1, 1, S.readme.length, 1).setValues(S.readme.map(x => [x])).setWrap(true); first.setColumnWidth(1, 720); first.getRange(1, 1).setFontWeight('bold').setFontSize(14);
  Object.keys(TABS).forEach(k => {
    const T = TABS[k], sh = ss.insertSheet(T.name), n = T.cols.length, R = rowsFor[k], max = sh.getMaxRows();
    sh.getRange(1, 1, max, n).setNumberFormat('@');
    ['min', 'par', 'price'].forEach(c => { const i = T.cols.indexOf(c); if (i >= 0) sh.getRange(2, i + 1, max - 1, 1).setNumberFormat('General'); });
    sh.getRange(1, 1, 1, n).setValues([T.head]).setFontWeight('bold').setBackground('#EFE7D6'); sh.setFrozenRows(1);
    sh.getRange(2, 1, R.length, n).setValues(R.map(r => T.cols.map(c => PICK[c] ? label_(c, r[c]) : r[c])));
    T.cols.forEach((c, i) => { if (PICK[c]) sh.getRange(2, i + 1, max - 1, 1).setDataValidation(pickRule_(c)); });
    if (k === 'users') sh.getRange(2, 1, max - 1, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireFormulaSatisfied('=AND(LEN(A2)>=6,COUNTIF(A$2:A,A2)=1)').setAllowInvalid(false).setHelpText('รหัสต้องยาวอย่างน้อย 6 ตัว และห้ามซ้ำกับคนอื่น').build());
    ids[k] = sh.getSheetId();
  });
  PLACES.forEach(p => { ids[p] = dataTab_(ss, p).getSheetId(); });
  return ids;
}
function dataTab_(ss, name) {
  const sh = ss.insertSheet(name), n = DATA_HEAD.length;
  sh.getRange(1, 1, sh.getMaxRows(), n).setNumberFormat('@').setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP);
  sh.getRange(1, 1, 1, n).setValues([DATA_HEAD]).setFontWeight('bold').setBackground('#E3E8EF'); sh.setFrozenRows(1);
  sh.protect().setDescription('แอปเขียนเอง ห้ามแก้ไข').setWarningOnly(true);
  return sh;
}

/* ================= called by the page: text in, text out ================= */
function apiLogin(text) { return answer_(text, q => {
  const cache = CacheService.getScriptCache(), dev = 'f_' + String(q.dev || '').replace(/[^a-z0-9]/gi, '').slice(0, 40), mine = Number(cache.get(dev)) || 0, all = Number(cache.get('f_all')) || 0;
  if (mine >= 6 || all >= 60) return { err: 'LOCKED' };
  const code = String(q.code || '').trim(), u = code.length >= 6 ? users_().filter(x => x.on && x.code === code) : [];
  const me = !u.length && /^\d{8}$/.test(code) ? hrSignIn_(code) : null; if (me) { cache.remove(dev); return me; }
  if (u.length !== 1) { cache.put(dev, String(mine + 1), 900); cache.put('f_all', String(all + 1), 1800); return { err: 'CODE' }; }
  if (!places_(u[0]).includes(q.p)) return { err: 'PLACE' };
  cache.remove(dev);
  return Object.assign({ t: token_(u[0]) }, load_(u[0]));
}); }
function apiLoad(text) { return answer_(text, q => load_(who_(q.t))); }
function apiSync(text) { return answer_(text, q => {
  const u = who_(q.t), p = String(q.p); if (!places_(u).includes(p)) return { err: 'PLACE' };
  const b = q.b && Array.isArray(q.b.ops) && q.b.ops.length ? q.b : null, bad = b ? write_(u, p, b) : [];
  const rev = rev_(p), mine = b ? b.ops.map(o => String(o && o[0])) : [];
  return { rev, rows: rev > q.since || mine.length ? changed_(u, p, Number(q.since) || 0, mine) : [], bad };
}); }
/** One picture, only from the app's own folder. */
function apiPhoto(text) { return answer_(text, q => {
  who_(q.t); const id = String(q.id); if (!/^[A-Za-z0-9_-]{10,80}$/.test(id)) return { err: 'NONE' };
  const f = DriveApp.getFileById(id), up = f.getParents(), dir = conf_('PHOTO_DIR'); let ours = false;
  while (up.hasNext()) if (up.next().getId() === dir) ours = true;
  if (!ours) return { err: 'NONE' };
  const blob = f.getBlob(), type = blob.getContentType(); if (!/^image\/(jpeg|png|webp)$/.test(type)) return { err: 'NONE' };
  return { url: 'data:' + type + ';base64,' + Utilities.base64Encode(blob.getBytes()) };
}); }

function answer_(text, f) {
  try { return JSON.stringify(f(JSON.parse(text))); }
  catch (e) { if (e && e.code) return JSON.stringify({ err: e.code, more: e.more }); console.error(e && e.stack || e); return JSON.stringify({ err: 'FAIL' }); }
}
const stop_ = code => { const e = new Error(code); e.code = code; throw e; };

/* ================= who is asking ================= */
const props_ = () => PropertiesService.getScriptProperties();
/** One setting made by setup(). Kept in the cache, because Google limits how often a free account may read settings in a day. */
let CONF_ = null;
function conf_(k) {
  if (!CONF_) { const c = CacheService.getScriptCache(), had = c.get('conf'); if (had) CONF_ = JSON.parse(had); else { const P = props_(), o = {}; ['SHEET_ID', 'TABS', 'PHOTO_DIR', 'SECRET', 'START', 'ROLES'].forEach(x => { o[x] = P.getProperty(x); }); CONF_ = o; if (o.SHEET_ID) c.put('conf', JSON.stringify(o), 21600); } }
  return CONF_[k];
}
const sign_ = (u, exp) => Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(u.id + '|' + exp + '|' + u.code, conf_('SECRET'), Utilities.Charset.UTF_8));
const token_ = u => { const exp = Date.now() + SIGN_IN_HOURS * 36e5; return u.id + '.' + exp + '.' + sign_(u, exp); };
/** The person behind a sign-in. Changing their code, or switching them off in the Sheet, ends it. */
function who_(t) {
  const [id, exp, sig] = String(t || '').split('.'), u = users_().find(x => x.id === id && x.on);
  if (!u || !(Number(exp) > Date.now()) || sig !== sign_(u, exp)) stop_('AUTH');
  return u;
}
const places_ = u => u.place === 'all' || RANKS[u.lv] >= RANKS.area ? PLACES : [u.place];
/** People who may sign in. Kept for a minute so that busy moments do not reread the Sheet. */
function users_() {
  const cache = CacheService.getScriptCache(), had = cache.get('users'); if (had) return JSON.parse(had);
  const U = table_('users').filter(u => u.lv && u.place).map(u => ({ id: u.id, code: u.code, lv: u.lv, place: u.place, on: u.on !== '0', n: names_(u) }));
  cache.put('users', JSON.stringify(U), 60); return U;
}

/* ================= lists kept by hand in the Sheet ================= */
const book_ = () => SpreadsheetApp.openById(conf_('SHEET_ID'));
/** Tabs are found by their number, so renaming one does no harm. */
function tab_(k, ss) { const id = JSON.parse(conf_('TABS'))[k], sh = (ss || book_()).getSheets().find(s => s.getSheetId() === id); if (!sh) throw new Error('Tab missing: ' + k); return sh; }
const label_ = (c, v) => (PICK[c].find(x => x[0] === v) || ['', ''])[1];
const choice_ = (c, s) => (PICK[c].find(x => x[1] === s || x[0] === s) || [''])[0];
const names_ = r => { const any = r.th || r.lo || r.en; return [r.th || any, r.lo || any, r.en || any]; };
const three_ = s => { const a = String(s).split('|').map(x => x.trim()); return [a[0], a[1] || a[0], a[2] || a[0]]; };
const number_ = s => Number(String(s).replace(/[,\s]/g, '')) || 0;
/** Rows of a list tab. Rows typed without an id are given one. */
function table_(k) {
  const T = TABS[k], sh = tab_(k), last = sh.getLastRow(); if (last < 2) return [];
  const idCol = T.cols.indexOf('id'), R = sh.getRange(2, 1, last - 1, T.cols.length).getDisplayValues(), out = [];
  R.forEach((v, i) => {
    const r = {}; T.cols.forEach((c, n) => { const s = String(v[n]).trim(); r[c] = PICK[c] ? choice_(c, s) : s; });
    if (!(r.th || r.lo || r.en || r.room)) return;
    if (idCol >= 0 && !/^[a-z0-9_]{1,30}$/.test(r.id)) { r.id = k[0] + Utilities.getUuid().replace(/-/g, '').slice(0, 9); sh.getRange(i + 2, idCol + 1).setValue(r.id); }
    out.push(r);
  });
  return out;
}
function config_() {
  return {
    users: users_().map(u => ({ id: u.id, lv: u.lv, n: u.n })),
    staff: table_('staff').filter(s => s.dept).map(s => ({ id: s.id, d: s.dept, place: s.place || 'all', n: names_(s), head: s.head === '1', on: s.on !== '0' })),
    stock: table_('stock').map(s => ({ k: s.id, n: names_(s), u: three_(s.unit), min: number_(s.min), par: number_(s.par), price: number_(s.price), d: s.dept, sup: three_(s.sup), place: s.place || 'all', on: s.on !== '0' })),
    rooms: table_('rooms').filter(r => r.on !== '0').map(r => [r.place || 'all', r.room]),
  };
}

/* ================= saved records ================= */
const day_ = back => Utilities.formatDate(new Date(Date.now() - (back || 0) * 864e5), TZ, 'yyyy-MM-dd');
const rev_ = p => { const c = CacheService.getScriptCache(), had = c.get('rev_' + p); if (had) return Number(had); const n = Number(props_().getProperty('rev_' + p)) || 0; c.put('rev_' + p, String(n), 21600); return n; };
const kindOf_ = key => key.slice(0, key.indexOf('/'));
function load_(u) {
  const ss = book_(), data = {};
  places_(u).forEach(p => {
    const rev = rev_(p), sh = tab_(p, ss), last = sh.getLastRow(), rows = last < 2 ? [] : sh.getRange(2, 1, last - 1, DATA_HEAD.length).getValues(), cuts = {};
    data[p] = { rev, rows: rows.filter(r => { if (r[9] || r[2] === '') return false; const k = kindOf_(String(r[0])), d = String(r[3]); return !d || r[6] === 'open' || d >= (cuts[k] = cuts[k] || day_(LOAD_DAYS[k] || 45)); }).map(r => [String(r[0]), seen_(u, String(r[0]), String(r[2]))]) };
    if (rows.length > 6000) { try { archive_(p); } catch (e) { console.error(e); } }
  });
  return { user: { id: u.id, lv: u.lv }, cfg: config_(), start: conf_('START'), now: Date.now(), data };
}
/** The hotel's own note on a document goes only to those who may open that document. The levels are the ones in lvSee(), js/docs-view.js. */
const seen_ = (u, k, v) => {
  if (k.slice(0, 5) !== 'docs/') return v; const d = parse_(v) || {}, a = d.acc || 'sup', hr = HRC.isHr(u.lv);
  return (a === 'hr' ? hr : a === 'fin' ? FINC.isFin(u.lv) : RANKS[u.lv] >= (RANKS[a] || 4) || hr && a === 'mgr') && (!d.arch || u.lv === 'owner') || !d.note ? v : JSON.stringify(Object.assign({}, d, { note: '' }));
};
/** Rows changed after `since`, plus the current state of the ones just sent, refused or not. */
function changed_(u, p, since, also) {
  const sh = tab_(p), last = sh.getLastRow(); if (last < 2) return also.map(k => [k, null]);
  const kr = sh.getRange(2, 1, last - 1, 2).getValues(), want = [], seen = {};
  kr.forEach((r, i) => { if (Number(r[1]) > since || also.includes(String(r[0]))) want.push(i); });
  const out = [];
  if (want.length) { const a = want[0], b = want[want.length - 1], R = sh.getRange(a + 2, 1, b - a + 1, DATA_HEAD.length).getValues(); want.forEach(i => { const r = R[i - a]; seen[r[0]] = 1; out.push([String(r[0]), r[9] || r[2] === '' ? null : seen_(u, String(r[0]), String(r[2]))]); }); }
  also.forEach(k => { if (!seen[k]) out.push([k, null]); });
  return out;
}

/** Whether this person may make this change. `next` is the record after it. */
function allowed_(u, kind, cur, op, next, key, look) {
  const lv = RANKS[u.lv], hr = HRC.isHr(u.lv); if (u.lv === 'hr' ? !HR_WRITES.includes(kind) : u.lv === 'acc' ? !FIN_WRITES.includes(kind) : lv < (LEVEL_TO_WRITE[kind] || 1)) return false;
  /* A manager plans ahead and asks; HR or the owner approves. Changing an approved day takes its approval away first. */
  if (kind === 'sched' && !hr) return !!next && key.slice(6) >= day_(0) && !look('pub/' + key.slice(6));
  if (kind === 'pub' && !hr) return !next && key.slice(4) > day_(0);
  if (kind === 'appr') { if (!next || !hr && next.st !== 'sent' && next.st !== 'open') return false; if (next.st === 'ok') next.ok = u.id; return true; }
  /* Accounting writes the notes of its own documents. Who may open them stays with the owner. */
  if (kind === 'docs' && u.lv === 'acc') return /^docs\/fin\d\d$/.test(key) && !!next && ((cur || {}).acc || 'fin') === 'fin' && next.acc === 'fin' && !next.arch === !(cur || {}).arch;
  if (kind === 'log') return !cur && !!next;
  if (kind === 'subs' && lv < 2) return String((next || cur).d) >= day_(3);
  if (kind === 'fb') return !!next && (!cur || cur.st === next.st || lv >= 3);
  if (kind === 'audits') {
    if (!next) return false;
    const need = { submitted: 1, returned: 2, approved: 2, hq: 3 }[next.st]; if (!need || lv < need) return false;
    return !cur || lv >= 2 || cur.st === 'returned';
  }
  return true;
}
/** Applies one batch and returns the keys that were refused. The same batch sent twice counts once. */
function write_(u, p, b) {
  const cache = CacheService.getScriptCache(), mark = 'b_' + String(b.id).replace(/[^a-z0-9]/gi, '').slice(0, 40), bad = [];
  const ops = b.ops.slice(0, 400).filter(o => { const ok = Array.isArray(o) && KEY_OK.test(o[0]) && o[1] && typeof o[1] === 'object'; if (!ok && Array.isArray(o)) bad.push(String(o[0])); return ok; });
  if (cache.get(mark)) return [];
  const pics = {}; ops.forEach(o => { o[1] = savePictures_(o[1], p, pics); });
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    if (cache.get(mark)) return [];
    const sh = tab_(p), last = sh.getLastRow(), at = {}, rev = (Number(props_().getProperty('rev_' + p)) || 0) + 1, stamp = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss'), fresh = [];
    if (last > 1) sh.getRange(2, 1, last - 1, 1).getValues().forEach((r, i) => { at[r[0]] = i + 2; });
    const look = k => { const row = at[k], o = row > 0 ? sh.getRange(row, 1, 1, DATA_HEAD.length).getValues()[0] : row ? fresh[-row - 1] : null; return o && !o[9] && o[2] !== '' ? parse_(o[2]) : null; };
    ops.slice().sort((a, b) => /^pub/.test(b[0]) - /^pub/.test(a[0])).forEach(([key, op]) => {
      const kind = kindOf_(key), row = at[key], old = row > 0 ? sh.getRange(row, 1, 1, DATA_HEAD.length).getValues()[0] : row ? fresh[-row - 1] : null, cur = old && !old[9] && old[2] !== '' ? parse_(old[2]) : null;
      if (cur == null && !('v' in op || 'n' in op)) { if (!op.x) bad.push(key); return; }
      if (op.p && 'by' in op.p) op.p.by = u.id;
      const next = applyOp(cur, op);
      if (cur == null && isObj(next)) { if (kind === 'log') next.u = u.id; else if ('by' in next) next.by = u.id; }
      const fine = allowed_(u, kind, cur, op, next, key, look), text = next == null ? '' : JSON.stringify(next);
      if (text.length > 45000 || !fine) { bad.push(key); return; }
      const val = next == null ? cur : next, line = [key, String(rev), next == null ? String(old[2]) : text, dateOf_(key, val), KIND_TH[kind] + (kind === 'subs' && START_DATA.forms[val.f] ? ': ' + START_DATA.forms[val.f] : ''), word_(isObj(val) && (val.by || val.u)), word_(isObj(val) && val.st), stamp, u.id, next == null ? '1' : ''];
      if (row > 0) sh.getRange(row, 1, 1, line.length).setValues([line]); else if (row) fresh[-row - 1] = line; else { fresh.push(line); at[key] = -fresh.length; }
    });
    if (fresh.length) { const max = sh.getMaxRows(); if (last + fresh.length > max) sh.insertRowsAfter(max, Math.max(500, fresh.length)); sh.getRange(last + 1, 1, fresh.length, DATA_HEAD.length).setValues(fresh); }
    SpreadsheetApp.flush();
    props_().setProperty('rev_' + p, String(rev)); cache.put('rev_' + p, String(rev), 21600); cache.put(mark, '1', 21600);
  } finally { lock.releaseLock(); }
  return bad;
}
const parse_ = s => { try { return JSON.parse(String(s)); } catch (e) { return null; } };
const word_ = s => /^[a-z0-9_]{1,30}$/.test(s) ? s : '';
const dateOf_ = (key, v) => { const m = /\/(\d{4}-\d\d-\d\d)$/.exec(key), h = /^(?:att|slip|pay)\/(\d{4}-\d\d)_/.exec(key) || /^(?:bud|close)\/[a-z]+_(\d{4}-\d\d)$/.exec(key); if (m) return m[1]; if (h) return h[1] + '-01'; if (key.startsWith('leave/')) return String(v.from); if (/^(emp|set)\//.test(key)) return ''; const s = isObj(v) ? String(v.d || '') : '', d = /^\d{4}-\d\d-\d\d/; return d.test(s) ? s.slice(0, 10) : isObj(v) && d.test(String(v.at || v.to || '')) ? String(v.at || v.to).slice(0, 10) : ''; };
/** Moves pictures out of a record into the Drive folder and leaves "drive:<id>" in their place. */
function savePictures_(x, p, done) {
  if (typeof x === 'string') {
    if (!x.startsWith('data:')) return x;
    if (done[x]) return done[x];
    const m = /^data:(image\/(jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(x); if (!m || x.length > 3e6) return '';
    const f = DriveApp.getFolderById(conf_('PHOTO_DIR')).createFile(Utilities.newBlob(Utilities.base64Decode(m[3]), m[1], p + ' ' + Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HHmmss') + '.' + m[2].replace('jpeg', 'jpg')));
    return (done[x] = 'drive:' + f.getId());
  }
  if (Array.isArray(x)) return x.map(y => savePictures_(y, p, done)).filter((y, i) => y !== '' || x[i] === '');
  if (isObj(x)) { const o = {}; Object.keys(x).forEach(k => { o[k] = savePictures_(x[k], p, done); }); return o; }
  return x;
}
/** Moves finished rows older than 200 days to a second tab, so that the app stays quick. Copies first, then removes. */
function archive_(p, may) {
  const lock = LockService.getScriptLock(); if (!lock.tryLock(1000)) return;
  try {
    const ss = book_(), sh = tab_(p, ss), name = p + ' เก่า', to = ss.getSheetByName(name) || dataTab_(ss, name), n = DATA_HEAD.length, cut = day_(210), R = sh.getRange(2, 1, sh.getLastRow() - 1, n).getValues(), go = [];
    R.forEach((r, i) => { if (r[3] && String(r[3]) < cut && r[6] !== 'open' && go.length < 3000 && (!may || may(String(r[0])))) go.push(i); });
    if (!go.length) return;
    const last = to.getLastRow(), max = to.getMaxRows(); if (last + go.length > max) to.insertRowsAfter(max, go.length + 500);
    to.getRange(last + 1, 1, go.length, n).setValues(go.map(i => R[i])); SpreadsheetApp.flush();
    for (let e = go.length - 1; e >= 0;) { let s = e; while (s > 0 && go[s - 1] === go[s] - 1) s--; sh.deleteRows(go[s] + 2, e - s + 1); e = s - 1; }
  } finally { lock.releaseLock(); }
}

/* ================= people: files, clocking, leave, overtime, pay =================
   Kept in a tab of its own, which is never part of load_(). The rules are in js/hr-core.js. */
function apiHr(text) { return answer_(text, q => {
  hrReady_(); const w = hrWho_(q.t), read = q.a === 'load'; if (w.type === 'user' && w.acc) return { err: 'DENIED' };
  if (read && w.type === 'user' && q.since != null && Number(q.since) === rev_('hr')) return { same: 1, rev: rev_('hr') };
  if (q.a === 'kiosk') { const p = String(q.p); if (w.type !== 'user' || !w.hr) return { err: 'DENIED' }; if (!w.places.includes(p)) return { err: 'PLACE' }; return { t: hrToken_('k-' + p, KIOSK_DAYS) }; }
  if (read) { const B = hrBox_(), out = Object.assign({ rev: rev_('hr') }, HRC.api(q, w, B)); if (B.rows > 2500) { try { archive_('hr', k => /^(att|ot)\//.test(k)); } catch (e) { console.error(e); } } return out; }
  const pics = {}; if (Array.isArray(q.ops)) q.ops = savePictures_(q.ops.slice(0, 200), 'hr', pics); if (q.ph) q.ph = savePictures_(String(q.ph), 'hr', pics);
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try { const B = hrBox_(), out = HRC.api(q, w, B); B.save(w.id || 'kiosk'); if (q.a === 'staff') out.cfg = config_(); out.rev = rev_('hr'); return out; } finally { lock.releaseLock(); }
}); }
/** Makes the tab the first time. Works on a Sheet that was set up before this part existed. */
const hrReady_ = () => ownTab_('hr', () => ({ from: day_(0) }));
/** A private tab, made the first time it is needed. `first` is the first saved rule in it. */
function ownTab_(name, first) {
  if (JSON.parse(conf_('TABS'))[name]) return;
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    const P = props_(), ids = JSON.parse(P.getProperty('TABS'));
    if (!ids[name]) {
      const ss = book_(); let sh = ss.getSheetByName(name);
      if (!sh) { sh = dataTab_(ss, name); sh.getRange(2, 1, 1, DATA_HEAD.length).setValues([['set/main', '1', JSON.stringify(first()), '', KIND_TH[name + '_set'] || KIND_TH.set, '', '', '', '', '']]); }
      ids[name] = sh.getSheetId(); P.setProperties({ TABS: JSON.stringify(ids), ['rev_' + name]: '1' });
    }
    CacheService.getScriptCache().remove('conf'); CONF_ = null;
  } finally { lock.releaseLock(); }
}
const hrPeople_ = () => table_('staff').filter(s => s.dept).map(s => ({ id: s.id, d: s.dept, place: s.place || 'all', n: names_(s), head: s.head === '1', on: s.on !== '0' }));
/** Codes of people who work here now, and the number that cancels old clock devices. */
function hrKeys_() {
  const cache = CacheService.getScriptCache(), had = cache.get('hrk'); if (had) return JSON.parse(had);
  const B = hrBox_(), c = {}, now = day_(0); hrPeople_().forEach(s => { const e = B.get('emp/' + s.id); if (s.on && e && e.code && !(e.end && e.end < now)) c[s.id] = e.code; });
  const K = { c, kv: (B.get('set/main') || {}).kv || {} }; cache.put('hrk', JSON.stringify(K), 60); return K;
}
const hrSecret_ = id => { const K = hrKeys_(), x = id.slice(2); return id[0] === 'k' ? (PLACES.includes(x) ? 'k' + (K.kv[x] || 0) : '') : K.c[x] || ''; };
const hrToken_ = (id, days) => { const exp = Date.now() + days * 864e5; return id + '.' + exp + '.' + sign_({ id, code: hrSecret_(id) }, exp); };
/** Someone with an app code, a person on their own phone, or the house clock device. */
function hrWho_(t) {
  const [id, exp, sig] = String(t || '').split('.'); if (!/^[sk]-[a-z0-9_]{1,30}$/.test(id)) { const u = who_(t); return { type: 'user', id: u.id, hr: HRC.isHr(u.lv), acc: u.lv === 'acc', lv: RANKS[u.lv], places: places_(u) }; }
  const code = hrSecret_(id), x = id.slice(2); if (!code || !(Number(exp) > Date.now()) || sig !== sign_({ id, code }, exp)) stop_('AUTH');
  if (id[0] === 'k') return { type: 'kiosk', p: x };
  const s = hrPeople_().find(y => y.id === x); return { type: 'staff', id: x, p: s.place === 'all' ? PLACES[0] : s.place };
}
function hrSignIn_(code) {
  if (!JSON.parse(conf_('TABS')).hr) return null; const C = hrKeys_().c, id = Object.keys(C).find(k => C[k] === code); if (!id) return null;
  return { t: hrToken_('s-' + id, STAFF_DAYS), staff: 1 };
}
/** What js/hr-core.js and js/fin-core.js read and write, each in its own tab. Changes wait in memory until save(). */
function hrBox_(name) {
  name = name || 'hr'; const sh = tab_(name), n = DATA_HEAD.length, last = sh.getLastRow(), R = last < 2 ? [] : sh.getRange(2, 1, last - 1, n).getValues(), at = {}, val = {}, put = {}, cache = CacheService.getScriptCache(); R.forEach((r, i) => { at[r[0]] = i; });
  const B = {
    rows: R.length,
    get: k => { if (!(k in val)) { const r = R[at[k]]; val[k] = r && !r[9] && r[2] !== '' ? parse_(r[2]) : null; } return val[k]; },
    all: () => Object.keys(at).map(k => [k, B.get(k)]).filter(x => x[1] != null),
    put: l => l.forEach(([k, v]) => { val[k] = v; put[k] = 1; }),
    staff: hrPeople_,
    sched: (p, days) => {
      const s = tab_(p), z = s.getLastRow(), out = { sched: {}, pub: {}, docs: {} }; if (z < 2) return out; const take = (k, v) => { const m = /^(sched|pub|docs)\/(.+)$/.exec(k), x = m && !v[9] && v[2] !== '' ? parse_(v[2]) : null; if (x) out[m[1]][m[2]] = x; };
      if (!days) { s.getRange(2, 1, z - 1, n).getValues().forEach(v => take(String(v[0]), v)); return out; }
      s.getRange(2, 1, z - 1, 1).getValues().forEach((v, i) => { if (days.some(d => v[0] === 'sched/' + d)) take(String(v[0]), s.getRange(i + 2, 1, 1, n).getValues()[0]); }); return out;
    },
    now: (() => { const s = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'); return { d: s.slice(0, 10), m: Number(s.slice(11, 13)) * 60 + Number(s.slice(14)), s }; })(),
    newCode: () => { const used = users_().map(u => u.code).concat(B.all().map(x => x[1].code)); let c; do { c = String(10000000 + parseInt(Utilities.getUuid().replace(/-/g, '').slice(0, 10), 16) % 90000000); } while (used.includes(c)); return c; },
    /* Wrong numbers on the house device: 1 counts one, -1 clears, nothing asks whether the person must wait. */
    miss: (id, x) => { const k = 'p_' + id, c = Number(cache.get(k)) || 0; if (x < 0) cache.remove(k); else if (x) cache.put(k, String(c + 1), 900); return c >= 6; },
    putStaff: x => {
      const T = TABS.staff, s = tab_('staff'), z = s.getLastRow(), ids = z < 2 ? [] : s.getRange(2, T.cols.indexOf('id') + 1, z - 1, 1).getValues().map(v => String(v[0])), id = x.id || 's' + Utilities.getUuid().replace(/-/g, '').slice(0, 9), r = { th: x.n[0], lo: x.n[1], en: x.n[2], dept: x.d, place: x.place, head: x.head ? '1' : '0', on: x.on ? '1' : '0', id };
      if (!label_('dept', x.d)) stop_('BAD'); const row = ids.includes(id) ? ids.indexOf(id) + 2 : z + 1; if (row > s.getMaxRows()) s.insertRowsAfter(s.getMaxRows(), 100);
      s.getRange(row, 1, 1, T.cols.length).setValues([T.cols.map(c => PICK[c] ? label_(c, r[c]) : r[c])]); cache.remove('hrk'); return id;
    },
    save: by => {
      const keys = Object.keys(put); if (!keys.length) return; const P = props_(), rev = (Number(P.getProperty('rev_' + name)) || 0) + 1, stamp = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss'), fresh = [];
      const lines = keys.map(k => { const v = val[k], old = R[at[k]], text = v == null ? '' : JSON.stringify(v); if (text.length > 45000) stop_('LONG'); return [k, String(rev), v == null ? String(old ? old[2] : '') : text, v == null ? '' : dateOf_(k, v), KIND_TH[name + '_' + kindOf_(k)] || KIND_TH[kindOf_(k)], word_(v && v.by), word_(v && v.st), stamp, word_(by), v == null ? '1' : '']; });
      lines.forEach(l => { if (l[0] in at) sh.getRange(at[l[0]] + 2, 1, 1, n).setValues([l]); else fresh.push(l); });
      if (fresh.length) { const max = sh.getMaxRows(); if (last + fresh.length > max) sh.insertRowsAfter(max, Math.max(500, fresh.length)); sh.getRange(last + 1, 1, fresh.length, n).setValues(fresh); }
      SpreadsheetApp.flush(); P.setProperty('rev_' + name, String(rev)); cache.put('rev_' + name, String(rev), 21600); if (name === 'hr' && keys.some(k => /^(emp|set)\//.test(k))) cache.remove('hrk');
    },
  };
  return B;
}

/* ================= accounting: income, expenses, cash, bills, approvals, checklists =================
   Kept in a tab of its own, which is never part of load_(). The rules are in js/fin-core.js. */
function apiFin(text) { return answer_(text, q => {
  const u = who_(q.t), w = { id: u.id, fin: FINC.isFin(u.lv), lv: RANKS[u.lv], places: places_(u) }; if (!FINC.rights(w).see) return { err: 'DENIED' };
  ownTab_('fin', () => ({})); if (q.a !== 'save') { if (q.a === 'load' && q.since != null && Number(q.since) === rev_('fin')) return { same: 1, rev: rev_('fin') }; return Object.assign({ rev: rev_('fin') }, FINC.api(q, w, hrBox_('fin'))); }
  if (Array.isArray(q.ops) && w.fin) q.ops = savePictures_(q.ops.slice(0, 200), 'fin', {});
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try { const B = hrBox_('fin'), out = FINC.api(q, w, B); B.save(w.id); out.rev = rev_('fin'); return out; } finally { lock.releaseLock(); }
}); }
