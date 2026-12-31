/* Built by apps-script/build.js. Edit apps-script/src/server.gs and js/ instead of this file. */
/**
 * Davoni & Namkhan Workspace: the Google side.
 * Checks access codes, keeps everything in one Google Sheet and keeps pictures in one Drive folder.
 *
 * Run setup() once from the editor. It makes the Sheet and the folder, and prints the Sheet's link in the log.
 * Functions whose name ends in _ cannot be called from the web page.
 */
/* Lists the Sheet starts with. After the first run, only the Sheet counts. */
const START_DATA = {"dept":[["fo","ฟรอนต์ออฟฟิศ"],["hk","แม่บ้านห้องพัก"],["kit","ครัว"],["fb","คาเฟ่ ห้องอาหาร และบาร์"],["eng","ช่างซ่อมบำรุง"],["sto","คลังสินค้า"],["pub","พื้นที่ส่วนกลางและ รปภ."],["pool","สระว่ายน้ำ"],["gar","สวนและริมน้ำ"],["spa","สปา"],["act","กิจกรรมและเรือ"]],"users":[{"id":"u1","lv":"owner","place":"all","n":["เจ้าของ","ເຈົ້າຂອງ","Owner"]},{"id":"u2","lv":"area","place":"all","n":["ผู้จัดการพื้นที่","ຜູ້ຈັດການເຂດ","Area manager"]},{"id":"u3","lv":"mgr","place":"davoni","n":["ผู้จัดการ Davoni","ຜູ້ຈັດການ Davoni","Davoni manager"]},{"id":"u4","lv":"mgr","place":"namkhan","n":["ผู้จัดการ Namkhan","ຜູ້ຈັດການ Namkhan","Namkhan manager"]},{"id":"u5","lv":"sup","place":"davoni","n":["หัวหน้าแผนก Davoni","ຫົວໜ້າພະແນກ Davoni","Davoni supervisor"]},{"id":"u6","lv":"sup","place":"namkhan","n":["หัวหน้าแผนก Namkhan","ຫົວໜ້າພະແນກ Namkhan","Namkhan supervisor"]}],"staff":[{"id":"d1","d":"fo","place":"davoni","head":true,"n":["หัวหน้าฟรอนต์ออฟฟิศ","ຫົວໜ້າພະແນກຕ້ອນຮັບ","Front office head"]},{"id":"d2","d":"fo","place":"davoni","head":false,"n":["พนักงานต้อนรับ 1","ພະນັກງານຕ້ອນຮັບ 1","Receptionist 1"]},{"id":"d3","d":"fo","place":"davoni","head":false,"n":["พนักงานต้อนรับ 2","ພະນັກງານຕ້ອນຮັບ 2","Receptionist 2"]},{"id":"d4","d":"hk","place":"davoni","head":true,"n":["หัวหน้าแม่บ้านห้องพัก","ຫົວໜ້າແມ່ບ້ານຫ້ອງພັກ","Housekeeping head"]},{"id":"d5","d":"hk","place":"davoni","head":false,"n":["แม่บ้าน 1","ແມ່ບ້ານ 1","Room attendant 1"]},{"id":"d6","d":"hk","place":"davoni","head":false,"n":["แม่บ้าน 2","ແມ່ບ້ານ 2","Room attendant 2"]},{"id":"d7","d":"kit","place":"davoni","head":true,"n":["หัวหน้าครัว","ຫົວໜ້າຄົວ","Kitchen head"]},{"id":"d8","d":"kit","place":"davoni","head":false,"n":["พ่อครัว 1","ພໍ່ຄົວ 1","Cook 1"]},{"id":"d9","d":"fb","place":"davoni","head":true,"n":["หัวหน้าคาเฟ่และบาร์","ຫົວໜ້າຄາເຟ່ ແລະ ບາ","Cafe and bar head"]},{"id":"d10","d":"fb","place":"davoni","head":false,"n":["พนักงานบริการ 1","ພະນັກງານບໍລິການ 1","Service staff 1"]},{"id":"d11","d":"fb","place":"davoni","head":false,"n":["พนักงานบริการ 2","ພະນັກງານບໍລິການ 2","Service staff 2"]},{"id":"d12","d":"eng","place":"davoni","head":true,"n":["หัวหน้าช่างซ่อมบำรุง","ຫົວໜ້າຊ່າງບຳລຸງຮັກສາ","Engineering head"]},{"id":"d13","d":"sto","place":"davoni","head":true,"n":["หัวหน้าคลังสินค้า","ຫົວໜ້າສາງສິນຄ້າ","Store head"]},{"id":"d14","d":"pub","place":"davoni","head":true,"n":["หัวหน้าพื้นที่ส่วนกลางและ รปภ.","ຫົວໜ້າພື້ນທີ່ສ່ວນກາງ ແລະ ຍາມ","Public areas and security head"]},{"id":"n1","d":"fo","place":"namkhan","head":true,"n":["หัวหน้าฟรอนต์ออฟฟิศ","ຫົວໜ້າພະແນກຕ້ອນຮັບ","Front office head"]},{"id":"n2","d":"fo","place":"namkhan","head":false,"n":["พนักงานต้อนรับ 1","ພະນັກງານຕ້ອນຮັບ 1","Receptionist 1"]},{"id":"n3","d":"hk","place":"namkhan","head":true,"n":["หัวหน้าแม่บ้านห้องพัก","ຫົວໜ້າແມ່ບ້ານຫ້ອງພັກ","Housekeeping head"]},{"id":"n4","d":"hk","place":"namkhan","head":false,"n":["แม่บ้าน 1","ແມ່ບ້ານ 1","Room attendant 1"]},{"id":"n5","d":"hk","place":"namkhan","head":false,"n":["แม่บ้าน 2","ແມ່ບ້ານ 2","Room attendant 2"]},{"id":"n6","d":"kit","place":"namkhan","head":true,"n":["หัวหน้าครัว","ຫົວໜ້າຄົວ","Kitchen head"]},{"id":"n7","d":"kit","place":"namkhan","head":false,"n":["พ่อครัว 1","ພໍ່ຄົວ 1","Cook 1"]},{"id":"n8","d":"fb","place":"namkhan","head":true,"n":["หัวหน้าห้องอาหารและบาร์","ຫົວໜ້າຮ້ານອາຫານ ແລະ ບາ","Restaurant and bar head"]},{"id":"n9","d":"fb","place":"namkhan","head":false,"n":["พนักงานบริการ 1","ພະນັກງານບໍລິການ 1","Service staff 1"]},{"id":"n10","d":"pool","place":"namkhan","head":true,"n":["หัวหน้าสระว่ายน้ำ","ຫົວໜ້າສະລອຍນ້ຳ","Pool head"]},{"id":"n11","d":"gar","place":"namkhan","head":true,"n":["หัวหน้าสวนและริมน้ำ","ຫົວໜ້າສວນ ແລະ ແຄມນ້ຳ","Garden and riverside head"]},{"id":"n12","d":"spa","place":"namkhan","head":true,"n":["หัวหน้าสปา","ຫົວໜ້າສະປາ","Spa head"]},{"id":"n13","d":"spa","place":"namkhan","head":false,"n":["พนักงานนวด 1","ພະນັກງານນວດ 1","Therapist 1"]},{"id":"n14","d":"act","place":"namkhan","head":true,"n":["หัวหน้ากิจกรรมและเรือ","ຫົວໜ້າກິດຈະກຳ ແລະ ເຮືອ","Activities and boats head"]},{"id":"n15","d":"eng","place":"namkhan","head":true,"n":["หัวหน้าช่างซ่อมบำรุง","ຫົວໜ້າຊ່າງບຳລຸງຮັກສາ","Engineering head"]},{"id":"n16","d":"sto","place":"namkhan","head":true,"n":["หัวหน้าคลังสินค้า","ຫົວໜ້າສາງສິນຄ້າ","Store head"]},{"id":"n17","d":"pub","place":"namkhan","head":true,"n":["หัวหน้าพื้นที่ส่วนกลางและ รปภ.","ຫົວໜ້າພື້ນທີ່ສ່ວນກາງ ແລະ ຍາມ","Public areas and security head"]}],"stock":[{"k":"eggs","u":["แผง","ແຜງ","tray"],"min":6,"par":14,"price":48000,"d":"kit","sup":["ตลาดเช้า","ຕະຫຼາດເຊົ້າ","Morning market"],"n":["ไข่ไก่","ໄຂ່ໄກ່","Eggs"]},{"k":"rice","u":["กก.","ກິໂລ","kg"],"min":20,"par":60,"price":16000,"d":"kit","sup":["ตลาดเช้า","ຕະຫຼາດເຊົ້າ","Morning market"],"n":["ข้าวสาร","ເຂົ້າສານ","Rice"]},{"k":"chick","u":["กก.","ກິໂລ","kg"],"min":8,"par":20,"price":52000,"d":"kit","sup":["ตลาดเช้า","ຕະຫຼາດເຊົ້າ","Morning market"],"n":["เนื้อไก่","ຊີ້ນໄກ່","Chicken"]},{"k":"oil","u":["ลิตร","ລິດ","litre"],"min":10,"par":30,"price":34000,"d":"kit","sup":["ตลาดเช้า","ຕະຫຼາດເຊົ້າ","Morning market"],"n":["น้ำมันพืช","ນ້ຳມັນພືດ","Cooking oil"]},{"k":"coffee","u":["กก.","ກິໂລ","kg"],"min":4,"par":12,"price":230000,"d":"fb","sup":["โรงคั่วกาแฟ","ໂຮງຂົ້ວກາເຟ","Coffee roaster"],"n":["เมล็ดกาแฟ","ເມັດກາເຟ","Coffee beans"]},{"k":"milk","u":["ลิตร","ລິດ","litre"],"min":12,"par":36,"price":27000,"d":"fb","sup":["ผู้ส่งเครื่องดื่ม","ຜູ້ສົ່ງເຄື່ອງດື່ມ","Drinks supplier"],"n":["นมสด","ນົມສົດ","Fresh milk"]},{"k":"beer","u":["ลัง","ແກັດ","crate"],"min":5,"par":15,"price":190000,"d":"fb","sup":["ผู้ส่งเครื่องดื่ม","ຜູ້ສົ່ງເຄື່ອງດື່ມ","Drinks supplier"],"n":["เบียร์","ເບຍ","Beer"]},{"k":"water","u":["แพ็ก","ແພັກ","pack"],"min":20,"par":60,"price":18000,"d":"hk","sup":["ผู้ส่งเครื่องดื่ม","ຜູ້ສົ່ງເຄື່ອງດື່ມ","Drinks supplier"],"n":["น้ำดื่มขวด","ນ້ຳດື່ມຂວດ","Bottled water"]},{"k":"soap","u":["ชิ้น","ອັນ","piece"],"min":80,"par":250,"price":3500,"d":"hk","sup":["ผู้ส่งของใช้โรงแรม","ຜູ້ສົ່ງເຄື່ອງໃຊ້ໂຮງແຮມ","Hotel supplies"],"n":["สบู่ก้อน","ສະບູກ້ອນ","Soap bars"]},{"k":"shamp","u":["ขวด","ຂວດ","bottle"],"min":60,"par":200,"price":5000,"d":"hk","sup":["ผู้ส่งของใช้โรงแรม","ຜູ້ສົ່ງເຄື່ອງໃຊ້ໂຮງແຮມ","Hotel supplies"],"n":["แชมพู","ແຊມພູ","Shampoo"]},{"k":"paper","u":["ม้วน","ມ້ວນ","roll"],"min":48,"par":144,"price":4500,"d":"hk","sup":["ผู้ส่งของใช้โรงแรม","ຜູ້ສົ່ງເຄື່ອງໃຊ້ໂຮງແຮມ","Hotel supplies"],"n":["กระดาษชำระ","ເຈ້ຍອະນາໄມ","Toilet paper"]},{"k":"towel","u":["ผืน","ຜືນ","piece"],"min":40,"par":90,"price":65000,"d":"hk","sup":["ผู้ส่งของใช้โรงแรม","ຜູ້ສົ່ງເຄື່ອງໃຊ້ໂຮງແຮມ","Hotel supplies"],"n":["ผ้าเช็ดตัว","ຜ້າເຊັດໂຕ","Bath towels"]},{"k":"bulb","u":["หลอด","ດອກ","piece"],"min":10,"par":30,"price":25000,"d":"eng","sup":["ร้านอุปกรณ์","ຮ້ານອຸປະກອນ","Hardware shop"],"n":["หลอดไฟ LED","ດອກໄຟ LED","LED bulbs"]},{"k":"chlor","u":["กก.","ກິໂລ","kg"],"min":10,"par":25,"price":42000,"d":"pool","sup":["ร้านอุปกรณ์","ຮ້ານອຸປະກອນ","Hardware shop"],"n":["คลอรีนผง","ຄລໍຣີນຜົງ","Pool chlorine"],"only":"namkhan"},{"k":"moil","u":["ขวด","ຂວດ","bottle"],"min":6,"par":18,"price":95000,"d":"spa","sup":["ผู้ส่งของใช้โรงแรม","ຜູ້ສົ່ງເຄື່ອງໃຊ້ໂຮງແຮມ","Hotel supplies"],"n":["น้ำมันนวด","ນ້ຳມັນນວດ","Massage oil"],"only":"namkhan"},{"k":"fuel","u":["ลิตร","ລິດ","litre"],"min":40,"par":120,"price":29000,"d":"act","sup":["ปั๊มน้ำมัน","ປ້ຳນ້ຳມັນ","Fuel station"],"n":["น้ำมันเรือ","ນ້ຳມັນເຮືອ","Boat fuel"],"only":"namkhan"}],"rooms":[["davoni","201"],["davoni","202"],["davoni","203"],["davoni","204"],["davoni","205"],["davoni","206"],["davoni","301"],["davoni","302"],["davoni","303"],["davoni","304"],["davoni","305"],["davoni","306"],["davoni","401"],["davoni","402"],["davoni","403"],["davoni","404"],["davoni","501"],["davoni","502"],["namkhan","R1"],["namkhan","R2"],["namkhan","R3"],["namkhan","R4"],["namkhan","R5"],["namkhan","R6"],["namkhan","G1"],["namkhan","G2"],["namkhan","G3"],["namkhan","G4"],["namkhan","V1"],["namkhan","V2"],["namkhan","V3"],["namkhan","V4"]],"forms":{"fo_am":"เปิดกะเช้าฟรอนต์","fo_na":"ปิดยอดกลางคืน","hk_cart":"เตรียมรถเข็นและผ้า","hk_rooms":"สถานะห้องพัก","kit_open":"เปิดครัวและอาหารเช้า","kit_am":"อุณหภูมิตู้แช่ครัว เช้า","kit_oil":"ตรวจน้ำมันทอด","kit_pm":"อุณหภูมิตู้แช่ครัว เย็น","kit_close":"หน้าที่ปิดครัว","fb_open":"เปิดห้องบริการและเคาน์เตอร์","fb_temp":"อุณหภูมิตู้เย็นบาร์","fb_close":"หน้าที่ปิดบาร์","eng_am":"ค่าระบบน้ำและไฟ","eng_safe":"ความปลอดภัยอาคาร","sto_count":"นับสต็อกประจำวัน","pub_wc":"ตรวจห้องน้ำส่วนกลางตามรอบ","pub_night":"เดินตรวจรักษาความปลอดภัย","pool_am":"คุณภาพน้ำสระ เช้า","pool_pm":"คุณภาพน้ำสระ บ่าย","pool_safe":"ความปลอดภัยสระ","gar_am":"สวนและทางเดินริมน้ำ","spa_open":"เปิดสปา","act_boat":"เรือและคายักก่อนออก"},"readme":["Davoni & Namkhan Workspace: ข้อมูลของแอป","ชีตนี้มีรหัสเข้าใช้ของทุกคน อย่าแชร์ให้พนักงาน","แท็บ \"ผู้ใช้\": คนที่เข้าแอปได้ เปลี่ยนรหัสได้ที่คอลัมน์แรก (อย่างน้อย 6 ตัว ห้ามซ้ำ) คนออกให้เปลี่ยนสถานะเป็น \"ไม่ใช้\"","แท็บ \"พนักงาน\": รายชื่อที่ให้เลือกในแบบตรวจและตารางกะ ตอนนี้เป็นชื่อตำแหน่ง ให้พิมพ์ชื่อจริงทับ คนออกให้เปลี่ยนสถานะเป็น \"ไม่ใช้\" อย่าลบแถว","แท็บ \"สต๊อก\": รายการของ ขั้นต่ำ และราคา ตอนนี้เป็นตัวอย่าง ให้แก้เป็นของจริง ยอดคงเหลือเริ่มนับจากแบบตรวจนับสต๊อกในแอป","แท็บ \"ห้องพัก\": เลขห้องของแต่ละแห่ง","เพิ่มแถวใหม่ได้ต่อท้าย เว้นช่อง id ไว้ แอปจะใส่ให้เอง แก้แล้วให้เปิดหน้าแอปใหม่หนึ่งครั้ง","แท็บ \"davoni\" และ \"namkhan\": ข้อมูลที่แอปบันทึก ดูและกรองได้ แต่ห้ามแก้หรือลบ"]};
const TZ = 'Asia/Vientiane';
const APP_NAME = 'Davoni & Namkhan Workspace';
const SIGN_IN_HOURS = 16;
const PLACES = ['davoni', 'namkhan'];
const RANKS = { sup: 1, mgr: 2, area: 3, owner: 4 };

