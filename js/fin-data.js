/* The accounting department's own checklists, and the groups of its documents.
   One line per item: key;day;text. A leading * marks an item that must not be skipped. Keep the keys, saved lists refer to them.
   day: for the monthly list the day of the month it is due, or a word from the accounting settings (ss, vat, tax, pay, close);
   for the yearly list mm-dd. Daily and weekly lists leave it empty. */
const FCK = (() => {
  const it = s => rows(s).map(l => { const m = /^([a-z]\d+);([^;]*);(\*?)(.*)$/.exec(l); return { k: m[1], day: m[2], crit: !!m[3], n: _(m[4]) }; });
  return {
    d1: { due: '11:00', n: _('ตอนเช้า: ตรวจรายรับของเมื่อวาน|ຕອນເຊົ້າ: ກວດລາຍຮັບຂອງມື້ວານ|Morning: check yesterday’s income'), items: it(`
      a1;;*รับซองเงินและรายงานปิดยอดจากฟรอนต์ นับต่อหน้าผู้ส่ง แล้วเซ็นทั้งสองคน|ຮັບຊອງເງິນ ແລະ ລາຍງານປິດຍອດຈາກພະແນກຕ້ອນຮັບ ນັບຕໍ່ໜ້າຜູ້ສົ່ງ ແລ້ວເຊັນທັງສອງຄົນ|Cash envelope and closing report received from the front desk, counted together and signed by both
      a2;;*ยอดห้องพัก อาหาร และบาร์ ตรงกับรายงานของแต่ละแผนก|ຍອດຫ້ອງພັກ ອາຫານ ແລະ ບາ ກົງກັບລາຍງານຂອງແຕ່ລະພະແນກ|Rooms, food and bar totals match each department’s report
      a3;;จำนวนห้องที่ขายตรงกับสถานะห้องของแม่บ้าน|ຈຳນວນຫ້ອງທີ່ຂາຍກົງກັບສະຖານະຫ້ອງຂອງແມ່ບ້ານ|Rooms sold match housekeeping’s room status
      a4;;*ยอดโอนและ QR เข้าบัญชีโรงแรมจริงครบทุกรายการ|ຍອດໂອນ ແລະ QR ເຂົ້າບັນຊີໂຮງແຮມແທ້ຄົບທຸກລາຍການ|Every transfer and QR payment really reached the hotel’s account
      a5;;สลิปบัตรรวมแล้วตรงกับยอดปิดของเครื่องรูดบัตร|ສະລິບບັດລວມແລ້ວກົງກັບຍອດປິດຂອງເຄື່ອງຮູດບັດ|Card slips add up to the terminal’s closing total
      a6;;*บิลยกเลิก ส่วนลด และเงินคืน มีเหตุผลและลายเซ็นผู้อนุมัติ|ບິນຍົກເລີກ ສ່ວນຫຼຸດ ແລະ ເງິນຄືນ ມີເຫດຜົນ ແລະ ລາຍເຊັນຜູ້ອະນຸມັດ|Voids, discounts and refunds have a reason and an approval signature
      a7;;เลขที่ใบเสร็จเรียงต่อกัน ไม่มีเลขหาย|ເລກທີໃບຮັບເງິນລຽງຕໍ່ກັນ ບໍ່ມີເລກຫາຍ|Receipt numbers run on with none missing
      a8;;*บันทึกรายรับของเมื่อวานในแอป และอธิบายยอดที่ต่าง|ບັນທຶກລາຍຮັບຂອງມື້ວານໃນແອັບ ແລະ ອະທິບາຍຍອດທີ່ຕ່າງ|Yesterday’s income entered in the app and any difference explained
      a9;;แจ้งอัตราแลกเปลี่ยนของวันนี้ให้ทุกจุดขาย|ແຈ້ງອັດຕາແລກປ່ຽນຂອງມື້ນີ້ໃຫ້ທຸກຈຸດຂາຍ|Today’s exchange rates given to every point of sale`) },
    d2: { due: '17:00', n: _('ตอนเย็น: จ่ายเงินและปิดงานของวัน|ຕອນແລງ: ຈ່າຍເງິນ ແລະ ປິດວຽກຂອງມື້|Afternoon: payments and closing the day'), items: it(`
      b1;;*นับเงินสดย่อย ตรงกับยอดในแอป|ນັບເງິນສົດຍ່ອຍ ກົງກັບຍອດໃນແອັບ|Petty cash counted and equal to the balance in the app
      b2;;*รายจ่ายวันนี้บันทึกครบ และมีใบเสร็จทุกรายการ|ລາຍຈ່າຍມື້ນີ້ບັນທຶກຄົບ ແລະ ມີໃບຮັບເງິນທຸກລາຍການ|Today’s expenses all entered, each with a receipt
      b3;;*รายการเกินวงเงิน เจ้าของอนุมัติก่อนจ่ายแล้ว|ລາຍການເກີນວົງເງິນ ເຈົ້າຂອງອະນຸມັດກ່ອນຈ່າຍແລ້ວ|Payments above the limit were approved by the owner first
      b4;;ใบส่งของวันนี้ตรงกับใบสั่งซื้อและใบตรวจรับ แล้วบันทึกบิล|ໃບສົ່ງຂອງມື້ນີ້ກົງກັບໃບສັ່ງຊື້ ແລະ ໃບກວດຮັບ ແລ້ວບັນທຶກບິນ|Today’s invoices match the order and the receiving form, and are entered as bills
      b5;;ดูบิลที่ครบกำหนดใน 7 วัน และเตรียมเงิน|ເບິ່ງບິນທີ່ຄົບກຳນົດໃນ 7 ວັນ ແລະ ກຽມເງິນ|Bills due in 7 days checked and the money planned
      b6;;*ฝากเงินสดเข้าธนาคาร หรือเก็บในตู้นิรภัยพร้อมจดยอด|ຝາກເງິນສົດເຂົ້າທະນາຄານ ຫຼື ເກັບໃນຕູ້ນິລະໄພພ້ອມຈົດຍອດ|Cash banked, or kept in the safe with the amount written down
      b7;;ติดตามลูกหนี้และตัวแทนจองห้องที่เกินกำหนด|ຕິດຕາມລູກໜີ້ ແລະ ຕົວແທນຈອງຫ້ອງທີ່ເກີນກຳນົດ|Overdue debtors and booking agents followed up
      b8;;เก็บเอกสารของวันเข้าแฟ้มตามวันที่|ເກັບເອກະສານຂອງມື້ເຂົ້າແຟ້ມຕາມວັນທີ|The day’s papers filed by date
      b9;;*ล็อกตู้นิรภัยและลิ้นชักเงิน และออกจากระบบทุกเครื่อง|ລັອກຕູ້ນິລະໄພ ແລະ ລິ້ນຊັກເງິນ ແລະ ອອກຈາກລະບົບທຸກເຄື່ອງ|Safe and cash drawers locked, signed out on every device`) },
    w: { n: _('ทุกสัปดาห์ ให้เสร็จภายในวันศุกร์|ທຸກອາທິດ ໃຫ້ແລ້ວພາຍໃນວັນສຸກ|Every week, done by Friday'), items: it(`
      c1;;*กระทบยอดบัญชีธนาคารกับที่บันทึกในแอป|ກວດທຽບບັນຊີທະນາຄານກັບທີ່ບັນທຶກໃນແອັບ|Bank account reconciled with the entries in the app
      c2;;*สุ่มนับเงินทอนฟรอนต์และบาร์ โดยไม่แจ้งล่วงหน้า|ສຸ່ມນັບເງິນທອນພະແນກຕ້ອນຮັບ ແລະ ບາ ໂດຍບໍ່ແຈ້ງລ່ວງໜ້າ|Surprise count of the front desk and bar floats
      c3;;สุ่มนับสต๊อก 10 รายการที่ราคาสูง เทียบกับแอป|ສຸ່ມນັບສະຕັອກ 10 ລາຍການທີ່ລາຄາສູງ ທຽບກັບແອັບ|Ten high-value stock items counted and compared with the app
      c4;;*รวมบิลที่ต้องจ่าย และส่งเจ้าของอนุมัติเป็นรอบเดียว|ລວມບິນທີ່ຕ້ອງຈ່າຍ ແລະ ສົ່ງເຈົ້າຂອງອະນຸມັດເປັນຮອບດຽວ|Bills to pay gathered and sent to the owner as one payment round
      c5;;ส่งใบแจ้งหนี้ใหม่ และทวงรายที่เกินกำหนด|ສົ່ງໃບແຈ້ງໜີ້ໃໝ່ ແລະ ທວງລາຍທີ່ເກີນກຳນົດ|New invoices sent and overdue ones chased
      c6;;*เคลียร์เงินทดรองที่ค้างเกิน 7 วัน|ສະສາງເງິນທົດລອງທີ່ຄ້າງເກີນ 7 ວັນ|Advances open for more than 7 days settled
      c7;;ส่งสรุปรายรับ รายจ่าย และเงินคงเหลือให้เจ้าของ|ສົ່ງສະຫຼຸບລາຍຮັບ ລາຍຈ່າຍ ແລະ ເງິນຄົງເຫຼືອໃຫ້ເຈົ້າຂອງ|Summary of income, expenses and cash sent to the owner`) },
    m: { n: _('ทุกเดือน: ปิดบัญชีของเดือนก่อน|ທຸກເດືອນ: ປິດບັນຊີຂອງເດືອນກ່ອນ|Every month: closing last month'), items: it(`
      d1;2;*นับสต๊อกสิ้นเดือนร่วมกับคลังและครัว|ນັບສະຕັອກທ້າຍເດືອນຮ່ວມກັບສາງ ແລະ ຄົວ|Month-end stock counted with the store and the kitchen
      d2;5;*กระทบยอดธนาคารทุกบัญชี|ກວດທຽບທະນາຄານທຸກບັນຊີ|Every bank account reconciled
      d3;5;กระทบยอดลูกหนี้ เจ้าหนี้ และเงินมัดจำ|ກວດທຽບລູກໜີ້ ເຈົ້າໜີ້ ແລະ ເງິນມັດຈຳ|Debtors, creditors and deposits reconciled
      d4;pay;*รับสรุปเงินเดือนจาก HR เจ้าของอนุมัติ แล้วจ่าย|ຮັບສະຫຼຸບເງິນເດືອນຈາກ HR ເຈົ້າຂອງອະນຸມັດ ແລ້ວຈ່າຍ|Payroll summary received from HR, approved by the owner and paid
      d5;7;คำนวณต้นทุนอาหารและเครื่องดื่ม|ຄິດໄລ່ຕົ້ນທຶນອາຫານ ແລະ ເຄື່ອງດື່ມ|Food and drinks cost worked out
      d6;close;*ล็อกเดือนในแอป และส่งรายงานเทียบงบให้เจ้าของ|ລັອກເດືອນໃນແອັບ ແລະ ສົ່ງລາຍງານທຽບງົບໃຫ້ເຈົ້າຂອງ|Month locked in the app and the report against budget sent to the owner
      d7;ss;*ส่งเงินประกันสังคม|ສົ່ງເງິນປະກັນສັງຄົມ|Social security paid
      d8;vat;*ยื่นและจ่ายภาษีมูลค่าเพิ่ม|ຍື່ນ ແລະ ຈ່າຍອາກອນມູນຄ່າເພີ່ມ|VAT filed and paid
      d9;tax;*ยื่นและจ่ายภาษีเงินเดือน|ຍື່ນ ແລະ ຈ່າຍອາກອນເງິນເດືອນ|Income tax on salaries filed and paid
      d10;25;ทบทวนคนถือกุญแจตู้นิรภัย คนลงนามธนาคาร และคนที่มีรหัสแอป|ທົບທວນຄົນຖືກະແຈຕູ້ນິລະໄພ ຄົນລົງນາມທະນາຄານ ແລະ ຄົນທີ່ມີລະຫັດແອັບ|Safe key holders, bank signatories and app codes reviewed`) },
    y: { n: _('ทุกปี|ທຸກປີ|Every year'), items: it(`
      e1;01-20;*จ่ายภาษีกำไรล่วงหน้าของครึ่งปีหลัง|ຈ່າຍອາກອນກຳໄລລ່ວງໜ້າຂອງເຄິ່ງປີຫຼັງ|Advance profit tax for the second half-year paid
      e2;01-31;*นับทรัพย์สินทุกชิ้นเทียบกับทะเบียน|ນັບຊັບສິນທຸກຊິ້ນທຽບກັບທະບຽນ|Every asset counted against the register
      e3;03-31;*ส่งงบการเงินและแบบภาษีของปีก่อน|ສົ່ງເອກະສານລາຍງານການເງິນ ແລະ ແບບອາກອນຂອງປີກ່ອນ|Last year’s financial statements and tax return filed
      e4;07-20;*จ่ายภาษีกำไรล่วงหน้าของครึ่งปีแรก|ຈ່າຍອາກອນກຳໄລລ່ວງໜ້າຂອງເຄິ່ງປີທຳອິດ|Advance profit tax for the first half-year paid
      e5;09-30;ต่อประกันภัย ใบอนุญาต และสัญญาเช่า|ຕໍ່ປະກັນໄພ ໃບອະນຸຍາດ ແລະ ສັນຍາເຊົ່າ|Insurance, licences and leases renewed
      e6;11-30;*เสนองบประมาณปีหน้าให้เจ้าของอนุมัติ|ສະເໜີງົບປະມານປີໜ້າໃຫ້ເຈົ້າຂອງອະນຸມັດ|Next year’s budget sent to the owner for approval
      e7;12-31;จัดเก็บแฟ้มของปี และทำลายแฟ้มที่ครบกำหนดตามระเบียบ|ຈັດເກັບແຟ້ມຂອງປີ ແລະ ທຳລາຍແຟ້ມທີ່ຄົບກຳນົດຕາມລະບຽບ|The year’s files stored, and expired ones destroyed as the policy says`) },
  };
})();
/* Groups of the accounting documents, in the order the work runs. */
const FING = {
  cash: _('รายรับและเงินสด|ລາຍຮັບ ແລະ ເງິນສົດ|Income and cash'), spend: _('จ่ายเงินและเงินสดย่อย|ຈ່າຍເງິນ ແລະ ເງິນສົດຍ່ອຍ|Payments and petty cash'), buy: _('จัดซื้อ สต๊อก และทรัพย์สิน|ຈັດຊື້ ສະຕັອກ ແລະ ຊັບສິນ|Purchasing, stock and assets'),
  debt: _('ลูกหนี้ มัดจำ และใบแจ้งหนี้|ລູກໜີ້ ມັດຈຳ ແລະ ໃບແຈ້ງໜີ້|Debtors, deposits and invoices'), close: _('ปิดบัญชีและรายงาน|ປິດບັນຊີ ແລະ ລາຍງານ|Closing and reports'), tax: _('ภาษีและแฟ้มเอกสาร|ອາກອນ ແລະ ແຟ້ມເອກະສານ|Tax and files'), rule: _('ระเบียบและการควบคุม|ລະບຽບ ແລະ ການຄວບຄຸມ|Rules and control'),
};
