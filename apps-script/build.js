/* Makes the one file that is pasted into the Google Apps Script editor, from the same source as the plain page:
     apps-script/Code.gs = src/server.gs + js/merge.js + js/hr-core.js + js/fin-core.js + the starting lists + the whole page as text
   and a short version for a phone, where pasting a long file is hard:
     apps-script/Short.gs fetches the same code from apps-script/parts once and keeps it in Drive. The parts are named
     after their fingerprint, and Short.gs runs nothing else. Keep old parts: installed copies may still ask for them.
   Run: node apps-script/build.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');

/* Starting lists: job titles instead of people's names, to be typed over in the Sheet. */
const D = vm.runInNewContext(read('js/data.js') + ';({ PK, DEPT, DKEYS, FORMS, STAFF, STOCK, PROPS, POS, HEAD })', {});
const dept = (k, p) => { const x = D.DEPT[k][1]; return Array.isArray(x) ? x : x[p]; };
const staff = D.PK.flatMap(p => { const n = {}; return D.STAFF[p].map(s => { const d = dept(s.d, p), i = n[s.d] = (n[s.d] || 0) + (s.head ? 0 : 1); return { id: s.id, d: s.d, place: p, head: s.head, n: s.head ? ['หัวหน้า' + d[0], 'ຫົວໜ້າ' + d[1], d[2] + ' head'] : D.POS[s.d].map(x => x + ' ' + i) }; }); });
const START = {
  dept: Object.keys(D.DEPT).map(k => [k, k === 'fb' ? 'คาเฟ่ ห้องอาหาร และบาร์' : dept(k)[0]]),
  users: [
    { id: 'u1', lv: 'owner', place: 'all', n: ['เจ้าของ', 'ເຈົ້າຂອງ', 'Owner'] }, { id: 'u2', lv: 'area', place: 'all', n: ['ผู้จัดการพื้นที่', 'ຜູ້ຈັດການເຂດ', 'Area manager'] },
    { id: 'u3', lv: 'mgr', place: 'davoni', n: ['ผู้จัดการ Davoni', 'ຜູ້ຈັດການ Davoni', 'Davoni manager'] }, { id: 'u4', lv: 'mgr', place: 'namkhan', n: ['ผู้จัดการ Namkhan', 'ຜູ້ຈັດການ Namkhan', 'Namkhan manager'] },
    { id: 'u5', lv: 'sup', place: 'davoni', n: ['หัวหน้าแผนก Davoni', 'ຫົວໜ້າພະແນກ Davoni', 'Davoni supervisor'] }, { id: 'u6', lv: 'sup', place: 'namkhan', n: ['หัวหน้าแผนก Namkhan', 'ຫົວໜ້າພະແນກ Namkhan', 'Namkhan supervisor'] },
    { id: 'u7', lv: 'hr', place: 'all', n: ['ฝ่ายบุคคล', 'ຝ່າຍບຸກຄະລາກອນ', 'HR'] }, { id: 'u8', lv: 'acc', place: 'all', n: ['ฝ่ายบัญชีการเงิน', 'ຝ່າຍບັນຊີການເງິນ', 'Accounting'] },
  ],
  staff, stock: D.STOCK.map(({ k, u, min, par, price, d, sup, n, only }) => ({ k, u, min, par, price, d, sup, n, only })),
  rooms: D.PK.flatMap(p => D.PROPS[p].rooms.map(r => [p, r])),
  forms: Object.fromEntries(Object.entries(D.FORMS).map(([k, f]) => [k, f.n[0]])),
  readme: [
    'Davoni & Namkhan Workspace: ข้อมูลของแอป',
    'ชีตนี้มีรหัสเข้าใช้ของทุกคน อย่าแชร์ให้พนักงาน',
    'แท็บ "ผู้ใช้": คนที่เข้าแอปได้ เปลี่ยนรหัสได้ที่คอลัมน์แรก (อย่างน้อย 6 ตัว ห้ามซ้ำ) คนออกให้เปลี่ยนสถานะเป็น "ไม่ใช้"',
    'แท็บ "พนักงาน": รายชื่อที่ให้เลือกในแบบตรวจและตารางกะ ตอนนี้เป็นชื่อตำแหน่ง ให้พิมพ์ชื่อจริงทับ คนออกให้เปลี่ยนสถานะเป็น "ไม่ใช้" อย่าลบแถว',
    'แท็บ "สต๊อก": รายการของ ขั้นต่ำ และราคา ตอนนี้เป็นตัวอย่าง ให้แก้เป็นของจริง ยอดคงเหลือเริ่มนับจากแบบตรวจนับสต๊อกในแอป',
    'แท็บ "ห้องพัก": เลขห้องของแต่ละแห่ง',
    'เพิ่มแถวใหม่ได้ต่อท้าย เว้นช่อง id ไว้ แอปจะใส่ให้เอง แก้แล้วให้เปิดหน้าแอปใหม่หนึ่งครั้ง',
    'แท็บ "davoni" และ "namkhan": ข้อมูลที่แอปบันทึก ดูและกรองได้ แต่ห้ามแก้หรือลบ',
  ],
};
const head = '/* Built by apps-script/build.js. Edit apps-script/src/server.gs and js/ instead of this file. */\n';
const code = head + read('apps-script/src/server.gs').replace(/^(const TZ = )/m, () => '/* Lists the Sheet starts with. After the first run, only the Sheet counts. */\nconst START_DATA = ' + JSON.stringify(START) + ';\nconst TZ = ') + '\n' + read('js/merge.js') + '\n' + read('js/hr-core.js') + '\n' + read('js/fin-core.js');