/* Choices shown in the Sheet, and what the app calls them. */
const PICK = {
  lv: [['owner', 'เจ้าของ'], ['area', 'ผู้จัดการพื้นที่'], ['mgr', 'ผู้จัดการ'], ['sup', 'หัวหน้าแผนก']],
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
const KIND_TH = { subs: 'แบบตรวจ', alerts: 'ค่าผิดปกติ', repairs: 'แจ้งซ่อม', hand: 'ส่งต่อกะ', notices: 'ประกาศ', audits: 'ประเมิน SOP', reqs: 'เบิกของ', fb: 'แจ้งปัญหาแอป', log: 'การใช้งาน', stock: 'ยอดสต๊อก', ordered: 'สั่งซื้อแล้ว', sched: 'ตารางกะ', pub: 'ประกาศตารางกะ', docs: 'ตั้งค่าเอกสาร', rev: 'ตรวจห้องน้ำแล้ว' };
/* How many days of each kind the page loads (45 when not listed). Older rows stay in the Sheet. */
const LOAD_DAYS = { audits: 200, fb: 200, repairs: 200, alerts: 60 };
const KEY_OK = /^(?:(?:subs|alerts|repairs|hand|notices|audits|reqs|fb|log)\/[a-z0-9]{6,24}|(?:stock|ordered|docs)\/[a-z0-9_]{1,30}|(?:sched|pub|rev)\/\d{4}-\d\d-\d\d)$/;
const LEVEL_TO_WRITE = { notices: 2, sched: 2, pub: 2, rev: 2, docs: 4 };

/* ================= the page ================= */
function doGet() {
  if (!props_().getProperty('SHEET_ID')) setup();
  return HtmlService.createHtmlOutputFromFile('index').setTitle(APP_NAME).addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/* ================= first run ================= */
/** Makes the Sheet, the picture folder and the first access codes. Running it again changes nothing. */
function setup() {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const P = props_(); let id = P.getProperty('SHEET_ID');
    if (!id) {
      const dir = DriveApp.createFolder(APP_NAME), pics = dir.createFolder('รูปถ่าย'), ss = SpreadsheetApp.create(APP_NAME + ' (ข้อมูล)');
      id = ss.getId(); DriveApp.getFileById(id).moveTo(dir); ss.setSpreadsheetTimeZone(TZ);
      const ids = build_(ss);
      P.setProperties({ TABS: JSON.stringify(ids), PHOTO_DIR: pics.getId(), SECRET: Utilities.getUuid() + Utilities.getUuid(), START: Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm') });
      SpreadsheetApp.flush(); P.setProperty('SHEET_ID', id);
    }
    console.log('เสร็จแล้ว รหัสเข้าใช้อยู่ในแท็บ "' + TABS.users.name + '" ของชีตนี้: https://docs.google.com/spreadsheets/d/' + id + '/edit');
  } finally { lock.releaseLock(); }
}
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
    T.cols.forEach((c, i) => { if (PICK[c]) sh.getRange(2, i + 1, max - 1, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(PICK[c].map(x => x[1]), true).setAllowInvalid(false).build()); });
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
  return { rev, rows: rev > q.since || mine.length ? changed_(p, Number(q.since) || 0, mine) : [], bad };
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
  catch (e) { if (e && e.code) return JSON.stringify({ err: e.code }); console.error(e && e.stack || e); return JSON.stringify({ err: 'FAIL' }); }
}
const stop_ = code => { const e = new Error(code); e.code = code; throw e; };

/* ================= who is asking ================= */
const props_ = () => PropertiesService.getScriptProperties();
/** One setting made by setup(). Kept in the cache, because Google limits how often a free account may read settings in a day. */
let CONF_ = null;
function conf_(k) {
  if (!CONF_) { const c = CacheService.getScriptCache(), had = c.get('conf'); if (had) CONF_ = JSON.parse(had); else { const P = props_(), o = {}; ['SHEET_ID', 'TABS', 'PHOTO_DIR', 'SECRET', 'START'].forEach(x => { o[x] = P.getProperty(x); }); CONF_ = o; if (o.SHEET_ID) c.put('conf', JSON.stringify(o), 21600); } }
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
    data[p] = { rev, rows: rows.filter(r => { if (r[9] || r[2] === '') return false; const k = kindOf_(String(r[0])), d = String(r[3]); return !d || r[6] === 'open' || d >= (cuts[k] = cuts[k] || day_(LOAD_DAYS[k] || 45)); }).map(r => [String(r[0]), String(r[2])]) };
    if (rows.length > 6000) { try { archive_(p); } catch (e) { console.error(e); } }
  });
  return { user: { id: u.id, lv: u.lv }, cfg: config_(), start: conf_('START'), now: Date.now(), data };
}
/** Rows changed after `since`, plus the current state of the ones just sent, refused or not. */
function changed_(p, since, also) {
  const sh = tab_(p), last = sh.getLastRow(); if (last < 2) return also.map(k => [k, null]);
  const kr = sh.getRange(2, 1, last - 1, 2).getValues(), want = [], seen = {};
  kr.forEach((r, i) => { if (Number(r[1]) > since || also.includes(String(r[0]))) want.push(i); });
  const out = [];
  if (want.length) { const a = want[0], b = want[want.length - 1], R = sh.getRange(a + 2, 1, b - a + 1, DATA_HEAD.length).getValues(); want.forEach(i => { const r = R[i - a]; seen[r[0]] = 1; out.push([String(r[0]), r[9] || r[2] === '' ? null : String(r[2])]); }); }
  also.forEach(k => { if (!seen[k]) out.push([k, null]); });
  return out;
}

