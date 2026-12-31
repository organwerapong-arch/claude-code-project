/* Puts the app into a Google account from a computer, with Google's own tool (clasp). Needs Node.js 20 or newer.

     node apps-script/install.js name@gmail.com

   The browser opens once so that the owner can sign in and allow it. Running it again updates the same app and keeps its link.
   What is left for the owner is written at the end. Nothing private goes into the repository: the project's number is kept in
   apps-script/.install, which Git ignores, and the sign-in is kept by clasp in the home folder under the name "hotel". */
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const mail = String(process.argv[2] || '').trim().toLowerCase(), work = path.join(__dirname, '.install'), app = path.join(work, 'app'), info = path.join(work, 'info.json');
const say = x => console.log('\n' + x), stop = x => { console.error('\n' + x); process.exit(1); };
if (!/^[^\s@"'&|;<>()$`]+@[a-z0-9.-]+$/.test(mail)) stop('บอกบัญชีที่จะติดตั้งด้วย เช่น  node apps-script/install.js name@gmail.com');
if (+process.versions.node.split('.')[0] < 20) stop('ต้องใช้ Node.js 20 ขึ้นไป โหลดได้ที่ https://nodejs.org');

const tool = process.env.CLASP ? [process.execPath, process.env.CLASP] : ['npx', '--yes', '@google/clasp@3.4.1'];
/** Runs clasp in the work folder. With `show`, its text goes straight to the screen. */
function clasp(args, show) {
  const r = spawnSync(tool[0], [...tool.slice(1), '--user', 'hotel', ...args], { cwd: work, encoding: 'utf8', shell: process.platform === 'win32' && !process.env.CLASP, stdio: show ? 'inherit' : ['ignore', 'pipe', 'pipe'] });
  if (r.error) stop('เรียก clasp ไม่ได้: ' + r.error.message);
  return { ok: r.status === 0, out: r.stdout || '', all: (r.stdout || '') + (r.stderr || '') };
}
const json = r => { try { return JSON.parse(r.out.slice(r.out.indexOf('{'))); } catch (e) { return {}; } };
const must = (r, what) => {
  if (r.ok) return r;
  if (/Apps Script API/i.test(r.all)) stop('บัญชีนี้ยังไม่ได้เปิด Apps Script API\nเปิด https://script.google.com/home/usersettings ด้วยบัญชี ' + mail + ' เลื่อนสวิตช์เป็นเปิด รอหนึ่งนาที แล้วรันคำสั่งเดิมอีกครั้ง');
  return stop(what + ' ไม่สำเร็จ\n' + r.all.trim());
};
const who = () => String(json(clasp(['--json', 'show-authorized-user'])).email || '').toLowerCase();

fs.mkdirSync(app, { recursive: true });
let now = who();
if (now !== mail) { say('เบราว์เซอร์จะเปิดขึ้น เลือกบัญชี ' + mail + ' แล้วกดอนุญาต'); clasp(['login'], true); now = who(); }
if (now !== mail) stop('ยังไม่ได้เข้าสู่ระบบเป็น ' + mail + (now ? ' (ตอนนี้เป็น ' + now + ')' : '') + ' ยังไม่มีอะไรถูกสร้าง ลองรันอีกครั้ง');

let I = {}; try { I = JSON.parse(fs.readFileSync(info, 'utf8')); } catch (e) { /* first time */ }
if (I.mail && I.mail !== mail) stop('เครื่องนี้เคยติดตั้งไว้ในบัญชี ' + I.mail + ' ถ้าจะติดตั้งอีกบัญชี ให้ย้ายโฟลเดอร์ apps-script/.install ไปเก็บที่อื่นก่อน');
if (!fs.existsSync(path.join(work, '.clasp.json'))) { say('กำลังสร้างโปรเจ็กต์'); must(clasp(['create-script', '--type', 'standalone', '--title', 'Davoni-Namkhan-Workspace', '--rootDir', 'app']), 'สร้างโปรเจ็กต์'); }
const id = JSON.parse(fs.readFileSync(path.join(work, '.clasp.json'), 'utf8')).scriptId;
fs.writeFileSync(info, JSON.stringify(I = { ...I, mail, id }));
fs.readdirSync(app).forEach(f => fs.rmSync(path.join(app, f), { recursive: true })); ['Code.gs', 'appsscript.json'].forEach(f => fs.copyFileSync(path.join(__dirname, f), path.join(app, f)));
say('กำลังส่งโค้ด'); must(clasp(['push', '--force']), 'ส่งโค้ด');
say('กำลังเปิดใช้งาน'); const first = !I.deploy, d = json(must(clasp(['--json', 'create-deployment', '--description', 'web', ...(first ? [] : ['--deploymentId', I.deploy])]), 'เปิดใช้งาน'));
if (!d.deploymentId) stop('ไม่ได้รับลิงก์แอปจาก Google ดูที่ https://script.google.com/d/' + id + '/edit');
fs.writeFileSync(info, JSON.stringify({ ...I, deploy: d.deploymentId }));

say('โค้ดอยู่ในบัญชี ' + mail + ' แล้ว');
if (first) console.log(`
เหลือ 2 อย่างที่เจ้าของบัญชีต้องกดเอง
1. เปิด https://script.google.com/d/${id}/edit เลือกฟังก์ชัน setup กด Run แล้วกดอนุญาต
   เสร็จแล้วจะมีลิงก์ชีตในบันทึกด้านล่าง รหัสเข้าใช้อยู่ในแท็บ "ผู้ใช้"
2. เปิดแอปด้วยลิงก์นี้ แล้วใส่รหัส`);
console.log('\nลิงก์แอป: https://script.google.com/macros/s/' + d.deploymentId + '/exec');
