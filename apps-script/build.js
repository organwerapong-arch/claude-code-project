/* Makes the two files that go into the Google Apps Script editor, from the same source as the plain page:
     apps-script/Code.gs     src/server.gs + js/merge.js + the starting lists
     apps-script/index.html  the page with its styles and scripts inside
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
const code = head + read('apps-script/src/server.gs').replace(/^(const TZ = )/m, () => '/* Lists the Sheet starts with. After the first run, only the Sheet counts. */\nconst START_DATA = ' + JSON.stringify(START) + ';\nconst TZ = ') + '\n' + read('js/merge.js');

let page = read('index.html').replace(/<meta name="(claude:search|viewport)"[^>]*>\n/g, '');
page = page.replace(/<link rel="stylesheet" href="(css\/[^"]+)">/g, (_m, f) => '<style>\n' + read(f) + '</style>').replace(/<script src="(js\/[^"]+)"><\/script>/g, (_m, f) => '<script>\n' + read(f) + '</script>');
/* Apps Script serves one HTML file, and "//" inside script text has been cut as a comment by its page service. */
const js = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('');
if (/(src|href)="(css|js)\//.test(page)) throw new Error('A file was not put inside the page');
if (js.includes('//') || /<\/?script/i.test(js)) throw new Error('Script text contains // or a script tag');
fs.writeFileSync(path.join(__dirname, 'Code.gs'), code); fs.writeFileSync(path.join(__dirname, 'index.html'), page);
console.log('Code.gs', code.length, 'index.html', page.length);