/** Whether this person may make this change. `next` is the record after it. */
function allowed_(u, kind, cur, op, next) {
  const lv = RANKS[u.lv]; if (lv < (LEVEL_TO_WRITE[kind] || 1)) return false;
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
    ops.forEach(([key, op]) => {
      const kind = kindOf_(key), row = at[key], old = row > 0 ? sh.getRange(row, 1, 1, DATA_HEAD.length).getValues()[0] : row ? fresh[-row - 1] : null, cur = old && !old[9] && old[2] !== '' ? parse_(old[2]) : null;
      if (cur == null && !('v' in op || 'n' in op)) { if (!op.x) bad.push(key); return; }
      if (op.p && 'by' in op.p) op.p.by = u.id;
      const next = applyOp(cur, op);
      if (cur == null && isObj(next)) { if (kind === 'log') next.u = u.id; else if ('by' in next) next.by = u.id; }
      const text = next == null ? '' : JSON.stringify(next);
      if (text.length > 45000 || !allowed_(u, kind, cur, op, next)) { bad.push(key); return; }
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
const dateOf_ = (key, v) => { const m = /\/(\d{4}-\d\d-\d\d)$/.exec(key); if (m) return m[1]; const s = isObj(v) ? String(v.d || '') : '', d = /^\d{4}-\d\d-\d\d/; return d.test(s) ? s.slice(0, 10) : isObj(v) && d.test(String(v.at || v.to || '')) ? String(v.at || v.to).slice(0, 10) : ''; };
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
function archive_(p) {
  const lock = LockService.getScriptLock(); if (!lock.tryLock(1000)) return;
  try {
    const ss = book_(), sh = tab_(p, ss), name = p + ' เก่า', to = ss.getSheetByName(name) || dataTab_(ss, name), n = DATA_HEAD.length, cut = day_(210), R = sh.getRange(2, 1, sh.getLastRow() - 1, n).getValues(), go = [];
    R.forEach((r, i) => { if (r[3] && String(r[3]) < cut && r[6] !== 'open' && go.length < 3000) go.push(i); });
    if (!go.length) return;
    const last = to.getLastRow(), max = to.getMaxRows(); if (last + go.length > max) to.insertRowsAfter(max, go.length + 500);
    to.getRange(last + 1, 1, go.length, n).setValues(go.map(i => R[i])); SpreadsheetApp.flush();
    for (let e = go.length - 1; e >= 0;) { let s = e; while (s > 0 && go[s - 1] === go[s] - 1) s--; sh.deleteRows(go[s] + 2, e - s + 1); e = s - 1; }
  } finally { lock.releaseLock(); }
}

/* How one change to one saved record is described and applied. The same file runs in the page and in Google Apps Script,
   so both sides always agree. A change is one of:
     { v }        the whole value; with m: 1 it is laid over a value that is already there
     { p, u, a }  fields set, fields removed, items added to the end of a list inside the record
     { n }        add this much to a number (stock taken out by two people at once)
     { x: 1 }     removed */
function applyOp(cur, op) {
  if (op.x) return null;
  if ('n' in op) return Math.max(0, Math.round(((Number(cur) || 0) + op.n) * 100) / 100);
  if ('v' in op) return op.m && cur ? Object.assign({}, cur, op.v) : op.v;
  if (cur == null) return null;
  const out = Object.assign({}, cur, op.p || {});
  (op.u || []).forEach(k => { delete out[k]; });
  Object.keys(op.a || {}).forEach(k => { const have = Array.isArray(cur[k]) ? cur[k] : [], seen = have.map(x => JSON.stringify(x)); out[k] = have.concat(op.a[k].filter(x => !seen.includes(JSON.stringify(x)))); });
  return out;
}
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
/** The change that turns the saved value `was` into `now`. Both are JSON text; undefined means not there. */
function diffOp(key, was, now, absolute) {
  if (was === now) return null;
  if (now === undefined) return { x: 1 };
  const b = JSON.parse(now);
  if (was === undefined) return key.startsWith('sched/') ? { v: b, m: 1 } : { v: b };
  const a = JSON.parse(was);
  if (typeof a === 'number' && typeof b === 'number' && !absolute) return { n: Math.round((b - a) * 100) / 100 };
  if (!isObj(a) || !isObj(b)) return { v: b };
  const op = {};
  Object.keys(b).forEach(k => {
    const x = JSON.stringify(a[k]), y = JSON.stringify(b[k]); if (x === y || y === undefined) return;
    if (Array.isArray(a[k]) && Array.isArray(b[k]) && b[k].length > a[k].length && JSON.stringify(b[k].slice(0, a[k].length)) === x) (op.a = op.a || {})[k] = b[k].slice(a[k].length);
    else (op.p = op.p || {})[k] = b[k];
  });
  const gone = Object.keys(a).filter(k => b[k] === undefined); if (gone.length) op.u = gone;
  return op.p || op.u || op.a ? op : null;
}