let page = read('index.html').replace(/<meta name="(claude:search|viewport|mobile-web-app-capable)"[^>]*>\n|<link rel="(icon|apple-touch-icon)"[^>]*>\n/g, '');
page = page.replace(/<link rel="stylesheet" href="(css\/[^"]+)">/g, (_m, f) => '<style>\n' + read(f) + '</style>').replace(/<script src="(js\/[^"]+)"><\/script>/g, (_m, f) => '<script>\n' + read(f) + '</script>');
/* Apps Script serves one HTML file, and "//" inside script text has been cut as a comment by its page service. */
const js = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('');
if (/(src|href)="(css|js|img)\//.test(page)) throw new Error('A file was not put inside the page');
if (js.includes('//') || /<\/?script/i.test(js)) throw new Error('Script text contains // or a script tag');
const all = code + '\n/* The page, one string for each line. */\nconst PAGE = [\n' + page.split('\n').map(x => JSON.stringify(x)).join(',\n') + '\n].join("\\n");\nconst page_ = () => PAGE;\n';
if (vm.runInNewContext(all + ';PAGE', {}) !== page) throw new Error('The page did not survive packing');
fs.writeFileSync(path.join(__dirname, 'Code.gs'), all);
/* Project settings. The web app runs as the owner, and visitors need no Google account because the app checks its own codes. */
fs.writeFileSync(path.join(__dirname, 'appsscript.json'), JSON.stringify({ timeZone: 'Asia/Vientiane', runtimeVersion: 'V8', exceptionLogging: 'STACKDRIVER', oauthScopes: ['https://www.googleapis.com/auth/spreadsheets', 'https://www.googleapis.com/auth/drive'], webapp: { executeAs: 'USER_DEPLOYING', access: 'ANYONE_ANONYMOUS' } }, null, 2) + '\n');
const sum = s => require('crypto').createHash('sha256').update(s, 'utf8').digest('base64').replace(/\+/g, '-').replace(/\//g, '_'), parts = path.join(__dirname, 'parts'), P = { server: code, page };
fs.mkdirSync(parts, { recursive: true }); Object.keys(P).forEach(k => fs.writeFileSync(path.join(parts, sum(P[k]).slice(0, 16) + '.txt'), P[k]));
const short = read('apps-script/src/short.gs').replace(/SUM_(\w+)/g, (_m, k) => sum(P[k])); fs.writeFileSync(path.join(__dirname, 'Short.gs'), short);
console.log('Short.gs', Buffer.byteLength(short), 'bytes');
console.log('Code.gs', Buffer.byteLength(all), 'bytes');
