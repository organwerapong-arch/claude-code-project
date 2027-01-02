/* Davoni & Namkhan Workspace */
function setup() { return app_().setup(); }
function ownerCode() { app_().ownerCode(); }
function doGet() { return app_().doGet(); }
function apiLogin(x) { return app_().apiLogin(x); }
function apiLoad(x) { return app_().apiLoad(x); }
function apiSync(x) { return app_().apiSync(x); }
function apiPhoto(x) { return app_().apiPhoto(x); }
function apiHr(x) { return app_().apiHr(x); }
function apiFin(x) { return app_().apiFin(x); }

const FROM = 'https://raw.githubusercontent.com/organwerapong-arch/claude-code-project/main/apps-script/parts/';
const PARTS = { server: '_LqnImSuoPyQSJgE_0ZXUrsKpEHOys4tjzRqyYn-k-A=', page: 'LjxLEf2pr6v-kYg0b0aCJmWX4f-rhEo6Hwnk0If0KFA=' };
const sheets_ = () => SpreadsheetApp.create('');  /* never run: makes Google ask for Sheets too */
const good_ = (k, s) => Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8)) === PARTS[k];

/* One part of the app: from this Drive, or from GitHub the first time. Used only if its fingerprint is right.
   The server part waits in the cache in pieces, because one entry there holds 100 KB. */
function part_(k) {
  const C = CacheService.getScriptCache(), P = PropertiesService.getScriptProperties(), key = 'part_' + PARTS[k];
  let s = null; const n = k === 'server' ? Number(C.get(key)) : 0, had = []; for (let i = 0; i < n; i++) had.push(C.get(key + '_' + i));
  if (n && had.every(Boolean)) return had.join('');
  const id = P.getProperty(key);
  if (id) { try { s = DriveApp.getFileById(id).getBlob().getDataAsString('UTF-8'); } catch (e) { s = null; } }
  if (!s || !good_(k, s)) {
    s = UrlFetchApp.fetch(FROM + PARTS[k].slice(0, 16) + '.txt').getContentText('UTF-8');
    if (!good_(k, s)) throw new Error('The downloaded code is not the expected one: ' + k);
    if (!P.getProperty('APP_DIR')) P.setProperty('APP_DIR', DriveApp.createFolder('Davoni & Namkhan Workspace').getId());
    P.setProperty(key, DriveApp.getFolderById(P.getProperty('APP_DIR')).createFile('code-' + k + '.txt', s).getId());
  }
  if (k === 'server') { const a = s.match(/[\s\S]{1,30000}/g); a.forEach((x, i) => C.put(key + '_' + i, x, 21600)); C.put(key, String(a.length), 21600); }
  return s;
}
const app_ = () => new Function('page_', part_('server') + '\nreturn { setup, ownerCode, doGet, apiLogin, apiLoad, apiSync, apiPhoto, apiHr, apiFin };')(() => part_('page'));
