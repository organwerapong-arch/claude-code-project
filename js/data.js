/* Content of the two properties. Text is written as Thai|Lao|English. Sample people, stock and prices are made up. */
const _ = s => String(s).split('|');
const rows = s => s.trim().split('\n').map(l => l.trim()).filter(Boolean);

const PROPS = {
  davoni: { name: 'Davoni Hotel', full: 'Davoni Hotel · Cafe · Bar', kind: _('โรงแรม|ໂຮງແຮມ|Hotel'), rooms: ['201', '202', '203', '204', '205', '206', '301', '302', '303', '304', '305', '306', '401', '402', '403', '404', '501', '502'] },
  namkhan: { name: 'Namkhan Rivora', full: 'Namkhan Rivora Resort', kind: _('รีสอร์ท|ຣີສອດ|Resort'), rooms: ['R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'G1', 'G2', 'G3', 'G4', 'V1', 'V2', 'V3', 'V4'] },
};
const PK = Object.keys(PROPS);

const DEPT = {
  fo: ['key', _('ฟรอนต์ออฟฟิศ|ພະແນກຕ້ອນຮັບ|Front office')], hk: ['bed', _('แม่บ้านห้องพัก|ແມ່ບ້ານຫ້ອງພັກ|Housekeeping')],
  kit: ['tools-kitchen-2', _('ครัว|ຄົວ|Kitchen')], fb: ['coffee', { davoni: _('คาเฟ่และบาร์|ຄາເຟ່ ແລະ ບາ|Cafe and bar'), namkhan: _('ห้องอาหารและบาร์|ຮ້ານອາຫານ ແລະ ບາ|Restaurant and bar') }],
  eng: ['tool', _('ช่างซ่อมบำรุง|ຊ່າງບຳລຸງຮັກສາ|Engineering')], sto: ['building-warehouse', _('คลังสินค้า|ສາງສິນຄ້າ|Store')],
  pub: ['shield-check', _('พื้นที่ส่วนกลางและ รปภ.|ພື້ນທີ່ສ່ວນກາງ ແລະ ຍາມ|Public areas and security')],
  pool: ['swimming', _('สระว่ายน้ำ|ສະລອຍນ້ຳ|Pool')], gar: ['plant-2', _('สวนและริมน้ำ|ສວນ ແລະ ແຄມນ້ຳ|Garden and riverside')],
  spa: ['massage', _('สปา|ສະປາ|Spa')], act: ['kayak', _('กิจกรรมและเรือ|ກິດຈະກຳ ແລະ ເຮືອ|Activities and boats')],
};
const DKEYS = { davoni: ['fo', 'hk', 'kit', 'fb', 'eng', 'sto', 'pub'], namkhan: ['fo', 'hk', 'kit', 'fb', 'pool', 'gar', 'spa', 'act', 'eng', 'sto', 'pub'] };

/* Checklist items: leading * marks a critical item. */
const items = s => rows(s).map((l, i) => ({ k: 'i' + i, crit: l[0] === '*', n: _(l.replace(/^\*/, '')) }));
const units = s => rows(s).map(l => { const [k, min, max, u, n, kind] = l.split(';'); return { k, min: +min, max: +max, u, n: _(n), kind }; });

const FORMS = {
  fo_am: { d: 'fo', kind: 'check', due: '07:00', n: _('เปิดกะเช้าฟรอนต์|ເປີດກະເຊົ້າພະແນກຕ້ອນຮັບ|Front desk morning opening'), items: items(`
    *นับเงินทอนครบตามยอดส่งต่อ|ນັບເງິນທອນຄົບຕາມຍອດສົ່ງຕໍ່|Float counted and matches the handover
    พิมพ์รายชื่อแขกเข้าและออกวันนี้แล้ว|ພິມລາຍຊື່ແຂກເຂົ້າ ແລະ ອອກມື້ນີ້ແລ້ວ|Today's arrival and departure lists printed
    *กุญแจและคีย์การ์ดครบทุกห้อง|ກະແຈ ແລະ ຄີກາດຄົບທຸກຫ້ອງ|All room keys and key cards accounted for
    อ่านบันทึกส่งต่อกะและติดตามแล้ว|ອ່ານບັນທຶກສົ່ງຕໍ່ກະ ແລະ ຕິດຕາມແລ້ວ|Handover notes read and followed up
    ล็อบบี้สะอาด ไฟและกลิ่นเรียบร้อย|ລັອບບີ້ສະອາດ ໄຟ ແລະ ກິ່ນຮຽບຮ້ອຍ|Lobby clean, lighting and scent in order
    เครื่องรูดบัตรและอินเทอร์เน็ตใช้ได้|ເຄື່ອງຮູດບັດ ແລະ ອິນເຕີເນັດໃຊ້ໄດ້|Card terminal and internet working`) },
  fo_na: { d: 'fo', kind: 'check', due: '23:30', n: _('ปิดยอดกลางคืน|ປິດຍອດກາງຄືນ|Night audit'), items: items(`
    *ยอดเงินสดและบัตรตรงกับรายงาน|ຍອດເງິນສົດ ແລະ ບັດກົງກັບລາຍງານ|Cash and card totals match the report
    *ลงทะเบียนแขกต่างชาติครบ|ລົງທະບຽນແຂກຕ່າງປະເທດຄົບ|All foreign guests registered
    ตรวจห้องที่ยังไม่เช็กอินและติดต่อแล้ว|ກວດຫ້ອງທີ່ຍັງບໍ່ເຂົ້າພັກ ແລະ ຕິດຕໍ່ແລ້ວ|Late arrivals checked and contacted
    ตั้งโทรปลุกและรถรับส่งเช้าแล้ว|ຕັ້ງໂທປຸກ ແລະ ລົດຮັບສົ່ງຕອນເຊົ້າແລ້ວ|Wake-up calls and morning transfers set
    สำรองข้อมูลประจำวันแล้ว|ສຳຮອງຂໍ້ມູນປະຈຳວັນແລ້ວ|Daily data backed up`) },
  hk_cart: { d: 'hk', kind: 'check', due: '08:30', n: _('เตรียมรถเข็นและผ้า|ກຽມລົດເຂັນ ແລະ ຜ້າ|Trolley and linen set-up'), items: items(`
    ผ้าปูและผ้าเช็ดตัวครบตามจำนวนห้อง|ຜ້າປູ ແລະ ຜ້າເຊັດໂຕຄົບຕາມຈຳນວນຫ້ອງ|Sheets and towels match the room count
    *น้ำยามีฉลากและปิดฝา|ນ້ຳຢາມີປ້າຍ ແລະ ປິດຝາ|Chemicals labelled and capped
    ผ้าเช็ดแยกสีตามพื้นที่|ຜ້າເຊັດແຍກສີຕາມພື້ນທີ່|Cloths separated by colour and area
    ของใช้ในห้องน้ำและน้ำดื่มเต็ม|ເຄື່ອງໃຊ້ໃນຫ້ອງນ້ຳ ແລະ ນ້ຳດື່ມເຕັມ|Amenities and drinking water fully stocked
    เครื่องดูดฝุ่นใช้งานได้|ເຄື່ອງດູດຝຸ່ນໃຊ້ງານໄດ້|Vacuum cleaner working`) },
  hk_rooms: { d: 'hk', kind: 'rooms', due: '14:00', n: _('สถานะห้องพัก|ສະຖານະຫ້ອງພັກ|Room status') },
  kit_open: { d: 'kit', kind: 'check', due: '06:00', n: _('เปิดครัวและอาหารเช้า|ເປີດຄົວ ແລະ ອາຫານເຊົ້າ|Kitchen and breakfast opening'), items: items(`
    *ล้างมือ ใส่หมวกและผ้ากันเปื้อนทุกคน|ລ້າງມື ໃສ່ໝວກ ແລະ ຜ້າກັນເປື້ອນທຸກຄົນ|Everyone washed hands and wears hat and apron
    *แก๊สไม่รั่ว วาล์วปกติ|ແກັສບໍ່ຮົ່ວ ວາວປົກກະຕິ|No gas leak, valves normal
    เขียงแยกสีดิบและสุก|ຂຽງແຍກສີດິບ ແລະ ສຸກ|Boards separated for raw and cooked
    อาหารเช้าพร้อมก่อน 06:30|ອາຫານເຊົ້າພ້ອມກ່ອນ 06:30|Breakfast ready before 06:30
    ตรวจวันหมดอายุของที่เปิดใช้|ກວດວັນໝົດອາຍຸຂອງທີ່ເປີດໃຊ້|Expiry dates checked on opened items`) },
  kit_am: { d: 'kit', kind: 'meas', due: '08:00', n: _('อุณหภูมิตู้แช่ครัว เช้า|ອຸນຫະພູມຕູ້ແຊ່ຄົວ ຕອນເຊົ້າ|Kitchen cold storage, morning'), units: units(`
    f1;1;5;°C;ตู้เย็นผัก|ຕູ້ເຢັນຜັກ|Vegetable fridge;cold
    f2;0;4;°C;ตู้เย็นเนื้อสัตว์|ຕູ້ເຢັນຊີ້ນ|Meat fridge;cold
    f3;-25;-18;°C;ตู้แช่แข็ง 1|ຕູ້ແຊ່ແຂງ 1|Freezer 1;cold
    f4;-25;-18;°C;ตู้แช่แข็ง 2|ຕູ້ແຊ່ແຂງ 2|Freezer 2;cold`) },
  kit_oil: { d: 'kit', kind: 'oil', due: '15:00', n: _('ตรวจน้ำมันทอด|ກວດນ້ຳມັນທອດ|Frying oil check'), units: [{ k: 'o1', n: _('เตาทอด 1|ເຕົາທອດ 1|Fryer 1') }, { k: 'o2', n: _('เตาทอด 2|ເຕົາທອດ 2|Fryer 2') }] },
  kit_pm: { d: 'kit', kind: 'meas', due: '20:00', n: _('อุณหภูมิตู้แช่ครัว เย็น|ອຸນຫະພູມຕູ້ແຊ່ຄົວ ຕອນແລງ|Kitchen cold storage, evening'), same: 'kit_am' },
  kit_close: { d: 'kit', kind: 'duty', due: '22:00', close: 1, n: _('หน้าที่ปิดครัว|ໜ້າທີ່ປິດຄົວ|Kitchen closing duties'), sets: items(`
    ล้างเตาและเครื่องดูดควัน|ລ້າງເຕົາ ແລະ ເຄື່ອງດູດຄວັນ|Stoves and hood cleaned
    เก็บอาหาร ติดฉลากวันที่|ເກັບອາຫານ ຕິດປ້າຍວັນທີ|Food stored and date-labelled
    ถูพื้น ทิ้งขยะ|ຖູພື້ນ ຖິ້ມຂີ້ເຫຍື້ອ|Floor mopped, rubbish out
    ปิดแก๊สและไฟ|ປິດແກັສ ແລະ ໄຟ|Gas and lights off`) },
  fb_open: { d: 'fb', kind: 'check', due: '06:30', n: _('เปิดห้องบริการและเคาน์เตอร์|ເປີດຫ້ອງບໍລິການ ແລະ ເຄົາເຕີ|Service area and counter opening'), items: items(`
    โต๊ะและเก้าอี้สะอาด จัดตรงผัง|ໂຕະ ແລະ ຕັ່ງສະອາດ ຈັດຕາມຜັງ|Tables and chairs clean and in position
    เครื่องชงกาแฟอุ่นและล้างหัวชงแล้ว|ເຄື່ອງຊົງກາເຟອຸ່ນ ແລະ ລ້າງຫົວຊົງແລ້ວ|Coffee machine warm, group heads flushed
    *น้ำแข็งและภาชนะตักสะอาด|ນ້ຳກ້ອນ ແລະ ອຸປະກອນຕັກສະອາດ|Ice and scoops clean
    เมนูครบทุกภาษาและสะอาด|ເມນູຄົບທຸກພາສາ ແລະ ສະອາດ|Menus clean, in every language
    *ทราบรายชื่อแขกแพ้อาหาร|ຮູ້ລາຍຊື່ແຂກແພ້ອາຫານ|Guest allergy list known to the team`) },
  fb_temp: { d: 'fb', kind: 'meas', due: '10:00', n: _('อุณหภูมิตู้เย็นบาร์|ອຸນຫະພູມຕູ້ເຢັນບາ|Bar fridge temperatures'), units: units(`
    b1;1;5;°C;ตู้นม|ຕູ້ນົມ|Milk fridge;cold
    b2;2;8;°C;ตู้เครื่องดื่ม|ຕູ້ເຄື່ອງດື່ມ|Drinks fridge;cold
    b3;1;5;°C;ตู้เค้ก|ຕູ້ເຄັກ|Cake display;cold`) },
  fb_close: { d: 'fb', kind: 'duty', due: '23:00', close: 1, n: _('หน้าที่ปิดบาร์|ໜ້າທີ່ປິດບາ|Bar closing duties'), sets: items(`
    ล้างเครื่องชงและเครื่องบด|ລ້າງເຄື່ອງຊົງ ແລະ ເຄື່ອງບົດ|Coffee machine and grinder cleaned
    นับขวดและล็อกตู้|ນັບຂວດ ແລະ ລັອກຕູ້|Bottles counted, cabinet locked
    เช็ดโต๊ะ เก็บเบาะ|ເຊັດໂຕະ ເກັບເບາະ|Tables wiped, cushions stored`) },
  eng_am: { d: 'eng', kind: 'meas', due: '09:00', n: _('ค่าระบบน้ำและไฟ|ຄ່າລະບົບນ້ຳ ແລະ ໄຟ|Water and power readings'), units: units(`
    e1;55;65;°C;น้ำร้อนส่วนกลาง|ນ້ຳຮ້ອນສ່ວນກາງ|Central hot water;hot
    e2;2;4;bar;แรงดันน้ำ|ແຮງດັນນ້ຳ|Water pressure;eng
    e3;60;100;%;ระดับถังน้ำสำรอง|ລະດັບຖັງນ້ຳສຳຮອງ|Reserve tank level;eng
    e4;12.4;14.4;V;แบตเตอรี่เครื่องปั่นไฟ|ແບັດເຕີຣີເຄື່ອງປັ່ນໄຟ|Generator battery;eng`) },
  eng_safe: { d: 'eng', kind: 'check', due: '10:00', n: _('ความปลอดภัยอาคาร|ຄວາມປອດໄພອາຄານ|Building safety'), items: items(`
    *ทางหนีไฟโล่ง ประตูเปิดได้|ທາງໜີໄຟໂລ່ງ ປະຕູເປີດໄດ້|Fire exits clear and doors open
    *ถังดับเพลิงครบ แรงดันอยู่แถบเขียว|ຖັງດັບເພີງຄົບ ແຮງດັນຢູ່ແຖບຂຽວ|Extinguishers in place, gauge in green
    ไฟฉุกเฉินติด|ໄຟສຸກເສີນຕິດ|Emergency lights working
    ไม่มีน้ำรั่วในห้องเครื่อง|ບໍ່ມີນ້ຳຮົ່ວໃນຫ້ອງເຄື່ອງ|No leaks in the plant room
    ไฟทางเดินติดครบ|ໄຟທາງຍ່າງຕິດຄົບ|All corridor lights working`) },
  sto_count: { d: 'sto', kind: 'stock', due: '16:00', n: _('นับสต็อกประจำวัน|ນັບສະຕັອກປະຈຳວັນ|Daily stock count') },
  pub_wc: { d: 'pub', kind: 'hourly', due: '22:00', slots: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'], n: _('ตรวจห้องน้ำส่วนกลางตามรอบ|ກວດຫ້ອງນ້ຳສ່ວນກາງຕາມຮອບ|Public restroom rounds'), items: items(`
    พื้นแห้งและสะอาด|ພື້ນແຫ້ງ ແລະ ສະອາດ|Floor dry and clean
    สุขภัณฑ์และอ่างสะอาด|ສຸຂະພັນ ແລະ ອ່າງສະອາດ|Toilets and basins clean
    กระดาษและสบู่มีพอ|ເຈ້ຍ ແລະ ສະບູພຽງພໍ|Paper and soap stocked
    ไม่มีกลิ่น ถังขยะไม่เต็ม|ບໍ່ມີກິ່ນ ຖັງຂີ້ເຫຍື້ອບໍ່ເຕັມ|No odour, bins not full`) },
  pub_night: { d: 'pub', kind: 'check', due: '22:30', close: 1, n: _('เดินตรวจรักษาความปลอดภัย|ຍ່າງກວດຄວາມປອດໄພ|Night security patrol'), items: items(`
    *ประตูและรั้วรอบนอกล็อก|ປະຕູ ແລະ ຮົ້ວຮອບນອກລັອກ|Outer doors and gates locked
    *กล้องวงจรปิดบันทึกปกติ|ກ້ອງວົງຈອນປິດບັນທຶກປົກກະຕິ|CCTV recording normally
    ลานจอดรถเรียบร้อย|ບ່ອນຈອດລົດຮຽບຮ້ອຍ|Parking area in order
    ไฟรอบอาคารติด|ໄຟຮອບອາຄານຕິດ|Outside lights on`) },
  pool_am: { d: 'pool', kind: 'meas', due: '07:30', n: _('คุณภาพน้ำสระ เช้า|ຄຸນນະພາບນ້ຳສະລອຍ ຕອນເຊົ້າ|Pool water quality, morning'), units: units(`
    p1;7.2;7.6;pH;ค่า pH|ຄ່າ pH|pH level;pool
    p2;1;3;ppm;คลอรีนอิสระ|ຄລໍຣີນອິດສະຫຼະ|Free chlorine;pool
    p3;26;31;°C;อุณหภูมิน้ำ|ອຸນຫະພູມນ້ຳ|Water temperature;pool`) },
  pool_pm: { d: 'pool', kind: 'meas', due: '15:30', n: _('คุณภาพน้ำสระ บ่าย|ຄຸນນະພາບນ້ຳສະລອຍ ຕອນບ່າຍ|Pool water quality, afternoon'), same: 'pool_am' },
  pool_safe: { d: 'pool', kind: 'check', due: '08:45', n: _('ความปลอดภัยสระ|ຄວາມປອດໄພສະລອຍ|Pool safety'), items: items(`
    *ห่วงชูชีพและไม้ช่วยชีวิตอยู่ประจำจุด|ຫ່ວງຊູຊີບ ແລະ ໄມ້ຊ່ວຍຊີວິດຢູ່ປະຈຳຈຸດ|Life ring and rescue pole in place
    *น้ำใสเห็นก้นสระ|ນ້ຳໃສເຫັນພື້ນສະ|Water clear to the bottom
    พื้นรอบสระไม่ลื่น|ພື້ນອ້ອມສະບໍ່ມື່ນ|Pool deck not slippery
    ป้ายความลึกและกติกาชัดเจน|ປ້າຍຄວາມເລິກ ແລະ ກົດລະບຽບຊັດເຈນ|Depth and rule signs readable
    ผ้าเช็ดตัวและเตียงพร้อม|ຜ້າເຊັດໂຕ ແລະ ຕຽງພ້ອມ|Towels and loungers ready`) },
  gar_am: { d: 'gar', kind: 'check', due: '09:30', n: _('สวนและทางเดินริมน้ำ|ສວນ ແລະ ທາງຍ່າງແຄມນ້ຳ|Garden and riverside path'), items: items(`
    *ทางเดินและราวกันตกแข็งแรง|ທາງຍ່າງ ແລະ ຮາວກັນຕົກແຂງແຮງ|Path and railings sound
    *บันทึกระดับน้ำแล้ว อยู่ในเกณฑ์ปลอดภัย|ບັນທຶກລະດັບນ້ຳແລ້ວ ຢູ່ໃນເກນປອດໄພ|River level noted and within the safe mark
    กวาดใบไม้ ไม่มีน้ำขัง|ກວາດໃບໄມ້ ບໍ່ມີນ້ຳຂັງ|Leaves swept, no standing water
    รดน้ำต้นไม้แล้ว|ຫົດນ້ຳຕົ້ນໄມ້ແລ້ວ|Plants watered
    ไฟสวนใช้ได้|ໄຟສວນໃຊ້ໄດ້|Garden lights working`) },
  spa_open: { d: 'spa', kind: 'check', due: '09:45', n: _('เปิดสปา|ເປີດສະປາ|Spa opening'), items: items(`
    *ผ้าและอุปกรณ์ผ่านการทำความสะอาด|ຜ້າ ແລະ ອຸປະກອນຜ່ານການທຳຄວາມສະອາດ|Linen and tools sanitised
    เตียงและห้องจัดพร้อม|ຕຽງ ແລະ ຫ້ອງຈັດພ້ອມ|Beds and rooms set
    น้ำมันและสมุนไพรไม่หมดอายุ|ນ້ຳມັນ ແລະ ສະໝຸນໄພບໍ່ໝົດອາຍຸ|Oils and herbs in date
    *มีแบบสอบถามสุขภาพแขก|ມີແບບສອບຖາມສຸຂະພາບແຂກ|Guest health forms available`) },
  act_boat: { d: 'act', kind: 'check', due: '08:15', n: _('เรือและคายักก่อนออก|ເຮືອ ແລະ ຄາຢັກກ່ອນອອກ|Boats and kayaks before departure'), items: items(`
    *เสื้อชูชีพครบและสายรัดดี|ເສື້ອຊູຊີບຄົບ ແລະ ສາຍຮັດດີ|Enough life jackets, straps sound
    *ตัวเรือไม่รั่ว เครื่องยนต์ปกติ|ໂຕເຮືອບໍ່ຮົ່ວ ເຄື່ອງຈັກປົກກະຕິ|Hull dry, engine normal
    *ตรวจอากาศและระดับน้ำแล้ว|ກວດອາກາດ ແລະ ລະດັບນ້ຳແລ້ວ|Weather and river level checked
    ชุดปฐมพยาบาลและวิทยุพร้อม|ຊຸດປະຖົມພະຍາບານ ແລະ ວິທະຍຸພ້ອມ|First-aid kit and radio ready
    ลงชื่อแขกก่อนออกเรือ|ລົງຊື່ແຂກກ່ອນອອກເຮືອ|Guests signed in before departure`) },
};
Object.values(FORMS).forEach(f => { if (f.same) f.units = FORMS[f.same].units; });
Object.entries(FORMS).forEach(([k, f]) => { f.k = k; });
const FKEYS = Object.fromEntries(PK.map(p => [p, Object.keys(FORMS).filter(k => DKEYS[p].includes(FORMS[k].d)).sort((a, b) => FORMS[a].due.localeCompare(FORMS[b].due))]));

/* What to do when a reading is out of range. */
const ACTS = {
  cold: [_('ปรับอุณหภูมิและตรวจประตู|ປັບອຸນຫະພູມ ແລະ ກວດປະຕູ|Adjusted setting and checked the door'), _('ย้ายของไปตู้อื่น|ຍ້າຍຂອງໄປຕູ້ອື່ນ|Moved items to another unit'), _('แจ้งช่าง|ແຈ້ງຊ່າງ|Called engineering')],
  hot: [_('ปรับตัวควบคุม|ປັບໂຕຄວບຄຸມ|Adjusted the thermostat'), _('แจ้งช่าง|ແຈ້ງຊ່າງ|Called engineering')],
  eng: [_('ปรับแก้หน้างานแล้ว|ປັບແກ້ໜ້າງານແລ້ວ|Corrected on site'), _('เรียกผู้รับเหมา|ເອີ້ນຜູ້ຮັບເໝົາ|Called the contractor')],
  pool: [_('เติมสารปรับน้ำ|ຕື່ມສານປັບນ້ຳ|Dosed the water'), _('ปิดสระชั่วคราว|ປິດສະຊົ່ວຄາວ|Closed the pool for now'), _('ล้างย้อนเครื่องกรอง|ລ້າງຍ້ອນເຄື່ອງກອງ|Backwashed the filter')],
  oil: [_('ใช้ต่อ|ໃຊ້ຕໍ່|Keep using'), _('กรองน้ำมัน|ກອງນ້ຳມັນ|Filtered'), _('เปลี่ยนน้ำมันใหม่|ປ່ຽນນ້ຳມັນໃໝ່|Replaced')],
};
const ROOMST = { ready: _('พร้อมขาย|ພ້ອມຂາຍ|Ready'), clean: _('ทำแล้ว รอตรวจ|ເຮັດແລ້ວ ລໍກວດ|Cleaned, to inspect'), dirty: _('รอทำความสะอาด|ລໍທຳຄວາມສະອາດ|To clean'), occ: _('มีแขกพัก|ມີແຂກພັກ|Occupied'), ooo: _('ปิดซ่อม|ປິດສ້ອມແປງ|Out of order') };
const OILCOL = [['#F0DD96', _('ใส|ໃສ|Clear')], ['#D9A93A', _('เหลือง|ເຫຼືອງ|Golden')], ['#8A5A2B', _('น้ำตาล|ນ້ຳຕານ|Brown')], ['#3D2A1C', _('เข้ม|ເຂັ້ມ|Dark')]];

/* key;unit;min;par;price in LAK;department;supplier;name;only for */
const STOCK = rows(`
  eggs;แผง|ແຜງ|tray;6;14;48000;kit;ตลาดเช้า|ຕະຫຼາດເຊົ້າ|Morning market;ไข่ไก่|ໄຂ່ໄກ່|Eggs
  rice;กก.|ກິໂລ|kg;20;60;16000;kit;ตลาดเช้า|ຕະຫຼາດເຊົ້າ|Morning market;ข้าวสาร|ເຂົ້າສານ|Rice
  chick;กก.|ກິໂລ|kg;8;20;52000;kit;ตลาดเช้า|ຕະຫຼາດເຊົ້າ|Morning market;เนื้อไก่|ຊີ້ນໄກ່|Chicken
  oil;ลิตร|ລິດ|litre;10;30;34000;kit;ตลาดเช้า|ຕະຫຼາດເຊົ້າ|Morning market;น้ำมันพืช|ນ້ຳມັນພືດ|Cooking oil
  coffee;กก.|ກິໂລ|kg;4;12;230000;fb;โรงคั่วกาแฟ|ໂຮງຂົ້ວກາເຟ|Coffee roaster;เมล็ดกาแฟ|ເມັດກາເຟ|Coffee beans
  milk;ลิตร|ລິດ|litre;12;36;27000;fb;ผู้ส่งเครื่องดื่ม|ຜູ້ສົ່ງເຄື່ອງດື່ມ|Drinks supplier;นมสด|ນົມສົດ|Fresh milk
  beer;ลัง|ແກັດ|crate;5;15;190000;fb;ผู้ส่งเครื่องดื่ม|ຜູ້ສົ່ງເຄື່ອງດື່ມ|Drinks supplier;เบียร์|ເບຍ|Beer
  water;แพ็ก|ແພັກ|pack;20;60;18000;hk;ผู้ส่งเครื่องดื่ม|ຜູ້ສົ່ງເຄື່ອງດື່ມ|Drinks supplier;น้ำดื่มขวด|ນ້ຳດື່ມຂວດ|Bottled water
  soap;ชิ้น|ອັນ|piece;80;250;3500;hk;ผู้ส่งของใช้โรงแรม|ຜູ້ສົ່ງເຄື່ອງໃຊ້ໂຮງແຮມ|Hotel supplies;สบู่ก้อน|ສະບູກ້ອນ|Soap bars
  shamp;ขวด|ຂວດ|bottle;60;200;5000;hk;ผู้ส่งของใช้โรงแรม|ຜູ້ສົ່ງເຄື່ອງໃຊ້ໂຮງແຮມ|Hotel supplies;แชมพู|ແຊມພູ|Shampoo
  paper;ม้วน|ມ້ວນ|roll;48;144;4500;hk;ผู้ส่งของใช้โรงแรม|ຜູ້ສົ່ງເຄື່ອງໃຊ້ໂຮງແຮມ|Hotel supplies;กระดาษชำระ|ເຈ້ຍອະນາໄມ|Toilet paper
  towel;ผืน|ຜືນ|piece;40;90;65000;hk;ผู้ส่งของใช้โรงแรม|ຜູ້ສົ່ງເຄື່ອງໃຊ້ໂຮງແຮມ|Hotel supplies;ผ้าเช็ดตัว|ຜ້າເຊັດໂຕ|Bath towels
  bulb;หลอด|ດອກ|piece;10;30;25000;eng;ร้านอุปกรณ์|ຮ້ານອຸປະກອນ|Hardware shop;หลอดไฟ LED|ດອກໄຟ LED|LED bulbs
  chlor;กก.|ກິໂລ|kg;10;25;42000;pool;ร้านอุปกรณ์|ຮ້ານອຸປະກອນ|Hardware shop;คลอรีนผง|ຄລໍຣີນຜົງ|Pool chlorine;namkhan
  moil;ขวด|ຂວດ|bottle;6;18;95000;spa;ผู้ส่งของใช้โรงแรม|ຜູ້ສົ່ງເຄື່ອງໃຊ້ໂຮງແຮມ|Hotel supplies;น้ำมันนวด|ນ້ຳມັນນວດ|Massage oil;namkhan
  fuel;ลิตร|ລິດ|litre;40;120;29000;act;ปั๊มน้ำมัน|ປ້ຳນ້ຳມັນ|Fuel station;น้ำมันเรือ|ນ້ຳມັນເຮືອ|Boat fuel;namkhan`).map(l => { const [k, u, min, par, price, d, sup, n, only] = l.split(';'); return { k, u: _(u), min: +min, par: +par, price: +price, d, sup: _(sup), n: _(n), only }; });

const POS = { fo: _('พนักงานต้อนรับ|ພະນັກງານຕ້ອນຮັບ|Receptionist'), hk: _('แม่บ้าน|ແມ່ບ້ານ|Room attendant'), kit: _('พ่อครัว|ພໍ່ຄົວ|Cook'), fb: _('พนักงานบริการ|ພະນັກງານບໍລິການ|Service staff'), eng: _('ช่าง|ຊ່າງ|Technician'), sto: _('พนักงานคลัง|ພະນັກງານສາງ|Storekeeper'), pub: _('รปภ.|ຍາມ|Security guard'), pool: _('พนักงานสระ|ພະນັກງານສະລອຍ|Pool attendant'), gar: _('คนสวน|ຄົນສວນ|Gardener'), spa: _('พนักงานนวด|ພະນັກງານນວດ|Therapist'), act: _('คนขับเรือ|ຄົນຂັບເຮືອ|Boat captain') };
const HEAD = _('หัวหน้าแผนก|ຫົວໜ້າພະແນກ|Department head');
const people = s => rows(s).map(l => { const [id, d, n, head] = l.split(';'); return { id, d, n: _(n), head: !!head }; });
const STAFF = {
  davoni: people(`
    d1;fo;แก้ว|ແກ້ວ|Keo;1
    d2;fo;นิดา|ນິດາ|Nida
    d3;fo;ต้น|ຕົ້ນ|Ton
    d4;hk;บัว|ບົວ|Boua;1
    d5;hk;จัน|ຈັນ|Chan
    d6;hk;มาลี|ມາລີ|Maly
    d7;kit;สมพอน|ສົມພອນ|Somphone;1
    d8;kit;คำ|ຄຳ|Kham
    d9;fb;พลอย|ພອຍ|Ploy;1
    d10;fb;อาลุน|ອາລຸນ|Aloun
    d11;fb;เดือน|ເດືອນ|Deuan
    d12;eng;วิไซ|ວິໄຊ|Vixay;1
    d13;sto;ลัดดา|ລັດດາ|Ladda;1
    d14;pub;บุนมี|ບຸນມີ|Bounmy;1`),
  namkhan: people(`
    n1;fo;ดาว|ດາວ|Dao;1
    n2;fo;พอน|ພອນ|Phone
    n3;hk;สีดา|ສີດາ|Sida;1
    n4;hk;ออน|ອ່ອນ|One
    n5;hk;เพ็ด|ເພັດ|Phet
    n6;kit;ทองดี|ທອງດີ|Thongdy;1
    n7;kit;ใหม่|ໃໝ່|Mai
    n8;fb;ฟ้า|ຟ້າ|Fa;1
    n9;fb;กอง|ກອງ|Kong
    n10;pool;แสง|ແສງ|Seng;1
    n11;gar;หล้า|ຫຼ້າ|La;1
    n12;spa;นาง|ນາງ|Nang;1
    n13;spa;วัน|ວັນ|Vanh
    n14;act;คำผาย|ຄຳຜາຍ|Khamphai;1
    n15;eng;สมใจ|ສົມໃຈ|Somchai;1
    n16;sto;จินดา|ຈິນດາ|Chinda;1
    n17;pub;บุนทัน|ບຸນທັນ|Bounthan;1`),
};
const LEVELS = { owner: _('เจ้าของ|ເຈົ້າຂອງ|Owner'), area: _('ผู้จัดการพื้นที่|ຜູ້ຈັດການເຂດ|Area manager'), mgr: _('ผู้จัดการ|ຜູ້ຈັດການ|Manager'), sup: _('หัวหน้าแผนก|ຫົວໜ້າພະແນກ|Supervisor'), hr: _('ฝ่ายบุคคล (HR)|ຝ່າຍບຸກຄະລາກອນ (HR)|HR') };
const RANK = { sup: 1, hr: 1, mgr: 2, area: 3, owner: 4 };   /* HR stands beside the ladder, see isHr() */
/* Sample sign-in codes. In real use these live on the server only. */
const USERS = { 1001: { id: 'u1', lv: 'owner', n: _('คุณวีระ|ທ່ານວີຣະ|Vira') }, 2002: { id: 'u2', lv: 'area', n: _('คุณอานง|ທ່ານອານົງ|Anong') }, 3003: { id: 'u3', lv: 'mgr', n: _('คุณสุดา|ທ່ານສຸດາ|Souda') }, 4004: { id: 'u4', lv: 'sup', n: _('คุณโจ|ທ່ານໂຈ|Jo') }, 5005: { id: 'u5', lv: 'hr', n: _('คุณมะนี|ທ່ານມະນີ|Mani') } };

/* SOP evaluation: shared lines first, then the department's own. */
const SOPALL = items(`
  เครื่องแบบสะอาด ติดป้ายชื่อ|ເຄື່ອງແບບສະອາດ ຕິດປ້າຍຊື່|Clean uniform with name badge
  ทักทายแขกด้วยรอยยิ้มและสบตา|ທັກທາຍແຂກດ້ວຍຮອຍຍິ້ມ ແລະ ສົບຕາ|Greets guests with a smile and eye contact
  มาตรงเวลาและรับช่วงงานครบ|ມາຕົງເວລາ ແລະ ຮັບຊ່ວງວຽກຄົບ|On time and takes a full handover
  *รักษาความลับและความเป็นส่วนตัวของแขก|*ຮັກສາຄວາມລັບ ແລະ ຄວາມເປັນສ່ວນໂຕຂອງແຂກ|Protects guest privacy`.replace('|*', '|'));
const SOPD = {
  fo: items(`
    *ตรวจเอกสารและยืนยันชื่อก่อนให้กุญแจ|ກວດເອກະສານ ແລະ ຢືນຢັນຊື່ກ່ອນໃຫ້ກະແຈ|Checks ID and name before giving a key
    เช็กอินเสร็จภายใน 5 นาที|ເຊັກອິນແລ້ວພາຍໃນ 5 ນາທີ|Check-in finished within 5 minutes
    แจ้งเวลาอาหารเช้า อินเทอร์เน็ต และทางหนีไฟ|ແຈ້ງເວລາອາຫານເຊົ້າ ອິນເຕີເນັດ ແລະ ທາງໜີໄຟ|Explains breakfast, internet and fire exits
    รับโทรศัพท์ไม่เกิน 3 ครั้งที่ดัง|ຮັບໂທລະສັບບໍ່ເກີນ 3 ຄັ້ງທີ່ດັງ|Answers the phone within 3 rings
    บันทึกคำขอของแขกและติดตามจนจบ|ບັນທຶກຄຳຂໍຂອງແຂກ ແລະ ຕິດຕາມຈົນຈົບ|Logs guest requests and follows up`),
  hk: items(`
    *เคาะประตู 3 ครั้งและแจ้งตัวก่อนเข้า|ເຄາະປະຕູ 3 ຄັ້ງ ແລະ ແຈ້ງໂຕກ່ອນເຂົ້າ|Knocks 3 times and announces before entering
    ปูเตียงตึง ไม่มีรอยและเส้นผม|ປູຕຽງຕຶງ ບໍ່ມີຮອຍ ແລະ ເສັ້ນຜົມ|Bed tight, no stains or hair
    *แยกผ้าเช็ดห้องน้ำกับผ้าเช็ดแก้ว|ແຍກຜ້າເຊັດຫ້ອງນ້ຳກັບຜ້າເຊັດແກ້ວ|Separate cloths for bathroom and glasses
    เติมของใช้ครบตามมาตรฐานห้อง|ຕື່ມເຄື່ອງໃຊ້ຄົບຕາມມາດຕະຖານຫ້ອງ|Amenities filled to room standard
    แจ้งของลืมและของชำรุดทันที|ແຈ້ງຂອງລືມ ແລະ ຂອງເປ່ເພທັນທີ|Reports lost items and damage at once`),
  kit: items(`
    *ล้างมือถูกวิธีก่อนจับอาหาร|ລ້າງມືຖືກວິທີກ່ອນຈັບອາຫານ|Washes hands properly before handling food
    *แยกของดิบและสุกตลอดขั้นตอน|ແຍກຂອງດິບ ແລະ ສຸກຕະຫຼອດຂັ້ນຕອນ|Keeps raw and cooked apart throughout
    ชั่งตวงตามสูตร|ຊັ່ງຕວງຕາມສູດ|Weighs and measures to recipe
    ติดฉลากวันที่ทุกภาชนะ|ຕິດປ້າຍວັນທີທຸກພາຊະນະ|Date label on every container
    เก็บกวาดระหว่างทำงาน|ເກັບກວາດລະຫວ່າງເຮັດວຽກ|Cleans as they go`),
  fb: items(`
    ถามอาการแพ้อาหารก่อนรับออร์เดอร์|ຖາມອາການແພ້ອາຫານກ່ອນຮັບອໍເດີ|Asks about allergies before the order
    *ทวนออร์เดอร์และแจ้งครัวเรื่องแพ้อาหาร|ທວນອໍເດີ ແລະ ແຈ້ງຄົວເລື່ອງແພ້ອາຫານ|Repeats the order and tells the kitchen about allergies
    เสิร์ฟเครื่องดื่มภายใน 7 นาที|ເສີບເຄື່ອງດື່ມພາຍໃນ 7 ນາທີ|Drinks served within 7 minutes
    ชงตามสูตรและปริมาณมาตรฐาน|ຊົງຕາມສູດ ແລະ ປະລິມານມາດຕະຖານ|Follows standard recipe and measure
    *ไม่ขายแอลกอฮอล์ให้ผู้เยาว์|ບໍ່ຂາຍເຫຼົ້າໃຫ້ຜູ້ເຍົາ|Never serves alcohol to minors`),
  eng: items(`
    *ตัดไฟและติดป้ายก่อนซ่อม|ຕັດໄຟ ແລະ ຕິດປ້າຍກ່ອນສ້ອມ|Isolates power and tags before repair
    ใช้อุปกรณ์ป้องกันครบ|ໃຊ້ອຸປະກອນປ້ອງກັນຄົບ|Wears full protective equipment
    ตอบรับใบแจ้งซ่อมภายใน 30 นาที|ຕອບຮັບໃບແຈ້ງສ້ອມພາຍໃນ 30 ນາທີ|Answers repair requests within 30 minutes
    เก็บพื้นที่สะอาดหลังซ่อม|ເກັບພື້ນທີ່ສະອາດຫຼັງສ້ອມ|Leaves the area clean`),
  sto: items(`
    *ตรวจวันหมดอายุเมื่อรับของ|ກວດວັນໝົດອາຍຸເມື່ອຮັບຂອງ|Checks expiry on receiving
    จ่ายของเก่าก่อนของใหม่|ຈ່າຍຂອງເກົ່າກ່ອນຂອງໃໝ່|Issues oldest stock first
    จ่ายของเมื่อมีใบเบิกเท่านั้น|ຈ່າຍຂອງເມື່ອມີໃບເບີກເທົ່ານັ້ນ|Issues only against a requisition
    นับสต็อกตรงกับบันทึก|ນັບສະຕັອກກົງກັບບັນທຶກ|Count matches the record`),
  pub: items(`
    *รู้จุดรวมพลและขั้นตอนเหตุฉุกเฉิน|ຮູ້ຈຸດລວມພົນ ແລະ ຂັ້ນຕອນເຫດສຸກເສີນ|Knows assembly point and emergency steps
    เดินตรวจครบทุกจุดตามเวลา|ຍ່າງກວດຄົບທຸກຈຸດຕາມເວລາ|Covers every patrol point on time
    ช่วยแขกเรื่องกระเป๋าและเปิดประตู|ຊ່ວຍແຂກເລື່ອງກະເປົາ ແລະ ເປີດປະຕູ|Helps guests with bags and doors
    ลงบันทึกคนเข้าออก|ລົງບັນທຶກຄົນເຂົ້າອອກ|Logs people in and out`),
  pool: items(`
    *อยู่ประจำสระเมื่อมีเด็กลงน้ำ|ຢູ່ປະຈຳສະເມື່ອມີເດັກນ້ອຍລົງນ້ຳ|Stays at the pool while children swim
    *วัดค่าน้ำถูกวิธีและจดทันที|ວັດຄ່ານ້ຳຖືກວິທີ ແລະ ຈົດທັນທີ|Tests water correctly and records at once
    ช้อนใบไม้และเช็ดขอบสระ|ຊ້ອນໃບໄມ້ ແລະ ເຊັດຂອບສະ|Skims leaves and wipes the edge
    เก็บสารเคมีในที่ล็อก|ເກັບສານເຄມີໃນບ່ອນລັອກ|Keeps chemicals locked away`),
  gar: items(`
    *ปักป้ายเตือนเมื่อตัดหญ้าหรือพ่นยา|ປັກປ້າຍເຕືອນເມື່ອຕັດຫຍ້າ ຫຼື ພົ່ນຢາ|Puts out warning signs when mowing or spraying
    ทางเดินสะอาดก่อนแขกตื่น|ທາງຍ່າງສະອາດກ່ອນແຂກຕື່ນ|Paths clean before guests are up
    ดูแลราวและทางลงแม่น้ำ|ເບິ່ງແຍງຮາວ ແລະ ທາງລົງແມ່ນ້ຳ|Looks after railings and river steps`),
  spa: items(`
    *ถามโรคประจำตัวและจุดที่ห้ามนวด|ຖາມພະຍາດປະຈຳໂຕ ແລະ ຈຸດທີ່ຫ້າມນວດ|Asks about conditions and areas to avoid
    ล้างมือก่อนและหลังให้บริการ|ລ້າງມືກ່ອນ ແລະ ຫຼັງໃຫ້ບໍລິການ|Washes hands before and after
    ถามแรงกดระหว่างนวด|ຖາມແຮງກົດລະຫວ່າງນວດ|Checks pressure during treatment
    เปลี่ยนผ้าทุกครั้งต่อแขก|ປ່ຽນຜ້າທຸກຄັ້ງຕໍ່ແຂກ|Fresh linen for each guest`),
  act: items(`
    *สอนใช้เสื้อชูชีพก่อนออกเรือทุกครั้ง|ສອນໃຊ້ເສື້ອຊູຊີບກ່ອນອອກເຮືອທຸກຄັ້ງ|Demonstrates life jackets before every trip
    *ไม่ออกเรือเมื่อน้ำแรงหรือฝนฟ้าคะนอง|ບໍ່ອອກເຮືອເມື່ອນ້ຳແຮງ ຫຼື ຝົນຟ້າຄະນອງ|No departure in strong current or storms
    นับแขกก่อนออกและเมื่อกลับ|ນັບແຂກກ່ອນອອກ ແລະ ເມື່ອກັບ|Counts guests out and back
    เล่าเรื่องแม่น้ำและชุมชนถูกต้อง|ເລົ່າເລື່ອງແມ່ນ້ຳ ແລະ ຊຸມຊົນຖືກຕ້ອງ|Gives accurate stories of river and village`),
};
const sopItems = d => [...SOPALL.map((x, i) => ({ ...x, k: 'a' + i })), ...SOPD[d]];

const CATS = { sop: _('คู่มือมาตรฐาน|ຄູ່ມືມາດຕະຖານ|Standards'), hr: _('บุคคล|ບຸກຄະລາກອນ|People'), safe: _('ความปลอดภัย|ຄວາມປອດໄພ|Safety'), menu: _('เมนูและสูตร|ເມນູ ແລະ ສູດ|Menus and recipes'), ops: _('แบบฟอร์มงาน|ແບບຟອມວຽກ|Work forms') };
const PHASES = [_('ก่อนเปิด|ກ່ອນເປີດ|Pre-opening'), _('ทดลองเปิด|ທົດລອງເປີດ|Soft opening'), _('เปิดบริการ|ເປີດບໍລິການ|In operation'), _('ทบทวนรอบปี|ທົບທວນຮອບປີ|Yearly review')];
/* id;category;department;access;phase;type;days since update;title;text */
const DOCS = rows(`
  fo01;sop;fo;sup;2;PDF;3;ขั้นตอนเช็กอินและเช็กเอาต์|ຂັ້ນຕອນເຊັກອິນ ແລະ ເຊັກເອົາ|Check-in and check-out steps;ตรวจเอกสาร ยืนยันชื่อ เก็บมัดจำ อธิบายเวลาอาหารเช้าและทางหนีไฟ แล้วจึงมอบกุญแจ เช็กเอาต์ก่อน 12:00 และตรวจห้องก่อนคืนมัดจำ|ກວດເອກະສານ ຢືນຢັນຊື່ ເກັບມັດຈຳ ອະທິບາຍເວລາອາຫານເຊົ້າ ແລະ ທາງໜີໄຟ ແລ້ວຈຶ່ງມອບກະແຈ ເຊັກເອົາກ່ອນ 12:00 ແລະ ກວດຫ້ອງກ່ອນຄືນມັດຈຳ|Check ID, confirm the name, take the deposit, explain breakfast times and fire exits, then hand over the key. Check-out is before 12:00; inspect the room before returning the deposit.
  fo02;ops;fo;sup;2;DOC;12;แบบบันทึกคำขอแขก|ແບບບັນທຶກຄຳຂໍແຂກ|Guest request log;จดหมายเลขห้อง เวลา คำขอ ผู้รับเรื่อง และเวลาที่ทำเสร็จ โทรถามแขกหลังเสร็จภายใน 15 นาที|ຈົດໝາຍເລກຫ້ອງ ເວລາ ຄຳຂໍ ຜູ້ຮັບເລື່ອງ ແລະ ເວລາທີ່ເຮັດແລ້ວ ໂທຖາມແຂກຫຼັງແລ້ວພາຍໃນ 15 ນາທີ|Write the room, time, request, who took it and when it was done. Call the guest within 15 minutes of finishing.
  hk01;sop;hk;sup;2;PDF;5;มาตรฐานทำความสะอาดห้องพัก|ມາດຕະຖານທຳຄວາມສະອາດຫ້ອງພັກ|Room cleaning standard;เปิดระบายอากาศ เก็บผ้า ทำห้องน้ำ ปูเตียง เช็ดฝุ่นจากบนลงล่าง ดูดฝุ่น เติมของใช้ แล้วตรวจกลิ่นและแสงก่อนปิดห้อง|ເປີດລະບາຍອາກາດ ເກັບຜ້າ ເຮັດຫ້ອງນ້ຳ ປູຕຽງ ເຊັດຝຸ່ນຈາກເທິງລົງລຸ່ມ ດູດຝຸ່ນ ຕື່ມເຄື່ອງໃຊ້ ແລ້ວກວດກິ່ນ ແລະ ແສງກ່ອນປິດຫ້ອງ|Air the room, strip linen, clean the bathroom, make the bed, dust from top to bottom, vacuum, refill amenities, then check scent and light before closing.
  hk02;sop;hk;sup;2;PDF;26;ของลืมและของหาย|ຂອງລືມ ແລະ ຂອງເສຍ|Lost and found;ติดป้ายห้อง วันที่ และชื่อผู้พบ ส่งฟรอนต์ภายในกะ เก็บไว้ 90 วัน ของมีค่าเก็บในตู้นิรภัย|ຕິດປ້າຍຫ້ອງ ວັນທີ ແລະ ຊື່ຜູ້ພົບ ສົ່ງພະແນກຕ້ອນຮັບພາຍໃນກະ ເກັບໄວ້ 90 ວັນ ຂອງມີຄ່າເກັບໃນຕູ້ນິລະໄພ|Label with room, date and finder, hand to the front desk within the shift and keep for 90 days. Valuables go in the safe.
  kit01;safe;kit;sup;2;PDF;8;ความปลอดภัยอาหารและอุณหภูมิ|ຄວາມປອດໄພອາຫານ ແລະ ອຸນຫະພູມ|Food safety and temperatures;ตู้เย็น 1–5°C ตู้แช่แข็งไม่เกิน -18°C อาหารร้อนเกิน 60°C ถ้าอยู่นอกเกณฑ์เกิน 2 ชั่วโมงให้ทิ้งและบันทึก|ຕູ້ເຢັນ 1–5°C ຕູ້ແຊ່ແຂງບໍ່ເກີນ -18°C ອາຫານຮ້ອນເກີນ 60°C ຖ້າຢູ່ນອກເກນເກີນ 2 ຊົ່ວໂມງໃຫ້ຖິ້ມ ແລະ ບັນທຶກ|Fridges 1–5°C, freezers at or below -18°C, hot food above 60°C. Discard and record food out of range for more than 2 hours.
  kit02;sop;kit;sup;2;PDF;18;การดูแลน้ำมันทอด|ການເບິ່ງແຍງນ້ຳມັນທອດ|Frying oil care;วัด TPM ทุกวัน ต่ำกว่า 20% ใช้ต่อได้ 20–24% ให้กรอง ตั้งแต่ 24% ต้องเปลี่ยน ห้ามเทลงท่อ|ວັດ TPM ທຸກມື້ ຕ່ຳກວ່າ 20% ໃຊ້ຕໍ່ໄດ້ 20–24% ໃຫ້ກອງ ຕັ້ງແຕ່ 24% ຕ້ອງປ່ຽນ ຫ້າມຖອກລົງທໍ່|Test TPM daily. Below 20% keep using, 20–24% filter, 24% or more replace. Never pour down the drain.
  kit03;menu;kit;sup;2;DOC;31;สูตรอาหารเช้า|ສູດອາຫານເຊົ້າ|Breakfast recipes;เฝอ ข้าวเปียก ไข่กระทะ และขนมปังบาแกตต์ ระบุปริมาณต่อ 10 ที่ และเวลาเตรียมก่อน 06:30|ເຝີ ເຂົ້າປຽກ ໄຂ່ກະທະ ແລະ ເຂົ້າຈີ່ ລະບຸປະລິມານຕໍ່ 10 ທີ່ ແລະ ເວລາກຽມກ່ອນ 06:30|Noodle soup, rice porridge, pan eggs and baguette, with quantities per 10 portions and preparation times before 06:30.
  fb01;menu;fb;sup;2;PDF;6;สูตรเครื่องดื่มและค็อกเทล|ສູດເຄື່ອງດື່ມ ແລະ ຄັອກເທວ|Drinks and cocktail recipes;ใช้ตวงทุกแก้ว เอสเปรสโซ 18 กรัม สกัด 25–30 วินาที ค็อกเทลใช้เหล้าฐาน 45 มล.|ໃຊ້ຕວງທຸກຈອກ ເອສເປຣສໂຊ 18 ກຣາມ ສະກັດ 25–30 ວິນາທີ ຄັອກເທວໃຊ້ເຫຼົ້າພື້ນ 45 ມລ.|Measure every glass. Espresso 18 g, 25–30 seconds. Cocktails use 45 ml of base spirit.
  fb02;sop;fb;sup;2;PDF;15;ลำดับการบริการที่โต๊ะ|ລຳດັບການບໍລິການທີ່ໂຕະ|Table service sequence;ต้อนรับใน 1 นาที เสิร์ฟน้ำ ถามอาการแพ้ ทวนออร์เดอร์ ตรวจความพอใจหลังเสิร์ฟ 3 นาที|ຕ້ອນຮັບໃນ 1 ນາທີ ເສີບນ້ຳ ຖາມອາການແພ້ ທວນອໍເດີ ກວດຄວາມພໍໃຈຫຼັງເສີບ 3 ນາທີ|Welcome within 1 minute, serve water, ask about allergies, repeat the order, check back after 3 minutes.
  safe01;safe;all;sup;2;PDF;40;แผนอพยพและเหตุไฟไหม้|ແຜນອົບພະຍົບ ແລະ ເຫດໄຟໄໝ້|Evacuation and fire plan;กดสัญญาณ โทรแจ้งหน่วยดับเพลิง พาแขกไปจุดรวมพล ห้ามใช้ลิฟต์ นับจำนวนแขกตามรายชื่อฟรอนต์|ກົດສັນຍານ ໂທແຈ້ງໜ່ວຍດັບເພີງ ພາແຂກໄປຈຸດລວມພົນ ຫ້າມໃຊ້ລິຟ ນັບຈຳນວນແຂກຕາມລາຍຊື່ພະແນກຕ້ອນຮັບ|Raise the alarm, call the fire service, lead guests to the assembly point, do not use lifts, and count guests against the front desk list.
  safe02;safe;all;sup;2;PDF;22;ปฐมพยาบาลเบื้องต้น|ປະຖົມພະຍາບານເບື້ອງຕົ້ນ|First aid basics;ตรวจความปลอดภัยของพื้นที่ก่อน ขอความช่วยเหลือ บันทึกเหตุการณ์ และแจ้งผู้จัดการทุกครั้ง|ກວດຄວາມປອດໄພຂອງພື້ນທີ່ກ່ອນ ຂໍຄວາມຊ່ວຍເຫຼືອ ບັນທຶກເຫດການ ແລະ ແຈ້ງຜູ້ຈັດການທຸກຄັ້ງ|Make sure the area is safe, call for help, record the incident and always tell the manager.
  hr01;hr;all;mgr;1;DOC;14;แบบประเมินทดลองงาน|ແບບປະເມີນທົດລອງວຽກ|Probation review form;ประเมินที่ 30 60 และ 90 วัน ให้คะแนนทักษะ การตรงเวลา และการบริการ|ປະເມີນທີ່ 30 60 ແລະ 90 ວັນ ໃຫ້ຄະແນນທັກສະ ການຕົງເວລາ ແລະ ການບໍລິການ|Review at 30, 60 and 90 days. Score skills, punctuality and service.
  hr02;hr;all;sup;0;PDF;50;คู่มือพนักงานใหม่|ຄູ່ມືພະນັກງານໃໝ່|New staff handbook;เวลาทำงาน การแต่งกาย การลา และช่องทางแจ้งปัญหา|ເວລາເຮັດວຽກ ການແຕ່ງກາຍ ການລາ ແລະ ຊ່ອງທາງແຈ້ງບັນຫາ|Working hours, dress, leave and how to raise a problem.
  hr03;hr;all;mgr;0;DOC;60;รายละเอียดตำแหน่งงาน|ລາຍລະອຽດຕຳແໜ່ງງານ|Job descriptions;หน้าที่ ผู้บังคับบัญชา และทักษะที่ต้องมีของทุกตำแหน่ง|ໜ້າທີ່ ຜູ້ບັງຄັບບັນຊາ ແລະ ທັກສະທີ່ຕ້ອງມີຂອງທຸກຕຳແໜ່ງ|Duties, reporting line and skills for every position.
  own01;ops;all;area;3;XLS;9;งบประมาณซ่อมบำรุงประจำปี|ງົບປະມານບຳລຸງຮັກສາປະຈຳປີ|Yearly maintenance budget;รายการซ่อมใหญ่ ลำดับความสำคัญ และกำหนดอนุมัติ|ລາຍການສ້ອມໃຫຍ່ ລຳດັບຄວາມສຳຄັນ ແລະ ກຳນົດອະນຸມັດ|Major repairs, priorities and approval dates.
  eng01;sop;eng;sup;2;PDF;20;ตารางบำรุงรักษาเครื่องจักร|ຕາຕະລາງບຳລຸງຮັກສາເຄື່ອງຈັກ|Equipment maintenance plan;แอร์ล้างทุก 3 เดือน เครื่องปั่นไฟทดสอบทุกสัปดาห์ ถังดับเพลิงตรวจทุกเดือน|ແອລ້າງທຸກ 3 ເດືອນ ເຄື່ອງປັ່ນໄຟທົດສອບທຸກອາທິດ ຖັງດັບເພີງກວດທຸກເດືອນ|Clean air conditioners every 3 months, test the generator weekly, inspect extinguishers monthly.
  pool01;safe;pool;sup;2;PDF;7;มาตรฐานน้ำสระและสารเคมี|ມາດຕະຖານນ້ຳສະລອຍ ແລະ ສານເຄມີ|Pool water and chemicals;pH 7.2–7.6 คลอรีนอิสระ 1–3 ppm วัดเช้าและบ่าย นอกเกณฑ์ให้ปิดสระจนกว่าจะปกติ|pH 7.2–7.6 ຄລໍຣີນອິດສະຫຼະ 1–3 ppm ວັດເຊົ້າ ແລະ ບ່າຍ ນອກເກນໃຫ້ປິດສະຈົນກວ່າຈະປົກກະຕິ|pH 7.2–7.6, free chlorine 1–3 ppm, tested morning and afternoon. If out of range, close the pool until normal.;namkhan
  act01;safe;act;sup;2;PDF;11;ความปลอดภัยเรือและคายัก|ຄວາມປອດໄພເຮືອ ແລະ ຄາຢັກ|Boat and kayak safety;ใส่เสื้อชูชีพทุกคน ตรวจอากาศและระดับน้ำ ไม่ออกเรือหลังพระอาทิตย์ตกหรือเมื่อน้ำแรง|ໃສ່ເສື້ອຊູຊີບທຸກຄົນ ກວດອາກາດ ແລະ ລະດັບນ້ຳ ບໍ່ອອກເຮືອຫຼັງຕາເວັນຕົກ ຫຼື ເມື່ອນ້ຳແຮງ|Life jackets for all, check weather and river level, no trips after sunset or in strong current.;namkhan
  spa01;sop;spa;sup;2;PDF;16;ขั้นตอนต้อนรับและนวด|ຂັ້ນຕອນຕ້ອນຮັບ ແລະ ນວດ|Spa welcome and treatment;ถามสุขภาพ เลือกน้ำมัน ล้างเท้า ถามแรงกด ปิดท้ายด้วยชาสมุนไพร|ຖາມສຸຂະພາບ ເລືອກນ້ຳມັນ ລ້າງຕີນ ຖາມແຮງກົດ ປິດທ້າຍດ້ວຍຊາສະໝຸນໄພ|Ask about health, choose the oil, wash feet, check pressure and finish with herbal tea.;namkhan`).map(l => { const [id, cat, d, acc, ph, type, days, n, body, only] = l.split(';'); return { id, cat, d, acc, ph: +ph, type, days: +days, n: _(n), body: _(body), only }; });
/* Search helpers: words that mean the same thing. */
const SYN = [['ห้อง', 'ຫ້ອງ', 'room', 'hk'], ['ไฟไหม้', 'ໄຟໄໝ້', 'fire', 'อพยพ', 'ອົບພະຍົບ', 'evacuation'], ['น้ำมัน', 'ນ້ຳມັນ', 'oil', 'tpm'], ['สระ', 'ສະລອຍ', 'pool', 'คลอรีน', 'ຄລໍຣີນ', 'chlorine'], ['เรือ', 'ເຮືອ', 'boat', 'คายัก', 'ຄາຢັກ', 'kayak'], ['อุณหภูมิ', 'ອຸນຫະພູມ', 'temperature', 'ตู้เย็น', 'ຕູ້ເຢັນ', 'fridge'], ['เช็กอิน', 'เช็คอิน', 'ເຊັກອິນ', 'check-in', 'checkin', 'ฟรอนต์', 'ຕ້ອນຮັບ', 'front'], ['เครื่องดื่ม', 'ເຄື່ອງດື່ມ', 'drink', 'กาแฟ', 'ກາເຟ', 'coffee', 'ค็อกเทล', 'ຄັອກເທວ', 'cocktail'], ['ทดลองงาน', 'ທົດລອງວຽກ', 'probation'], ['ของหาย', 'ของลืม', 'ຂອງລືມ', 'lost'], ['นวด', 'ນວດ', 'spa', 'สปา', 'ສະປາ', 'massage'], ['อาหารเช้า', 'ອາຫານເຊົ້າ', 'breakfast']];
