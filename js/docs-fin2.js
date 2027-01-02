/* Accounting documents, part 2: debtors and deposits, closing and reports, payroll and tax, control and filing. */
docs(`
@fin30;SOP-FIN-13;fin;all;fin;2;;;debt
เงินมัดจำและเงินรับล่วงหน้า|ເງິນມັດຈຳ ແລະ ເງິນຮັບລ່ວງໜ້າ|Deposits and advance payments
~มัดจำเป็นเงินของแขกจนกว่าจะเข้าพัก ไม่ใช่รายได้ของวันที่รับ|ມັດຈຳເປັນເງິນຂອງແຂກຈົນກວ່າຈະເຂົ້າພັກ ບໍ່ແມ່ນລາຍໄດ້ຂອງມື້ທີ່ຮັບ|A deposit belongs to the guest until the stay. It is not income on the day it arrives
#ตอนรับ|ຕອນຮັບ|When it comes in
-ออกใบรับมัดจำ เขียนชื่อ วันเข้าพัก เลขการจอง และเงื่อนไขคืนเงิน|ອອກໃບຮັບມັດຈຳ ຂຽນຊື່ ວັນເຂົ້າພັກ ເລກການຈອງ ແລະ ເງື່ອນໄຂຄືນເງິນ|Give a deposit receipt with the name, arrival date, booking number and refund terms
*ลงในช่อง "มัดจำที่รับวันนี้" ไม่ลงเป็นรายได้ห้องพัก|ລົງໃນຊ່ອງ "ມັດຈຳທີ່ຮັບມື້ນີ້" ບໍ່ລົງເປັນລາຍໄດ້ຫ້ອງພັກ|Enter it as a deposit received today, not as room income
-จดในทะเบียนมัดจำ FRM-FIN-12 ทุกรายการ|ຈົດໃນທະບຽນມັດຈຳ FRM-FIN-12 ທຸກລາຍການ|List every one on the deposit register FRM-FIN-12
#ตอนเข้าพัก|ຕອນເຂົ້າພັກ|At the stay
-ตัดมัดจำในบิลวันเช็กเอาต์ ลงช่อง "มัดจำเก่าที่ตัดเป็นค่าห้องวันนี้" และขีดออกจากทะเบียน|ຕັດມັດຈຳໃນບິນມື້ເຊັກເອົາ ລົງຊ່ອງ "ມັດຈຳເກົ່າທີ່ຕັດເປັນຄ່າຫ້ອງມື້ນີ້" ແລະ ຂີດອອກຈາກທະບຽນ|Take the deposit off the bill at checkout, enter it as an earlier deposit used today, and cross it off the register
#ยกเลิกหรือไม่มา|ຍົກເລີກ ຫຼື ບໍ່ມາ|Cancelled or no-show
-ทำตามเงื่อนไขที่แขกได้รับตอนจอง คืนเงินตาม SOP-FIN-09|ເຮັດຕາມເງື່ອນໄຂທີ່ແຂກໄດ້ຮັບຕອນຈອງ ຄືນເງິນຕາມ SOP-FIN-09|Follow the terms the guest was given when booking. Refund under SOP-FIN-09
-มัดจำที่โรงแรมเก็บไว้ได้ ลงเป็นรายได้อื่น พร้อมเลขการจองและลายเซ็นผู้จัดการ|ມັດຈຳທີ່ໂຮງແຮມເກັບໄວ້ໄດ້ ລົງເປັນລາຍໄດ້ອື່ນ ພ້ອມເລກການຈອງ ແລະ ລາຍເຊັນຜູ້ຈັດການ|A deposit the hotel may keep becomes other income, with the booking number and the manager's signature
#ทุกสิ้นเดือน|ທຸກທ້າຍເດືອນ|Every month end
*ยอดมัดจำคงเหลือในทะเบียน ต้องเท่ากับมัดจำที่รับลบที่ใช้แล้วในรายงานเดือน|ຍອດມັດຈຳຄົງເຫຼືອໃນທະບຽນ ຕ້ອງເທົ່າກັບມັດຈຳທີ່ຮັບລົບທີ່ໃຊ້ແລ້ວໃນລາຍງານເດືອນ|Deposits still held on the register must equal deposits received less deposits used in the monthly reports

@fin31;SOP-FIN-14;fin;all;fin;2;;;debt
ใบแจ้งหนี้และการติดตามลูกหนี้|ໃບແຈ້ງໜີ້ ແລະ ການຕິດຕາມລູກໜີ້|Invoices and chasing debtors
~เก็บเงินได้ครบและตรงเวลา โดยยังรักษาความสัมพันธ์กับลูกค้า|ເກັບເງິນໄດ້ຄົບ ແລະ ຕົງເວລາ ໂດຍຍັງຮັກສາຄວາມສຳພັນກັບລູກຄ້າ|Collect in full and on time while keeping a good relationship
#ให้เครดิต|ໃຫ້ເຄຣດິດ|Giving credit
*ให้เครดิตเฉพาะบริษัท หน่วยงาน หรือตัวแทนที่เจ้าของอนุมัติ มีสัญญา วงเงิน และจำนวนวัน|ໃຫ້ເຄຣດິດສະເພາະບໍລິສັດ ໜ່ວຍງານ ຫຼື ຕົວແທນທີ່ເຈົ້າຂອງອະນຸມັດ ມີສັນຍາ ວົງເງິນ ແລະ ຈຳນວນວັນ|Give credit only to companies, offices or agents the owner approved, with a contract, a limit and a number of days
-แขกเซ็นชื่อในบิลทุกใบที่ลงบัญชีลูกหนี้ พร้อมชื่อบริษัทและเลขใบสั่ง|ແຂກເຊັນຊື່ໃນບິນທຸກໃບທີ່ລົງບັນຊີລູກໜີ້ ພ້ອມຊື່ບໍລິສັດ ແລະ ເລກໃບສັ່ງ|The guest signs every bill charged to an account, with the company name and order number
#ออกใบแจ้งหนี้|ອອກໃບແຈ້ງໜີ້|Invoicing
-ส่ง FRM-FIN-11 ภายใน 2 วันทำการหลังเช็กเอาต์หรือจบงาน พร้อมบิลที่แขกเซ็น|ສົ່ງ FRM-FIN-11 ພາຍໃນ 2 ວັນເຮັດການຫຼັງເຊັກເອົາ ຫຼື ຈົບງານ ພ້ອມບິນທີ່ແຂກເຊັນ|Send FRM-FIN-11 within 2 working days of checkout or the event, with the signed bills
-บันทึกในแอปเป็นเงินที่ต้องเก็บ ใส่วันครบกำหนด|ບັນທຶກໃນແອັບເປັນເງິນທີ່ຕ້ອງເກັບ ໃສ່ວັນຄົບກຳນົດ|Enter it in the app as money owed to us, with its due date
#ติดตาม|ຕິດຕາມ|Chasing
=0;เมื่อไร|ເມື່ອໃດ|When;ทำอะไร|ເຮັດຫຍັງ|What to do;ใคร|ໃຜ|Who
+ก่อนครบกำหนด 3 วัน|ກ່ອນຄົບກຳນົດ 3 ມື້|3 days before it is due;ส่งข้อความเตือน พร้อมยอดและเลขบัญชีของโรงแรม|ສົ່ງຂໍ້ຄວາມເຕືອນ ພ້ອມຍອດ ແລະ ເລກບັນຊີຂອງໂຮງແຮມ|Send a reminder with the amount and the hotel's account;ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting
+เกิน 1–7 วัน|ເກີນ 1–7 ມື້|1–7 days late;โทรหา จดชื่อคนที่คุยและวันที่รับปาก|ໂທຫາ ຈົດຊື່ຄົນທີ່ລົມ ແລະ ວັນທີຮັບປາກ|Call, and note who you spoke to and the date promised;ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting
+เกิน 15 วัน|ເກີນ 15 ມື້|15 days late;ส่งหนังสือทวง และหยุดให้เครดิตเพิ่ม|ສົ່ງໜັງສືທວງ ແລະ ຢຸດໃຫ້ເຄຣດິດເພີ່ມ|Send a written demand and stop further credit;ผู้จัดการ|ຜູ້ຈັດການ|Manager
+เกิน 30 วัน|ເກີນ 30 ມື້|30 days late;ผู้จัดการนัดพบ ตกลงแผนชำระเป็นหนังสือ|ຜູ້ຈັດການນັດພົບ ຕົກລົງແຜນຊຳລະເປັນໜັງສື|The manager meets them and agrees a written payment plan;ผู้จัดการ|ຜູ້ຈັດການ|Manager
+เกิน 60 วัน|ເກີນ 60 ມື້|60 days late;เจ้าของตัดสินเรื่องทางกฎหมายหรือตัดหนี้|ເຈົ້າຂອງຕັດສິນເລື່ອງທາງກົດໝາຍ ຫຼື ຕັດໜີ້|The owner decides on legal action or writing it off;เจ้าของ|ເຈົ້າຂອງ|Owner
#รับชำระ|ຮັບຊຳລະ|When they pay
-บันทึกรับชำระที่ใบแจ้งหนี้ใบนั้นในแอป ออกใบเสร็จ จ่ายบางส่วนก็บันทึกได้|ບັນທຶກຮັບຊຳລະທີ່ໃບແຈ້ງໜີ້ໃບນັ້ນໃນແອັບ ອອກໃບຮັບເງິນ ຈ່າຍບາງສ່ວນກໍ່ບັນທຶກໄດ້|Record the payment on that invoice in the app and give a receipt. Part payments can be recorded too
*ตัดหนี้สูญหรือลดหนี้ ต้องส่งคำขอให้เจ้าของอนุมัติในแอปก่อน|ຕັດໜີ້ສູນ ຫຼື ຫຼຸດໜີ້ ຕ້ອງສົ່ງຄຳຂໍໃຫ້ເຈົ້າຂອງອະນຸມັດໃນແອັບກ່ອນ|Writing off or reducing a debt needs the owner's approval in the app first

@fin32;SOP-FIN-15;fin;all;fin;2;;;debt
กระทบยอดเว็บจองห้องและตัวแทน|ກວດທຽບຍອດເວັບຈອງຫ້ອງ ແລະ ຕົວແທນ|Reconciling booking sites and agents
~เว็บจ่ายครบ หักค่านายหน้าถูก และไม่เสียค่านายหน้าของแขกที่ไม่มา|ເວັບຈ່າຍຄົບ ຫັກຄ່ານາຍໜ້າຖືກ ແລະ ບໍ່ເສຍຄ່ານາຍໜ້າຂອງແຂກທີ່ບໍ່ມາ|Sites pay in full, take the right commission, and charge none for guests who never came
#ทุกวัน|ທຸກມື້|Every day
-แยกการจองเป็นสองแบบ: แขกจ่ายที่โรงแรม หรือเว็บเก็บเงินแล้วจะโอนให้|ແຍກການຈອງເປັນສອງແບບ: ແຂກຈ່າຍທີ່ໂຮງແຮມ ຫຼື ເວັບເກັບເງິນແລ້ວຈະໂອນໃຫ້|Split bookings in two: guest pays at the hotel, or the site collects and pays us
*แบบที่เว็บเก็บเงินแล้ว ห้ามเก็บเงินค่าห้องจากแขกซ้ำ และไม่บอกราคาที่เว็บจ่ายให้เรา|ແບບທີ່ເວັບເກັບເງິນແລ້ວ ຫ້າມເກັບເງິນຄ່າຫ້ອງຈາກແຂກຊ້ຳ ແລະ ບໍ່ບອກລາຄາທີ່ເວັບຈ່າຍໃຫ້ພວກເຮົາ|When the site has collected, never charge the guest for the room again, and do not tell them what the site pays us
-แจ้งแขกไม่มา ยกเลิก หรือเปลี่ยนจำนวนคืนในระบบของเว็บภายในเวลาที่เว็บกำหนด|ແຈ້ງແຂກບໍ່ມາ ຍົກເລີກ ຫຼື ປ່ຽນຈຳນວນຄືນໃນລະບົບຂອງເວັບພາຍໃນເວລາທີ່ເວັບກຳນົດ|Report no-shows, cancellations and changed nights on the site within its deadline
#ทุกครั้งที่เว็บโอนหรือส่งใบเรียกเก็บ|ທຸກຄັ້ງທີ່ເວັບໂອນ ຫຼື ສົ່ງໃບເກັບເງິນ|Each time the site pays or sends an invoice
-เปิดรายการของเว็บเทียบกับรายการเข้าพักจริง ทีละการจอง: วัน ราคา และค่านายหน้า|ເປີດລາຍການຂອງເວັບທຽບກັບລາຍການເຂົ້າພັກຈິງ ທີລະການຈອງ: ວັນ ລາຄາ ແລະ ຄ່ານາຍໜ້າ|Compare the site's list with the actual stays, one booking at a time: dates, price and commission
-บันทึกยอดห้องเต็มจำนวน ค่านายหน้าลงเป็นรายจ่ายหมวด "ค่านายหน้าและการตลาด"|ບັນທຶກຍອດຫ້ອງເຕັມຈຳນວນ ຄ່ານາຍໜ້າລົງເປັນລາຍຈ່າຍໝວດ "ຄ່ານາຍໜ້າ ແລະ ການຕະຫຼາດ"|Record the full room price, and the commission as an expense under "Commission and marketing"
-ยอดไม่ตรง แย้งในระบบของเว็บทันที เก็บเลขเรื่องไว้ติดตาม|ຍອດບໍ່ກົງ ໂຕ້ແຍ້ງໃນລະບົບຂອງເວັບທັນທີ ເກັບເລກເລື່ອງໄວ້ຕິດຕາມ|If it does not match, dispute it on the site at once and keep the case number
#ตัวแทนและบริษัททัวร์|ຕົວແທນ ແລະ ບໍລິສັດທົວ|Agents and tour companies
-เก็บใบยืนยันการจอง (voucher) ทุกใบ แนบกับใบแจ้งหนี้|ເກັບໃບຢືນຢັນການຈອງ (voucher) ທຸກໃບ ແນບກັບໃບແຈ້ງໜີ້|Keep every booking voucher and attach it to the invoice
*ค่านายหน้าจ่ายให้กิจการที่มีสัญญาเท่านั้น ไม่จ่ายเงินสดให้บุคคลโดยไม่มีใบเสร็จ|ຄ່ານາຍໜ້າຈ່າຍໃຫ້ກິດຈະການທີ່ມີສັນຍາເທົ່ານັ້ນ ບໍ່ຈ່າຍເງິນສົດໃຫ້ບຸກຄົນໂດຍບໍ່ມີໃບຮັບເງິນ|Pay commission only to businesses under contract, never in cash to a person without a receipt

@fin33;FRM-FIN-11;fin;all;fin;2;;1;debt
ใบแจ้งหนี้|ໃບແຈ້ງໜີ້|Invoice
~ขอบคุณที่ใช้บริการของเรา|ຂອບໃຈທີ່ໃຊ້ບໍລິການຂອງພວກເຮົາ|Thank you for choosing us
?เลขที่ และวันที่|ເລກທີ ແລະ ວັນທີ|Invoice number and date
?เรียน (ชื่อและที่อยู่)|ຮຽນ (ຊື່ ແລະ ທີ່ຢູ່)|To (name and address)
?เลขผู้เสียภาษีของท่าน|ເລກປະຈຳຕົວຜູ້ເສຍອາກອນຂອງທ່ານ|Your tax number
?ชื่อแขก วันที่เข้าพักหรือจัดงาน และเลขการจอง|ຊື່ແຂກ ວັນທີເຂົ້າພັກ ຫຼື ຈັດງານ ແລະ ເລກການຈອງ|Guest, dates of stay or event, and booking number
=6;รายการ|ລາຍການ|Description;จำนวน|ຈຳນວນ|Quantity;ราคา (กีบ)|ລາຄາ (ກີບ)|Price (kip);รวม (กีบ)|ລວມ (ກີບ)|Total (kip)
?รวมก่อนภาษี|ລວມກ່ອນອາກອນ|Total before tax
?ภาษีมูลค่าเพิ่ม|ອາກອນມູນຄ່າເພີ່ມ|VAT
?หักมัดจำ|ລົບມັດຈຳ|Less deposit
?ยอดที่ต้องชำระ|ຍອດທີ່ຕ້ອງຊຳລະ|Amount to pay
?กรุณาชำระภายในวันที่|ກະລຸນາຊຳລະພາຍໃນວັນທີ|Please pay by
?2 ชื่อบัญชี ธนาคาร และเลขที่บัญชีของโรงแรม|ຊື່ບັນຊີ ທະນາຄານ ແລະ ເລກທີບັນຊີຂອງໂຮງແຮມ|Hotel account name, bank and number
.หากได้รับข้อความให้โอนไปบัญชีอื่น กรุณาโทรหาโรงแรมก่อนโอน|ຫາກໄດ້ຮັບຂໍ້ຄວາມໃຫ້ໂອນໄປບັນຊີອື່ນ ກະລຸນາໂທຫາໂຮງແຮມກ່ອນໂອນ|If you receive a message asking you to pay another account, please call the hotel first
%ผู้ออกใบแจ้งหนี้|ຜູ້ອອກໃບແຈ້ງໜີ້|Issued by;ผู้รับ|ຜູ້ຮັບ|Received by

@fin34;FRM-FIN-12;fin;all;fin;2;;;debt
ทะเบียนมัดจำและบันทึกติดตามหนี้|ທະບຽນມັດຈຳ ແລະ ບັນທຶກຕິດຕາມໜີ້|Deposit register and collection log
~เห็นมัดจำที่ยังถืออยู่ และคำสัญญาของลูกหนี้ทุกราย|ເຫັນມັດຈຳທີ່ຍັງຖືຢູ່ ແລະ ຄຳສັນຍາຂອງລູກໜີ້ທຸກລາຍ|See every deposit still held and every promise to pay
#มัดจำ|ມັດຈຳ|Deposits
=8;วันที่รับ|ວັນທີຮັບ|Received on;ชื่อและเลขการจอง|ຊື່ ແລະ ເລກການຈອງ|Name and booking number;วันเข้าพัก|ວັນເຂົ້າພັກ|Arrival;จำนวนเงิน|ຈຳນວນເງິນ|Amount;ช่องทาง|ຊ່ອງທາງ|Paid by;ใช้หรือคืนวันที่|ໃຊ້ ຫຼື ຄືນວັນທີ|Used or returned on;คงเหลือ|ຄົງເຫຼືອ|Balance
#ติดตามหนี้|ຕິດຕາມໜີ້|Collection
=8;วันที่|ວັນທີ|Date;ลูกหนี้|ລູກໜີ້|Debtor;เลขที่ใบแจ้งหนี้|ເລກທີໃບແຈ້ງໜີ້|Invoice;ยอดค้าง|ຍອດຄ້າງ|Open amount;คุยกับใคร|ລົມກັບໃຜ|Spoke to;จะจ่ายวันที่|ຈະຈ່າຍວັນທີ|Will pay on
%ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting;ผู้จัดการ|ຜູ້ຈັດການ|Manager

@fin40;SOP-FIN-16;fin;all;fin;2;;;close
กระทบยอดธนาคาร|ກວດທຽບຍອດທະນາຄານ|Bank reconciliation
~เงินในธนาคารตรงกับบันทึกของเรา และพบรายการแปลกปลอมเร็ว|ເງິນໃນທະນາຄານກົງກັບບັນທຶກຂອງພວກເຮົາ ແລະ ພົບລາຍການຜິດປົກກະຕິໄວ|The bank agrees with our records, and strange entries are found early
#ทุกวันศุกร์ และทุกสิ้นเดือน|ທຸກວັນສຸກ ແລະ ທຸກທ້າຍເດືອນ|Every Friday and every month end
-พิมพ์รายการเดินบัญชีจากธนาคารโดยตรง ทุกบัญชีของโรงแรม|ພິມລາຍການເດີນບັນຊີຈາກທະນາຄານໂດຍກົງ ທຸກບັນຊີຂອງໂຮງແຮມ|Print the statement straight from the bank for every hotel account
-ขีดถูกรายการที่ตรงกันทั้งสองฝั่ง: เงินฝาก โอน บัตร และรายจ่ายในแอป|ຂີດຖືກລາຍການທີ່ກົງກັນທັງສອງຝັ່ງ: ເງິນຝາກ ໂອນ ບັດ ແລະ ລາຍຈ່າຍໃນແອັບ|Tick what matches on both sides: deposits, transfers, cards, and expenses in the app
-เขียนรายการที่เหลือลง FRM-FIN-13: เงินระหว่างทาง เช็คยังไม่ขึ้นเงิน ค่าธรรมเนียม และดอกเบี้ย|ຂຽນລາຍການທີ່ເຫຼືອລົງ FRM-FIN-13: ເງິນລະຫວ່າງທາງ ເຊັກຍັງບໍ່ຂຶ້ນເງິນ ຄ່າທຳນຽມ ແລະ ດອກເບ້ຍ|Put what is left on FRM-FIN-13: money on its way, uncashed cheques, fees and interest
-บันทึกค่าธรรมเนียมและดอกเบี้ยที่ยังไม่ได้ลง|ບັນທຶກຄ່າທຳນຽມ ແລະ ດອກເບ້ຍທີ່ຍັງບໍ່ໄດ້ລົງ|Enter any fees and interest not yet recorded
#ตรวจ|ກວດ|Check
*ยอดหลังปรับของสองฝั่งต้องเท่ากัน ห้ามใส่ยอด "ปรับปรุง" โดยไม่มีคำอธิบาย|ຍອດຫຼັງປັບຂອງສອງຝັ່ງຕ້ອງເທົ່າກັນ ຫ້າມໃສ່ຍອດ "ປັບປຸງ" ໂດຍບໍ່ມີຄຳອະທິບາຍ|Both adjusted balances must be equal. Never enter an unexplained "adjustment"
*รายการที่ไม่รู้จัก โทรธนาคารวันนั้น และแจ้งเจ้าของ|ລາຍການທີ່ບໍ່ຮູ້ຈັກ ໂທຫາທະນາຄານມື້ນັ້ນ ແລະ ແຈ້ງເຈົ້າຂອງ|For an entry you do not recognise, call the bank that day and tell the owner
-รายการค้างเกิน 30 วันต้องมีคำอธิบาย และผู้จัดการหรือเจ้าของเซ็นใบกระทบยอดทุกเดือน|ລາຍການຄ້າງເກີນ 30 ວັນຕ້ອງມີຄຳອະທິບາຍ ແລະ ຜູ້ຈັດການ ຫຼື ເຈົ້າຂອງເຊັນໃບກວດທຽບທຸກເດືອນ|Explain anything open over 30 days. The manager or owner signs the reconciliation every month

@fin41;SOP-FIN-17;fin;all;fin;2;;;close
ปิดบัญชีประจำเดือน|ປິດບັນຊີປະຈຳເດືອນ|Month-end close
~เจ้าของได้ตัวเลขที่เชื่อถือได้ทุกเดือน ในวันเดียวกันทุกครั้ง|ເຈົ້າຂອງໄດ້ຕົວເລກທີ່ເຊື່ອຖືໄດ້ທຸກເດືອນ ໃນວັນດຽວກັນທຸກຄັ້ງ|The owner gets reliable figures every month, on the same day each time
#ขั้นตอน|ຂັ້ນຕອນ|Steps
=0;วันที่ของเดือนถัดไป|ວັນທີຂອງເດືອນຕໍ່ໄປ|Day of the next month;งาน|ວຽກ|Job;เอกสาร|ເອກະສານ|Document
+1–2;นับสต๊อก และหยุดรับบิลของเดือนเก่า|ນັບສະຕັອກ ແລະ ຢຸດຮັບບິນຂອງເດືອນເກົ່າ|Count stock and stop taking last month's bills;SOP-FIN-11
+3;ดูว่ารายรับบันทึกครบทุกวัน และยอดต่างมีคำอธิบาย|ເບິ່ງວ່າລາຍຮັບບັນທຶກຄົບທຸກມື້ ແລະ ຍອດຕ່າງມີຄຳອະທິບາຍ|Check that every day's income is in and differences are explained;SOP-FIN-01
+4–5;กระทบยอดธนาคาร เงินสดย่อย ลูกหนี้ บิลค้างจ่าย และมัดจำ|ກວດທຽບທະນາຄານ ເງິນສົດຍ່ອຍ ລູກໜີ້ ບິນຄ້າງຈ່າຍ ແລະ ມັດຈຳ|Reconcile bank, petty cash, debtors, open bills and deposits;SOP-FIN-16
+5;ลงเงินเดือน ประกันสังคม และภาษีของเดือน|ລົງເງິນເດືອນ ປະກັນສັງຄົມ ແລະ ອາກອນຂອງເດືອນ|Enter the month's salaries, social security and tax;SOP-FIN-19
+6–7;คำนวณต้นทุนอาหารและเครื่องดื่ม และค่าเสื่อม|ຄິດໄລ່ຕົ້ນທຶນອາຫານ ແລະ ເຄື່ອງດື່ມ ແລະ ຄ່າເສື່ອມ|Work out food and drinks cost, and depreciation;FRM-FIN-10
+8;เทียบกับงบและเดือนก่อน หมวดที่ต่างเกิน 10% ต้องมีคำอธิบาย|ທຽບກັບງົບ ແລະ ເດືອນກ່ອນ ໝວດທີ່ຕ່າງເກີນ 10% ຕ້ອງມີຄຳອະທິບາຍ|Compare with budget and last month. Explain any category more than 10% away;FRM-FIN-14
+9–10;ส่งรายงานให้เจ้าของ แล้วล็อกเดือนในแอป|ສົ່ງລາຍງານໃຫ້ເຈົ້າຂອງ ແລ້ວລັອກເດືອນໃນແອັບ|Send the report to the owner, then lock the month in the app;FRM-FIN-14
#หลังล็อก|ຫຼັງລັອກ|After locking
*ล็อกแล้วแก้ไม่ได้ เจ้าของเท่านั้นที่เปิดได้ รายการที่ลืมให้ลงเดือนปัจจุบันพร้อมหมายเหตุ|ລັອກແລ້ວແກ້ບໍ່ໄດ້ ເຈົ້າຂອງເທົ່ານັ້ນທີ່ເປີດໄດ້ ລາຍການທີ່ລືມໃຫ້ລົງເດືອນປັດຈຸບັນພ້ອມໝາຍເຫດ|A locked month cannot be changed and only the owner can open it. Enter a forgotten item in the current month with a note
-พิมพ์รายงานเดือน รายการรายจ่าย และทะเบียนขออนุมัติ เก็บในแฟ้มเดือน|ພິມລາຍງານເດືອນ ລາຍການລາຍຈ່າຍ ແລະ ທະບຽນຂໍອະນຸມັດ ເກັບໃນແຟ້ມເດືອນ|Print the monthly report, expense list and approval register for the month's file
-ส่งข้อมูลให้ผู้ทำบัญชีที่ขึ้นทะเบียน เพื่อลงสมุดบัญชีและทำงบตามกฎหมาย|ສົ່ງຂໍ້ມູນໃຫ້ຜູ້ເຮັດບັນຊີທີ່ຂຶ້ນທະບຽນ ເພື່ອລົງປຶ້ມບັນຊີ ແລະ ເຮັດເອກະສານລາຍງານການເງິນຕາມກົດໝາຍ|Send the data to the registered accountant for the official books and statements
!ตัวเลขในแอปนับวันที่จ่ายจริง ใช้บริหารงานประจำวัน ไม่ใช่งบการเงินตามกฎหมาย สมุดบัญชีทางการต้องเป็นภาษาลาวและเงินกีบ|ຕົວເລກໃນແອັບນັບວັນທີ່ຈ່າຍຈິງ ໃຊ້ບໍລິຫານວຽກປະຈຳວັນ ບໍ່ແມ່ນເອກະສານລາຍງານການເງິນຕາມກົດໝາຍ ປຶ້ມບັນຊີທາງການຕ້ອງເປັນພາສາລາວ ແລະ ເງິນກີບ|The app counts expenses on the day they are paid and is for running the hotel. It is not the legal accounts, which must be in Lao and in kip

@fin42;SOP-FIN-18;fin;all;fin;2;;;close
งบประมาณและคาดการณ์|ງົບປະມານ ແລະ ຄາດຄະເນ|Budget and forecast
~ทุกแผนกรู้เป้าและเงินที่ใช้ได้ก่อนเริ่มปี|ທຸກພະແນກຮູ້ເປົ້າ ແລະ ເງິນທີ່ໃຊ້ໄດ້ກ່ອນເລີ່ມປີ|Every department knows its target and its money before the year starts
#ทำงบปีหน้า|ເຮັດງົບປີໜ້າ|Next year's budget
-ตุลาคม: รวมตัวเลข 12 เดือนที่ผ่านมา วันหยุด งานเทศกาล และสัญญาที่จะขึ้นราคา|ຕຸລາ: ລວມຕົວເລກ 12 ເດືອນທີ່ຜ່ານມາ ວັນພັກ ງານບຸນ ແລະ ສັນຍາທີ່ຈະຂຶ້ນລາຄາ|October: gather the last 12 months, holidays, festivals and contracts due to go up
-เริ่มจากห้องพัก: ห้องที่คาดว่าขายได้ × ราคาเฉลี่ย แยกแต่ละเดือน แล้วจึงอาหารและบาร์|ເລີ່ມຈາກຫ້ອງພັກ: ຫ້ອງທີ່ຄາດວ່າຂາຍໄດ້ × ລາຄາສະເລ່ຍ ແຍກແຕ່ລະເດືອນ ແລ້ວຈຶ່ງອາຫານ ແລະ ບາ|Start with rooms: rooms expected to sell × average rate, month by month, then food and bar
-หัวหน้าแผนกเสนอรายจ่ายและของที่ต้องซื้อ พร้อมเหตุผล|ຫົວໜ້າພະແນກສະເໜີລາຍຈ່າຍ ແລະ ຂອງທີ່ຕ້ອງຊື້ ພ້ອມເຫດຜົນ|Department heads propose their costs and purchases, with reasons
*ภายใน 30 พฤศจิกายน ส่งเจ้าของอนุมัติ แล้วใส่งบรายเดือนในแอป หน้า "รายงาน" ปุ่ม "ตั้งงบ"|ພາຍໃນ 30 ພະຈິກ ສົ່ງເຈົ້າຂອງອະນຸມັດ ແລ້ວໃສ່ງົບລາຍເດືອນໃນແອັບ ໜ້າ "ລາຍງານ"|By 30 November send it to the owner, then enter each month's budget in the app under "Reports"
#ระหว่างปี|ລະຫວ່າງປີ|During the year
-ทุกเดือนคาดการณ์ 3 เดือนข้างหน้าจากยอดจองจริง และปรับเวรกับการสั่งซื้อ|ທຸກເດືອນຄາດຄະເນ 3 ເດືອນຂ້າງໜ້າຈາກຍອດຈອງຈິງ ແລະ ປັບເວນກັບການສັ່ງຊື້|Each month forecast the next 3 months from real bookings, and adjust rosters and purchasing
*จ่ายเกินงบของหมวด ต้องขอเพิ่มงบในแอปก่อนใช้|ຈ່າຍເກີນງົບຂອງໝວດ ຕ້ອງຂໍເພີ່ມງົບໃນແອັບກ່ອນໃຊ້|To spend over a category's budget, ask for extra budget in the app first
#เงินสดล่วงหน้า|ເງິນສົດລ່ວງໜ້າ|Cash ahead
-ทุกสัปดาห์ดูเงินเข้าและออก 4 สัปดาห์ข้างหน้า รวมเงินเดือน ภาษี และค่าเช่า เงินไม่พอแจ้งเจ้าของล่วงหน้าอย่างน้อย 2 สัปดาห์|ທຸກອາທິດເບິ່ງເງິນເຂົ້າ ແລະ ອອກ 4 ອາທິດຂ້າງໜ້າ ລວມເງິນເດືອນ ອາກອນ ແລະ ຄ່າເຊົ່າ ເງິນບໍ່ພໍແຈ້ງເຈົ້າຂອງລ່ວງໜ້າຢ່າງໜ້ອຍ 2 ອາທິດ|Each week look 4 weeks ahead at money in and out, including salaries, tax and rent. If it will run short, tell the owner at least 2 weeks before

@fin43;GDE-FIN-01;fin;all;fin;2;;;close
ตัวเลขสำคัญของโรงแรม|ຕົວເລກສຳຄັນຂອງໂຮງແຮມ|Key hotel figures
~คำนวณเหมือนกันทุกเดือน เทียบได้ และรู้ว่าต้องแก้ตรงไหน|ຄິດໄລ່ຄືກັນທຸກເດືອນ ທຽບໄດ້ ແລະ ຮູ້ວ່າຕ້ອງແກ້ບ່ອນໃດ|Worked out the same way each month, so they can be compared and acted on
#ห้องพัก|ຫ້ອງພັກ|Rooms
=0;ตัวเลข|ຕົວເລກ|Figure;วิธีคิด|ວິທີຄິດ|How to work it out;บอกอะไร|ບອກຫຍັງ|What it tells
+อัตราเข้าพัก (Occupancy)|ອັດຕາເຂົ້າພັກ (Occupancy)|Occupancy;ห้องที่ขาย ÷ ห้องที่ขายได้ × 100|ຫ້ອງທີ່ຂາຍ ÷ ຫ້ອງທີ່ຂາຍໄດ້ × 100|Rooms sold ÷ rooms available × 100;ห้องเต็มแค่ไหน|ຫ້ອງເຕັມປານໃດ|How full we are
+ราคาเฉลี่ย (ADR)|ລາຄາສະເລ່ຍ (ADR)|Average daily rate (ADR);รายได้ห้องพัก ÷ ห้องที่ขาย|ລາຍໄດ້ຫ້ອງພັກ ÷ ຫ້ອງທີ່ຂາຍ|Room income ÷ rooms sold;ขายได้ราคาดีไหม|ຂາຍໄດ້ລາຄາດີບໍ່|Whether the price holds
+รายได้ต่อห้อง (RevPAR)|ລາຍໄດ້ຕໍ່ຫ້ອງ (RevPAR)|Income per available room (RevPAR);รายได้ห้องพัก ÷ ห้องที่ขายได้|ລາຍໄດ້ຫ້ອງພັກ ÷ ຫ້ອງທີ່ຂາຍໄດ້|Room income ÷ rooms available;รวมทั้งราคาและจำนวน ใช้เทียบเดือนต่อเดือน|ລວມທັງລາຄາ ແລະ ຈຳນວນ ໃຊ້ທຽບເດືອນຕໍ່ເດືອນ|Price and volume together, best for comparing months
#อาหาร เครื่องดื่ม และคน|ອາຫານ ເຄື່ອງດື່ມ ແລະ ຄົນ|Food, drinks and people
=0;ตัวเลข|ຕົວເລກ|Figure;วิธีคิด|ວິທີຄິດ|How to work it out;บอกอะไร|ບອກຫຍັງ|What it tells
+% ต้นทุนอาหาร|% ຕົ້ນທຶນອາຫານ|Food cost %;ต้นทุนอาหาร ÷ ยอดขายอาหาร × 100|ຕົ້ນທຶນອາຫານ ÷ ຍອດຂາຍອາຫານ × 100|Food cost ÷ food sales × 100;ราคาซื้อ ขนาดจาน และของเสีย|ລາຄາຊື້ ຂະໜາດຈານ ແລະ ຂອງເສຍ|Prices, portions and waste
+% ค่าแรง|% ຄ່າແຮງ|Labour %;เงินเดือนและสวัสดิการ ÷ รายได้รวม × 100|ເງິນເດືອນ ແລະ ສະຫວັດດີການ ÷ ລາຍໄດ້ລວມ × 100|Payroll and benefits ÷ total income × 100;จัดคนพอดีกับงานไหม|ຈັດຄົນພໍດີກັບວຽກບໍ່|Whether staffing fits the work
+ยอดขายต่อคน|ຍອດຂາຍຕໍ່ຄົນ|Spend per guest;ยอดขายอาหารและบาร์ ÷ จำนวนลูกค้า|ຍອດຂາຍອາຫານ ແລະ ບາ ÷ ຈຳນວນລູກຄ້າ|Food and bar sales ÷ guests served;เมนูและการเสนอขาย|ເມນູ ແລະ ການສະເໜີຂາຍ|Menu and selling
#ทั้งโรงแรม|ທັງໂຮງແຮມ|The whole hotel
=0;ตัวเลข|ຕົວເລກ|Figure;วิธีคิด|ວິທີຄິດ|How to work it out;บอกอะไร|ບອກຫຍັງ|What it tells
+กำไรจากการดำเนินงาน (GOP)|ກຳໄລຈາກການດຳເນີນງານ (GOP)|Gross operating profit (GOP);รายได้รวม − รายจ่ายดำเนินงาน ก่อนค่าเช่า ดอกเบี้ย ค่าเสื่อม และภาษีกำไร|ລາຍໄດ້ລວມ − ລາຍຈ່າຍດຳເນີນງານ ກ່ອນຄ່າເຊົ່າ ດອກເບ້ຍ ຄ່າເສື່ອມ ແລະ ອາກອນກຳໄລ|Total income − operating costs, before rent, interest, depreciation and profit tax;ผลงานที่ผู้จัดการควบคุมได้|ຜົນງານທີ່ຜູ້ຈັດການຄວບຄຸມໄດ້|What the manager can control
+เงินพอใช้กี่วัน|ເງິນພໍໃຊ້ຈັກມື້|Days of cash;เงินสดและธนาคาร ÷ รายจ่ายเฉลี่ยต่อวัน|ເງິນສົດ ແລະ ທະນາຄານ ÷ ລາຍຈ່າຍສະເລ່ຍຕໍ່ມື້|Cash and bank ÷ average daily expenses;ถ้าไม่มีรายรับ อยู่ได้กี่วัน|ຖ້າບໍ່ມີລາຍຮັບ ຢູ່ໄດ້ຈັກມື້|How long we last with no income
.เทียบกับเดือนก่อน ปีก่อน และงบของโรงแรมเอง ตั้งเป้าหลังมีตัวเลขจริงอย่างน้อย 3 เดือน|ທຽບກັບເດືອນກ່ອນ ປີກ່ອນ ແລະ ງົບຂອງໂຮງແຮມເອງ ຕັ້ງເປົ້າຫຼັງມີຕົວເລກຈິງຢ່າງໜ້ອຍ 3 ເດືອນ|Compare with last month, last year and your own budget. Set targets once you have at least 3 months of real figures

@fin44;FRM-FIN-13;fin;all;fin;2;;;close
ใบกระทบยอดธนาคาร|ໃບກວດທຽບຍອດທະນາຄານ|Bank reconciliation statement
~หนึ่งใบต่อหนึ่งบัญชี ทุกเดือน แนบรายการเดินบัญชี|ໜຶ່ງໃບຕໍ່ໜຶ່ງບັນຊີ ທຸກເດືອນ ແນບລາຍການເດີນບັນຊີ|One for each account every month, with the bank statement attached
?ธนาคาร เลขที่บัญชี และสกุลเงิน|ທະນາຄານ ເລກທີບັນຊີ ແລະ ສະກຸນເງິນ|Bank, account number and currency
?ณ วันที่|ນະ ວັນທີ|As at
#ฝั่งธนาคาร|ຝັ່ງທະນາຄານ|Bank side
?ยอดตามธนาคาร|ຍອດຕາມທະນາຄານ|Balance on the statement
=3;บวก เงินฝากที่ยังไม่เข้า|ບວກ ເງິນຝາກທີ່ຍັງບໍ່ເຂົ້າ|Plus deposits not yet shown;วันที่|ວັນທີ|Date;จำนวนเงิน|ຈຳນວນເງິນ|Amount
=3;หัก จ่ายแล้วแต่ธนาคารยังไม่ตัด|ລົບ ຈ່າຍແລ້ວແຕ່ທະນາຄານຍັງບໍ່ຕັດ|Less payments not yet taken;วันที่|ວັນທີ|Date;จำนวนเงิน|ຈຳນວນເງິນ|Amount
?ยอดธนาคารหลังปรับ (1)|ຍອດທະນາຄານຫຼັງປັບ (1)|Adjusted bank balance (1)
#ฝั่งบันทึกของเรา|ຝັ່ງບັນທຶກຂອງພວກເຮົາ|Our side
?ยอดตามบันทึกของโรงแรม|ຍອດຕາມບັນທຶກຂອງໂຮງແຮມ|Balance in our records
=3;บวก รายการที่ยังไม่บันทึก เช่น ดอกเบี้ย|ບວກ ລາຍການທີ່ຍັງບໍ່ບັນທຶກ ເຊັ່ນ ດອກເບ້ຍ|Plus items not yet entered, such as interest;วันที่|ວັນທີ|Date;จำนวนเงิน|ຈຳນວນເງິນ|Amount
=3;หัก รายการที่ยังไม่บันทึก เช่น ค่าธรรมเนียม|ລົບ ລາຍການທີ່ຍັງບໍ່ບັນທຶກ ເຊັ່ນ ຄ່າທຳນຽມ|Less items not yet entered, such as fees;วันที่|ວັນທີ|Date;จำนวนเงิน|ຈຳນວນເງິນ|Amount
?ยอดบันทึกหลังปรับ (2)|ຍອດບັນທຶກຫຼັງປັບ (2)|Adjusted record balance (2)
?ผลต่าง (1) ลบ (2) ต้องเป็น 0|ຜົນຕ່າງ (1) ລົບ (2) ຕ້ອງເປັນ 0|Difference, (1) minus (2), must be 0
?2 รายการค้างเกิน 30 วัน และคำอธิบาย|ລາຍການຄ້າງເກີນ 30 ວັນ ແລະ ຄຳອະທິບາຍ|Items open over 30 days, explained
%ผู้ทำ|ຜູ້ເຮັດ|Prepared by;ผู้ตรวจ|ຜູ້ກວດ|Checked by

@fin45;FRM-FIN-14;fin;all;fin;2;;;close
รายงานประจำเดือนถึงเจ้าของ|ລາຍງານປະຈຳເດືອນເຖິງເຈົ້າຂອງ|Monthly report to the owner
~หนึ่งหน้า อ่าน 5 นาที แนบรายงานเดือนจากแอป|ໜຶ່ງໜ້າ ອ່ານ 5 ນາທີ ແນບລາຍງານເດືອນຈາກແອັບ|One page, five minutes to read, with the app's monthly report attached
?เดือน และสถานที่|ເດືອນ ແລະ ສະຖານທີ່|Month and property
=0;ตัวเลข|ຕົວເລກ|Figure;เดือนนี้|ເດືອນນີ້|This month;งบ|ງົບ|Budget;เดือนก่อน|ເດືອນກ່ອນ|Last month
+รายรับรวม|ລາຍຮັບລວມ|Total income;;;
+รายจ่ายรวม|ລາຍຈ່າຍລວມ|Total expenses;;;
+รายรับหักรายจ่าย|ລາຍຮັບລົບລາຍຈ່າຍ|Income less expenses;;;
+อัตราเข้าพัก %|ອັດຕາເຂົ້າພັກ %|Occupancy %;;;
+ราคาห้องเฉลี่ย|ລາຄາຫ້ອງສະເລ່ຍ|Average room rate;;;
+% ต้นทุนอาหาร / เครื่องดื่ม|% ຕົ້ນທຶນອາຫານ / ເຄື່ອງດື່ມ|Food / drinks cost %;;;
+% ค่าแรง|% ຄ່າແຮງ|Labour %;;;
+เงินสดและเงินในธนาคาร|ເງິນສົດ ແລະ ເງິນໃນທະນາຄານ|Cash and bank;;;
+ลูกหนี้เกินกำหนด|ລູກໜີ້ເກີນກຳນົດ|Overdue debtors;;;
+บิลค้างจ่าย|ບິນຄ້າງຈ່າຍ|Bills still to pay;;;
?3 สิ่งที่ดี|ສິ່ງທີ່ດີ|What went well
?3 สิ่งที่ต่างจากงบเกิน 10% และสาเหตุ|ສິ່ງທີ່ຕ່າງຈາກງົບເກີນ 10% ແລະ ສາເຫດ|What is more than 10% off budget, and why
?3 เรื่องที่ขอให้เจ้าของตัดสิน|ເລື່ອງທີ່ຂໍໃຫ້ເຈົ້າຂອງຕັດສິນ|Decisions needed from the owner
%ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting;ผู้จัดการ|ຜູ້ຈັດການ|Manager;เจ้าของ|ເຈົ້າຂອງ|Owner

@fin50;SOP-FIN-19;fin;all;fin;2;;;tax
จ่ายเงินเดือน|ຈ່າຍເງິນເດືອນ|Paying salaries
~จ่ายถูกคน ถูกยอด ตรงวัน และเงินเดือนเป็นความลับ|ຈ່າຍຖືກຄົນ ຖືກຍອດ ຕົງວັນ ແລະ ເງິນເດືອນເປັນຄວາມລັບ|The right people paid the right amount on time, and pay kept private
#รับจาก HR|ຮັບຈາກ HR|From HR
-HR ส่งสรุปเงินเดือนที่ปิดแล้ว อย่างช้า 3 วันทำการก่อนวันจ่าย|HR ສົ່ງສະຫຼຸບເງິນເດືອນທີ່ປິດແລ້ວ ຢ່າງຊ້າ 3 ວັນເຮັດການກ່ອນວັນຈ່າຍ|HR sends the closed payroll summary at least 3 working days before pay day
-ฝ่ายบัญชีตรวจผลรวม เทียบเดือนก่อน: คนใหม่ คนออก โอที และรายการหัก|ຝ່າຍບັນຊີກວດຜົນລວມ ທຽບເດືອນກ່ອນ: ຄົນໃໝ່ ຄົນອອກ ໂອທີ ແລະ ລາຍການຫັກ|Accounting checks the totals against last month: joiners, leavers, overtime and deductions
*ผู้ทำเงินเดือนกับผู้จ่ายเป็นคนละคน แก้ตัวเลขต้องกลับไปแก้ที่ HR เท่านั้น|ຜູ້ເຮັດເງິນເດືອນກັບຜູ້ຈ່າຍເປັນຄົນລະຄົນ ແກ້ຕົວເລກຕ້ອງກັບໄປແກ້ທີ່ HR ເທົ່ານັ້ນ|One person prepares payroll and another pays it. Any change goes back to HR
#อนุมัติและจ่าย|ອະນຸມັດ ແລະ ຈ່າຍ|Approve and pay
*เจ้าของอนุมัติยอดรวมในแอปก่อนจ่าย|ເຈົ້າຂອງອະນຸມັດຍອດລວມໃນແອັບກ່ອນຈ່າຍ|The owner approves the total in the app before payment
-โอนเข้าบัญชีของพนักงานเอง จ่ายเงินสดให้เซ็นรับทีละคนพร้อมพยาน|ໂອນເຂົ້າບັນຊີຂອງພະນັກງານເອງ ຈ່າຍເງິນສົດໃຫ້ເຊັນຮັບເທື່ອລະຄົນພ້ອມພະຍານ|Transfer to the staff member's own account. For cash, each person signs in front of a witness
-HR ให้ใบแจ้งเงินเดือนกับทุกคน คำถามเรื่องยอดไปที่ HR|HR ໃຫ້ໃບແຈ້ງເງິນເດືອນກັບທຸກຄົນ ຄຳຖາມເລື່ອງຍອດໄປທີ່ HR|HR gives everyone a pay slip. Questions about the amount go to HR
-เงินที่ไม่มีคนมารับ เก็บในตู้นิรภัยพร้อมชื่อ แจ้ง HR และนำฝากธนาคารหลัง 7 วัน|ເງິນທີ່ບໍ່ມີຄົນມາຮັບ ເກັບໃນຕູ້ນິລະໄພພ້ອມຊື່ ແຈ້ງ HR ແລະ ນຳຝາກທະນາຄານຫຼັງ 7 ວັນ|Keep uncollected pay in the safe under the person's name, tell HR, and bank it after 7 days
#ลงบัญชี|ລົງບັນຊີ|Record
*ในแอปลงเฉพาะยอดรวมของโรงแรม ไม่ใส่ชื่อหรือเงินเดือนรายคน|ໃນແອັບລົງສະເພາະຍອດລວມຂອງໂຮງແຮມ ບໍ່ໃສ່ຊື່ ຫຼື ເງິນເດືອນລາຍຄົນ|In the app enter only the hotel's total, with no names or individual salaries
-แยกยอดที่ต้องส่งรัฐ: ประกันสังคมและภาษีเงินเดือน แล้วทำตาม SOP-FIN-20|ແຍກຍອດທີ່ຕ້ອງສົ່ງລັດ: ປະກັນສັງຄົມ ແລະ ອາກອນເງິນເດືອນ ແລ້ວເຮັດຕາມ SOP-FIN-20|Set aside what is owed to the state, social security and salary tax, then follow SOP-FIN-20

@fin51;SOP-FIN-20;fin;all;fin;2;;;tax
ภาษีและประกันสังคม|ອາກອນ ແລະ ປະກັນສັງຄົມ|Taxes and social security
~ยื่นครบ ตรงเวลา ไม่เสียค่าปรับ และมีหลักฐานทุกใบ|ຍື່ນຄົບ ຕົງເວລາ ບໍ່ເສຍຄ່າປັບໄໝ ແລະ ມີຫຼັກຖານທຸກໃບ|File everything on time, pay no fines and keep proof
#สิ่งที่ต้องยื่น|ສິ່ງທີ່ຕ້ອງຍື່ນ|What to file
=0;รายการ|ລາຍການ|Item;กำหนดที่ตั้งไว้ในแอป|ກຳນົດທີ່ຕັ້ງໄວ້ໃນແອັບ|Date set in the app;ใช้ตัวเลขจาก|ໃຊ້ຕົວເລກຈາກ|Figures from
+ภาษีมูลค่าเพิ่ม (10%)|ອາກອນມູນຄ່າເພີ່ມ (10%)|VAT (10%);ทุกเดือน วันที่ 15|ທຸກເດືອນ ວັນທີ 15|Monthly, by the 15th;รายงานเดือน และใบกำกับภาษีซื้อ|ລາຍງານເດືອນ ແລະ ໃບເກັບເງິນອາກອນຊື້|Monthly report and purchase tax invoices
+ประกันสังคม|ປະກັນສັງຄົມ|Social security;ทุกเดือน วันที่ 15|ທຸກເດືອນ ວັນທີ 15|Monthly, by the 15th;สรุปเงินเดือนจาก HR|ສະຫຼຸບເງິນເດືອນຈາກ HR|Payroll summary from HR
+ภาษีเงินเดือน|ອາກອນເງິນເດືອນ|Income tax on salaries;ทุกเดือน วันที่ 20|ທຸກເດືອນ ວັນທີ 20|Monthly, by the 20th;สรุปเงินเดือนจาก HR|ສະຫຼຸບເງິນເດືອນຈາກ HR|Payroll summary from HR
+ภาษีกำไรล่วงหน้า|ອາກອນກຳໄລລ່ວງໜ້າ|Advance profit tax;20 กรกฎาคม และ 20 มกราคม|20 ກໍລະກົດ ແລະ 20 ມັງກອນ|20 July and 20 January;ผู้ทำบัญชี|ຜູ້ເຮັດບັນຊີ|The accountant
+งบการเงินและภาษีกำไรประจำปี|ເອກະສານລາຍງານການເງິນ ແລະ ອາກອນກຳໄລປະຈຳປີ|Annual accounts and profit tax;31 มีนาคม|31 ມີນາ|31 March;ผู้ทำบัญชี|ຜູ້ເຮັດບັນຊີ|The accountant
#ขั้นตอนทุกเดือน|ຂັ້ນຕອນທຸກເດືອນ|Each month
-วันที่ 10 เตรียมแบบและยอด ส่งผู้ทำบัญชีตรวจ|ວັນທີ 10 ກຽມແບບ ແລະ ຍອດ ສົ່ງຜູ້ເຮັດບັນຊີກວດ|On the 10th prepare the forms and figures and send them to the accountant to check
*ใบกำกับภาษีซื้อต้องมีชื่อและเลขผู้เสียภาษีของโรงแรม จึงใช้หักภาษีได้|ໃບເກັບເງິນອາກອນຊື້ຕ້ອງມີຊື່ ແລະ ເລກປະຈຳຕົວຜູ້ເສຍອາກອນຂອງໂຮງແຮມ ຈຶ່ງໃຊ້ຫັກອາກອນໄດ້|A purchase tax invoice must carry the hotel's name and tax number before its VAT can be deducted
-เจ้าของอนุมัติ ยื่นและจ่ายก่อนกำหนดอย่างน้อย 2 วันทำการ|ເຈົ້າຂອງອະນຸມັດ ຍື່ນ ແລະ ຈ່າຍກ່ອນກຳນົດຢ່າງໜ້ອຍ 2 ວັນເຮັດການ|After the owner approves, file and pay at least 2 working days before the deadline
-เก็บใบรับแบบและใบเสร็จของรัฐ แนบรูปในแอป หมวด "ภาษีและค่าธรรมเนียมรัฐ"|ເກັບໃບຮັບແບບ ແລະ ໃບຮັບເງິນຂອງລັດ ແນບຮູບໃນແອັບ ໝວດ "ພາສີ ແລະ ຄ່າທຳນຽມລັດ"|Keep the filing slip and the state receipt, and add a photo in the app under "Taxes and state fees"
#ถ้าผิดหรือสาย|ຖ້າຜິດ ຫຼື ຊ້າ|If something is wrong or late
-แจ้งเจ้าของและผู้ทำบัญชีวันเดียวกัน ยื่นแก้โดยเร็ว ไม่รอให้เจ้าหน้าที่พบ|ແຈ້ງເຈົ້າຂອງ ແລະ ຜູ້ເຮັດບັນຊີມື້ດຽວກັນ ຍື່ນແກ້ໂດຍໄວ ບໍ່ລໍໃຫ້ເຈົ້າໜ້າທີ່ພົບ|Tell the owner and the accountant the same day and correct it quickly. Do not wait for the tax office to find it
-เจ้าหน้าที่มาตรวจ ขอดูบัตรและหนังสือ แจ้งเจ้าของทันที ให้เฉพาะเอกสารที่ขอ และจดรายการที่ให้ไป|ເຈົ້າໜ້າທີ່ມາກວດ ຂໍເບິ່ງບັດ ແລະ ໜັງສື ແຈ້ງເຈົ້າຂອງທັນທີ ໃຫ້ສະເພາະເອກະສານທີ່ຂໍ ແລະ ຈົດລາຍການທີ່ໃຫ້ໄປ|If officers come to inspect, ask for their card and letter, tell the owner at once, hand over only what they ask for and list it
!ให้ผู้ทำบัญชียืนยันก่อนใช้: แหล่งข้อมูลบอกวันยื่นภาษีมูลค่าเพิ่มต่างกัน (วันที่ 15 หรือ 20) และกฎหมายภาษีเงินได้ฉบับใหม่เริ่มใช้กลางปี 2026 แก้วันในแอปได้ที่หน้า "ตั้งค่า"|ໃຫ້ຜູ້ເຮັດບັນຊີຢືນຢັນກ່ອນໃຊ້: ແຫຼ່ງຂໍ້ມູນບອກວັນຍື່ນອາກອນມູນຄ່າເພີ່ມຕ່າງກັນ (ວັນທີ 15 ຫຼື 20) ແລະ ກົດໝາຍອາກອນລາຍໄດ້ສະບັບໃໝ່ເລີ່ມໃຊ້ກາງປີ 2026 ແກ້ວັນໃນແອັບໄດ້ທີ່ໜ້າ "ຕັ້ງຄ່າ"|Have the accountant confirm first: sources disagree on the VAT date (15th or 20th), and a new income tax law applies from mid-2026. Change the dates in the app under "Settings"

@fin52;PLN-FIN-01;fin;all;fin;2;;;tax
ปฏิทินงานบัญชีการเงิน|ປະຕິທິນວຽກບັນຊີການເງິນ|Finance calendar
~รู้ว่าวันนี้ต้องทำอะไร คู่กับ Checklist ในแอป|ຮູ້ວ່າມື້ນີ້ຕ້ອງເຮັດຫຍັງ ຄູ່ກັບ Checklist ໃນແອັບ|Know what is due today. Goes with the checklists in the app
#ทุกวัน|ທຸກມື້|Every day
=0;เวลา|ເວລາ|Time;งาน|ວຽກ|Job;ดู|ເບິ່ງ|See
+08:30–11:00;ตรวจรายรับของเมื่อวาน และประกาศอัตราแลกเปลี่ยน|ກວດລາຍຮັບຂອງມື້ວານ ແລະ ປະກາດອັດຕາແລກປ່ຽນ|Check yesterday's income and post the exchange rate;SOP-FIN-01, SOP-FIN-03
+11:00–12:00;ไปฝากธนาคาร|ໄປຝາກທະນາຄານ|Go to the bank;SOP-FIN-02
+13:00–15:30;ตรวจบิล บันทึกรายจ่าย และส่งขออนุมัติ|ກວດບິນ ບັນທຶກລາຍຈ່າຍ ແລະ ສົ່ງຂໍອະນຸມັດ|Check bills, enter expenses and send requests;SOP-FIN-06, SOP-FIN-10
+15:30–17:00;ติดตามลูกหนี้ นับเงินสดย่อย เก็บแฟ้ม และล็อกตู้|ຕິດຕາມລູກໜີ້ ນັບເງິນສົດຍ່ອຍ ເກັບແຟ້ມ ແລະ ລັອກຕູ້|Chase debtors, count petty cash, file papers and lock the safe;SOP-FIN-07, SOP-FIN-14
#ทุกสัปดาห์|ທຸກອາທິດ|Every week
=0;วัน|ມື້|Day;งาน|ວຽກ|Job;ดู|ເບິ່ງ|See
+จันทร์|ຈັນ|Monday;รวมบิลที่ต้องจ่าย ส่งเจ้าของอนุมัติ|ລວມບິນທີ່ຕ້ອງຈ່າຍ ສົ່ງເຈົ້າຂອງອະນຸມັດ|Gather bills to pay and send them to the owner;SOP-FIN-10
+พุธ|ພຸດ|Wednesday;จ่ายผู้ขาย และสุ่มนับเงินทอนกับสต๊อก|ຈ່າຍຜູ້ຂາຍ ແລະ ສຸ່ມນັບເງິນທອນກັບສະຕັອກ|Pay suppliers, and surprise counts of floats and stock;SOP-FIN-22
+ศุกร์|ສຸກ|Friday;กระทบยอดธนาคาร เคลียร์เงินทดรอง และส่งสรุปให้เจ้าของ|ກວດທຽບທະນາຄານ ສະສາງເງິນທົດລອງ ແລະ ສົ່ງສະຫຼຸບໃຫ້ເຈົ້າຂອງ|Reconcile the bank, settle advances and send the owner a summary;SOP-FIN-16
#ทุกเดือน|ທຸກເດືອນ|Every month
=0;วันที่|ວັນທີ|Date;งาน|ວຽກ|Job;ดู|ເບິ່ງ|See
+1–2;นับสต๊อก|ນັບສະຕັອກ|Stock count;SOP-FIN-11
+5;จ่ายเงินเดือน และกระทบยอดทุกบัญชี|ຈ່າຍເງິນເດືອນ ແລະ ກວດທຽບທຸກບັນຊີ|Pay salaries and reconcile every account;SOP-FIN-19
+10;ส่งรายงานเดือน และล็อกเดือน|ສົ່ງລາຍງານເດືອນ ແລະ ລັອກເດືອນ|Send the monthly report and lock the month;SOP-FIN-17
+15;ประกันสังคม และภาษีมูลค่าเพิ่ม|ປະກັນສັງຄົມ ແລະ ອາກອນມູນຄ່າເພີ່ມ|Social security and VAT;SOP-FIN-20
+20;ภาษีเงินเดือน|ອາກອນເງິນເດືອນ|Income tax on salaries;SOP-FIN-20
#ทุกปี|ທຸກປີ|Every year
=0;เมื่อไร|ເມື່ອໃດ|When;งาน|ວຽກ|Job;ดู|ເບິ່ງ|See
+20 มกราคม และ 20 กรกฎาคม|20 ມັງກອນ ແລະ 20 ກໍລະກົດ|20 January and 20 July;ภาษีกำไรล่วงหน้า|ອາກອນກຳໄລລ່ວງໜ້າ|Advance profit tax;SOP-FIN-20
+มกราคม|ມັງກອນ|January;นับทรัพย์สิน|ນັບຊັບສິນ|Count the assets;SOP-FIN-12
+31 มีนาคม|31 ມີນາ|31 March;งบการเงินและภาษีประจำปี|ເອກະສານລາຍງານການເງິນ ແລະ ອາກອນປະຈຳປີ|Annual accounts and tax return;SOP-FIN-20
+กันยายน|ກັນຍາ|September;ต่อประกันภัย ใบอนุญาต และสัญญา|ຕໍ່ປະກັນໄພ ໃບອະນຸຍາດ ແລະ ສັນຍາ|Renew insurance, licences and contracts;PLN-ENG-02
+30 พฤศจิกายน|30 ພະຈິກ|30 November;ส่งงบปีหน้า|ສົ່ງງົບປີໜ້າ|Send next year's budget;SOP-FIN-18
.วันยื่นภาษีและประกันสังคม ให้ผู้ทำบัญชียืนยันทุกต้นปี|ວັນຍື່ນອາກອນ ແລະ ປະກັນສັງຄົມ ໃຫ້ຜູ້ເຮັດບັນຊີຢືນຢັນທຸກຕົ້ນປີ|Have the accountant confirm the tax and social security dates at the start of each year

@fin60;POL-FIN-02;fin;all;fin;2;;;rule
แบ่งหน้าที่และการควบคุมภายใน|ແບ່ງໜ້າທີ່ ແລະ ການຄວບຄຸມພາຍໃນ|Separation of duties and controls
~ไม่มีใครทำเรื่องเงินคนเดียวตั้งแต่ต้นจนจบ เพื่อปกป้องทั้งโรงแรมและพนักงาน|ບໍ່ມີໃຜເຮັດເລື່ອງເງິນຄົນດຽວແຕ່ຕົ້ນຈົນຈົບ ເພື່ອປົກປ້ອງທັງໂຮງແຮມ ແລະ ພະນັກງານ|No one handles money alone from start to finish. It protects the hotel and the staff
#ใครห้ามทำคู่กัน|ໃຜຫ້າມເຮັດຄູ່ກັນ|Jobs that must be split
=0;งาน|ວຽກ|Job;คนที่ 1|ຄົນທີ 1|First person;คนที่ 2|ຄົນທີ 2|Second person
+รับเงินจากแขก|ຮັບເງິນຈາກແຂກ|Taking money from guests;ฟรอนต์ บาร์ รับและปิดยอด|ພະແນກຕ້ອນຮັບ ບາ ຮັບ ແລະ ປິດຍອດ|Front desk or bar takes and totals it;ฝ่ายบัญชีนับและตรวจ|ຝ່າຍບັນຊີນັບ ແລະ ກວດ|Accounting counts and checks it
+ซื้อของ|ຊື້ຂອງ|Buying;แผนกขอ ผู้จัดการอนุมัติ|ພະແນກຂໍ ຜູ້ຈັດການອະນຸມັດ|Department asks, manager approves;คลังรับของ ฝ่ายบัญชีจ่าย|ສາງຮັບຂອງ ຝ່າຍບັນຊີຈ່າຍ|Store receives, accounting pays
+โอนเงินธนาคาร|ໂອນເງິນທະນາຄານ|Bank transfers;ฝ่ายบัญชีทำรายการ|ຝ່າຍບັນຊີເຮັດລາຍການ|Accounting prepares;เจ้าของกดยืนยัน|ເຈົ້າຂອງກົດຢືນຢັນ|The owner releases
+เงินเดือน|ເງິນເດືອນ|Payroll;HR คำนวณ|HR ຄິດໄລ່|HR works it out;ฝ่ายบัญชีจ่าย|ຝ່າຍບັນຊີຈ່າຍ|Accounting pays
+กระทบยอดธนาคาร|ກວດທຽບທະນາຄານ|Bank reconciliation;ฝ่ายบัญชีทำ|ຝ່າຍບັນຊີເຮັດ|Accounting prepares;ผู้จัดการหรือเจ้าของตรวจ|ຜູ້ຈັດການ ຫຼື ເຈົ້າຂອງກວດ|Manager or owner checks
-มีพนักงานบัญชีคนเดียว เจ้าของหรือผู้จัดการต้องทำหน้าที่คนที่ 2 และสุ่มตรวจทุกเดือน|ມີພະນັກງານບັນຊີຄົນດຽວ ເຈົ້າຂອງ ຫຼື ຜູ້ຈັດການຕ້ອງເຮັດໜ້າທີ່ຄົນທີ 2 ແລະ ສຸ່ມກວດທຸກເດືອນ|With only one accountant, the owner or manager must be the second person and spot-check every month
#ธนาคารและรหัส|ທະນາຄານ ແລະ ລະຫັດ|Bank access and codes
*บัญชีธนาคารและ QR เป็นชื่อกิจการเท่านั้น ห้ามใช้บัญชีส่วนตัวรับเงินของโรงแรม|ບັນຊີທະນາຄານ ແລະ QR ເປັນຊື່ກິດຈະການເທົ່ານັ້ນ ຫ້າມໃຊ້ບັນຊີສ່ວນໂຕຮັບເງິນຂອງໂຮງແຮມ|Bank accounts and QR codes are in the business name only. Never receive hotel money in a personal account
*ห้ามใช้รหัส โทเคน หรือโทรศัพท์ยืนยันของคนอื่น แม้จะรีบ|ຫ້າມໃຊ້ລະຫັດ ໂທເຄັນ ຫຼື ໂທລະສັບຢືນຢັນຂອງຄົນອື່ນ ເຖິງຈະຮີບ|Never use another person's code, token or confirming phone, even in a hurry
-คนลาออกหรือย้ายงาน ปิดรหัสแอปและสิทธิ์ธนาคารในวันนั้น|ຄົນລາອອກ ຫຼື ຍ້າຍວຽກ ປິດລະຫັດແອັບ ແລະ ສິດທະນາຄານໃນມື້ນັ້ນ|When someone leaves or moves, close their app code and bank access that day
-ทบทวนคนถือกุญแจ คนลงนาม และคนที่มีรหัสทุกเดือน|ທົບທວນຄົນຖືກະແຈ ຄົນລົງນາມ ແລະ ຄົນທີ່ມີລະຫັດທຸກເດືອນ|Review key holders, signatories and app codes every month
#พักงาน|ພັກວຽກ|Time off
-พนักงานบัญชีลาพักอย่างน้อย 5 วันติดกันปีละครั้ง ให้คนอื่นทำแทน เป็นการตรวจงานไปในตัว|ພະນັກງານບັນຊີລາພັກຢ່າງໜ້ອຍ 5 ມື້ຕິດຕໍ່ກັນປີລະເທື່ອ ໃຫ້ຄົນອື່ນເຮັດແທນ ເປັນການກວດວຽກໄປໃນໂຕ|Accounting staff take at least 5 days off in a row once a year while someone else covers. It also works as a check
-ส่งต่องานด้วย FRM-FIN-15 ทุกครั้ง|ສົ່ງຕໍ່ວຽກດ້ວຍ FRM-FIN-15 ທຸກຄັ້ງ|Always hand over with FRM-FIN-15

@fin61;SOP-FIN-21;fin;all;fin;2;;;rule
จัดเก็บเอกสารบัญชี|ຈັດເກັບເອກະສານບັນຊີ|Filing accounting papers
~หาเอกสารใบไหนก็ได้ภายใน 5 นาที และพร้อมให้ตรวจเสมอ|ຫາເອກະສານໃບໃດກໍ່ໄດ້ພາຍໃນ 5 ນາທີ ແລະ ພ້ອມໃຫ້ກວດສະເໝີ|Find any paper within 5 minutes and always be ready for an inspection
#เก็บอย่างไร|ເກັບແນວໃດ|How to file
=0;แฟ้ม|ແຟ້ມ|File;มีอะไร|ມີຫຍັງ|What is inside;เรียงตาม|ລຽງຕາມ|Sorted by
+1 รายรับ|1 ລາຍຮັບ|1 Income;ชุดเอกสารของวัน ใบฝากธนาคาร|ຊຸດເອກະສານຂອງມື້ ໃບຝາກທະນາຄານ|The day's set, deposit slips;วันที่|ວັນທີ|Date
+2 รายจ่าย|2 ລາຍຈ່າຍ|2 Expenses;ใบสำคัญจ่าย บิล สลิปโอน|ໃບສຳຄັນຈ່າຍ ບິນ ສະລິບໂອນ|Vouchers, bills, transfer slips;เลขที่ใบสำคัญ|ເລກທີໃບສຳຄັນ|Voucher number
+3 ธนาคาร|3 ທະນາຄານ|3 Bank;รายการเดินบัญชี ใบกระทบยอด|ລາຍການເດີນບັນຊີ ໃບກວດທຽບ|Statements, reconciliations;บัญชีและเดือน|ບັນຊີ ແລະ ເດືອນ|Account and month
+4 ภาษี|4 ອາກອນ|4 Tax;แบบที่ยื่น ใบเสร็จรัฐ ใบกำกับภาษี|ແບບທີ່ຍື່ນ ໃບຮັບເງິນລັດ ໃບເກັບເງິນອາກອນ|Returns, state receipts, tax invoices;ประเภทและเดือน|ປະເພດ ແລະ ເດືອນ|Type and month
+5 สัญญาและทรัพย์สิน|5 ສັນຍາ ແລະ ຊັບສິນ|5 Contracts and assets;สัญญา ใบอนุญาต ประกันภัย ทะเบียนทรัพย์สิน|ສັນຍາ ໃບອະນຸຍາດ ປະກັນໄພ ທະບຽນຊັບສິນ|Contracts, licences, insurance, asset register;ชื่อคู่สัญญา|ຊື່ຄູ່ສັນຍາ|Name of the other party
+6 รายงาน|6 ລາຍງານ|6 Reports;รายงานเดือน งบประมาณ งบการเงิน|ລາຍງານເດືອນ ງົບປະມານ ເອກະສານລາຍງານການເງິນ|Monthly reports, budget, annual accounts;เดือนและปี|ເດືອນ ແລະ ປີ|Month and year
-เก็บเข้าแฟ้มวันเดียวกัน ใบเสร็จที่ตัวหนังสือจาง ให้ถ่ายสำเนาแนบ|ເກັບເຂົ້າແຟ້ມມື້ດຽວກັນ ໃບຮັບເງິນທີ່ຕົວໜັງສືຈາງ ໃຫ້ຖ່າຍສຳເນົາແນບ|File the same day. Attach a photocopy of receipts that fade
*ตู้เอกสารล็อก ดูได้เฉพาะฝ่ายบัญชีและเจ้าของ คนอื่นขอดูต้องจดชื่อ|ຕູ້ເອກະສານລັອກ ເບິ່ງໄດ້ສະເພາະຝ່າຍບັນຊີ ແລະ ເຈົ້າຂອງ ຄົນອື່ນຂໍເບິ່ງຕ້ອງຈົດຊື່|Keep the cabinet locked, for accounting and the owner only. Anyone else who looks signs for it
#เก็บนานเท่าไร|ເກັບດົນເທົ່າໃດ|How long to keep
-เก็บเอกสารบัญชีและภาษีอย่างน้อย 10 ปี สัญญาเก็บ 10 ปีหลังหมดอายุ ทะเบียนทรัพย์สินเก็บตลอด|ເກັບເອກະສານບັນຊີ ແລະ ອາກອນຢ່າງໜ້ອຍ 10 ປີ ສັນຍາເກັບ 10 ປີຫຼັງໝົດອາຍຸ ທະບຽນຊັບສິນເກັບຕະຫຼອດ|Keep accounting and tax papers at least 10 years, contracts 10 years after they end, and the asset register for good
*ทำลายได้เมื่อครบกำหนดและเจ้าของเซ็นรายการแล้วเท่านั้น ใช้เครื่องย่อย|ທຳລາຍໄດ້ເມື່ອຄົບກຳນົດ ແລະ ເຈົ້າຂອງເຊັນລາຍການແລ້ວເທົ່ານັ້ນ ໃຊ້ເຄື່ອງຍ່ອຍເຈ້ຍ|Destroy only after that time and with the owner's signature on the list. Use a shredder
-สำรองข้อมูล: ดาวน์โหลดรายงาน CSV จากแอปทุกเดือน เก็บในที่เก็บข้อมูลของโรงแรมอีกแห่ง|ສຳຮອງຂໍ້ມູນ: ດາວໂຫຼດລາຍງານ CSV ຈາກແອັບທຸກເດືອນ ເກັບໃນບ່ອນເກັບຂໍ້ມູນຂອງໂຮງແຮມອີກແຫ່ງ|Backup: download the CSV reports from the app every month and keep them in a second hotel storage place
!10 ปีเป็นตัวเลขที่ตั้งไว้ให้ปลอดภัย ยังไม่พบตัวบทที่ระบุชัด ให้ผู้ทำบัญชียืนยันระยะเวลาตามกฎหมายบัญชีของ สปป ลาว|10 ປີເປັນຕົວເລກທີ່ຕັ້ງໄວ້ໃຫ້ປອດໄພ ຍັງບໍ່ພົບມາດຕາທີ່ລະບຸຊັດເຈນ ໃຫ້ຜູ້ເຮັດບັນຊີຢືນຢັນໄລຍະເວລາຕາມກົດໝາຍວ່າດ້ວຍການບັນຊີຂອງ ສປປ ລາວ|The 10 years is a cautious choice. No clear legal text was found, so have the accountant confirm the period under the Lao accounting law

@fin62;POL-FIN-03;fin;all;fin;2;;;rule
ป้องกันทุจริตและผลประโยชน์ทับซ้อน|ປ້ອງກັນທຸດຈະລິດ ແລະ ຜົນປະໂຫຍດທັບຊ້ອນ|Preventing fraud and conflicts of interest
~ซื่อสัตย์ต่อแขก ผู้ขาย และกันเอง และแจ้งได้โดยไม่ต้องกลัว|ຊື່ສັດຕໍ່ແຂກ ຜູ້ຂາຍ ແລະ ກັນເອງ ແລະ ແຈ້ງໄດ້ໂດຍບໍ່ຕ້ອງຢ້ານ|Be honest with guests, suppliers and each other, and speak up without fear
#ห้ามทำ|ຫ້າມເຮັດ|Never
*รับเงิน ของขวัญ ส่วนลดส่วนตัว หรือค่านายหน้าจากผู้ขาย|ຮັບເງິນ ຂອງຂວັນ ສ່ວນຫຼຸດສ່ວນໂຕ ຫຼື ຄ່ານາຍໜ້າຈາກຜູ້ຂາຍ|Take money, gifts, personal discounts or commission from suppliers
*ทำบิลปลอม แก้ตัวเลข หรือใช้ใบเสร็จส่วนตัวมาเบิก|ເຮັດບິນປອມ ແກ້ຕົວເລກ ຫຼື ໃຊ້ໃບຮັບເງິນສ່ວນໂຕມາເບີກ|Make false bills, change figures or claim personal receipts
*จ่ายเงินหรือให้ของแก่เจ้าหน้าที่เพื่อให้เรื่องเร็วขึ้น|ຈ່າຍເງິນ ຫຼື ໃຫ້ຂອງແກ່ເຈົ້າໜ້າທີ່ເພື່ອໃຫ້ເລື່ອງໄວຂຶ້ນ|Pay or give anything to officials to speed things up
#เปิดเผย|ເປີດເຜີຍ|Declare
-บอกเจ้าของเป็นหนังสือ เมื่อญาติหรือเพื่อนสนิทเป็นผู้ขาย และไม่ร่วมตัดสินเรื่องนั้น|ບອກເຈົ້າຂອງເປັນໜັງສື ເມື່ອຍາດພີ່ນ້ອງ ຫຼື ໝູ່ສະໜິດເປັນຜູ້ຂາຍ ແລະ ບໍ່ຮ່ວມຕັດສິນເລື່ອງນັ້ນ|Tell the owner in writing when a relative or close friend is a supplier, and stay out of that decision
#สัญญาณเตือน|ສັນຍານເຕືອນ|Warning signs
-บิลเลขเรียงกันจากผู้ขายรายเดียว ยอดพอดีใต้วงเงิน หรือบิลไม่มีที่อยู่และเบอร์โทร|ບິນເລກລຽງກັນຈາກຜູ້ຂາຍລາຍດຽວ ຍອດພໍດີໃຕ້ວົງເງິນ ຫຼື ບິນບໍ່ມີທີ່ຢູ່ ແລະ ເບີໂທ|Bills from one supplier with numbers in a row, amounts just under the limit, or no address and phone
-ข้อความเร่งให้โอนเงินหรือเปลี่ยนบัญชี แม้ดูเหมือนมาจากเจ้าของ ให้โทรยืนยันก่อน|ຂໍ້ຄວາມເລັ່ງໃຫ້ໂອນເງິນ ຫຼື ປ່ຽນບັນຊີ ເຖິງຈະຄືມາຈາກເຈົ້າຂອງ ໃຫ້ໂທຢືນຢັນກ່ອນ|An urgent message to send money or change an account, even one that seems to come from the owner. Call to confirm first
-บิลยกเลิกหรือส่วนลดมากผิดปกติในกะเดียว หรือพนักงานไม่ยอมลาพัก|ບິນຍົກເລີກ ຫຼື ສ່ວນຫຼຸດຫຼາຍຜິດປົກກະຕິໃນກະດຽວ ຫຼື ພະນັກງານບໍ່ຍອມລາພັກ|Unusually many voids or discounts on one shift, or someone who never takes leave
#เมื่อสงสัย|ເມື່ອສົງໄສ|If you suspect something
-แจ้งเจ้าของโดยตรง จะไม่บอกชื่อก็ได้ ผู้แจ้งโดยสุจริตไม่ถูกลงโทษ|ແຈ້ງເຈົ້າຂອງໂດຍກົງ ຈະບໍ່ບອກຊື່ກໍ່ໄດ້ ຜູ້ແຈ້ງດ້ວຍຄວາມບໍລິສຸດໃຈບໍ່ຖືກລົງໂທດ|Tell the owner directly, without your name if you wish. Nobody is punished for an honest report
*ไม่สอบสวนเอง ไม่กล่าวหา เก็บเอกสารตัวจริงและภาพกล้อง เจ้าของตัดสินขั้นต่อไปกับ HR|ບໍ່ສອບສວນເອງ ບໍ່ກ່າວຫາ ເກັບເອກະສານໂຕຈິງ ແລະ ພາບກ້ອງ ເຈົ້າຂອງຕັດສິນຂັ້ນຕໍ່ໄປກັບ HR|Do not investigate or accuse anyone yourself. Keep the original papers and camera footage. The owner decides the next step with HR

@fin63;SOP-FIN-22;fin;all;fin;2;;;rule
สุ่มตรวจเงินสดและสต๊อก|ສຸ່ມກວດເງິນສົດ ແລະ ສະຕັອກ|Surprise checks of cash and stock
~ตรวจเท่ากันทุกคน เพื่อให้ระบบน่าเชื่อถือ ไม่ใช่เพื่อจับผิด|ກວດເທົ່າກັນທຸກຄົນ ເພື່ອໃຫ້ລະບົບໜ້າເຊື່ອຖື ບໍ່ແມ່ນເພື່ອຈັບຜິດ|Everyone is checked alike, to keep the system trusted, not to catch people out
#วางแผน|ວາງແຜນ|Plan
-ไม่แจ้งล่วงหน้า เปลี่ยนวันและเวลา ครอบคลุมทุกกะและทุกจุดขายอย่างน้อยเดือนละครั้ง|ບໍ່ແຈ້ງລ່ວງໜ້າ ປ່ຽນວັນ ແລະ ເວລາ ຄອບຄຸມທຸກກະ ແລະ ທຸກຈຸດຂາຍຢ່າງໜ້ອຍເດືອນລະເທື່ອ|Give no notice, vary the day and time, and cover every shift and outlet at least once a month
-ใครตรวจใคร: ฝ่ายบัญชีตรวจฟรอนต์ บาร์ และคลัง ผู้จัดการหรือเจ้าของตรวจฝ่ายบัญชี|ໃຜກວດໃຜ: ຝ່າຍບັນຊີກວດພະແນກຕ້ອນຮັບ ບາ ແລະ ສາງ ຜູ້ຈັດການ ຫຼື ເຈົ້າຂອງກວດຝ່າຍບັນຊີ|Accounting checks the front desk, bar and store. The manager or owner checks accounting
#ตรวจเงินสด|ກວດເງິນສົດ|Cash
*ผู้ถือเงินอยู่ด้วยตลอดและเป็นคนหยิบเงินเอง ผู้ตรวจนับด้วยตาและจดใน FRM-FIN-02|ຜູ້ຖືເງິນຢູ່ນຳຕະຫຼອດ ແລະ ເປັນຄົນຢິບເງິນເອງ ຜູ້ກວດນັບດ້ວຍຕາ ແລະ ຈົດໃນ FRM-FIN-02|The holder stays the whole time and handles the money. The checker counts by eye and writes on FRM-FIN-02
-เทียบกับยอดในแอปหรือรายงาน ณ เวลานั้น รวมใบเสร็จที่ยังไม่บันทึก|ທຽບກັບຍອດໃນແອັບ ຫຼື ລາຍງານ ໃນເວລານັ້ນ ລວມໃບຮັບເງິນທີ່ຍັງບໍ່ບັນທຶກ|Compare with the app or report at that moment, including receipts not yet entered
-ทั้งสองคนเซ็น ผู้ถือเงินได้เงินคืนครบต่อหน้า|ທັງສອງຄົນເຊັນ ຜູ້ຖືເງິນໄດ້ເງິນຄືນຄົບຕໍ່ໜ້າ|Both sign, and the holder gets all the money back there and then
#ตรวจสต๊อก|ກວດສະຕັອກ|Stock
-เลือก 10 รายการราคาสูง เช่น เหล้า เนื้อ และของใช้ในห้องพัก นับทั้งคลังและจุดใช้งาน|ເລືອກ 10 ລາຍການລາຄາສູງ ເຊັ່ນ ເຫຼົ້າ ຊີ້ນ ແລະ ຂອງໃຊ້ໃນຫ້ອງພັກ ນັບທັງສາງ ແລະ ຈຸດໃຊ້ງານ|Pick 10 high-value items, such as spirits, meat and room supplies, and count both the store and where they are used
#หลังตรวจ|ຫຼັງກວດ|Afterwards
-จดผลใน Checklist ของฝ่ายบัญชี ยอดต่างทำตาม SOP-FIN-05|ຈົດຜົນໃນ Checklist ຂອງຝ່າຍບັນຊີ ຍອດຕ່າງເຮັດຕາມ SOP-FIN-05|Note the result in the accounting checklist. For differences follow SOP-FIN-05

@fin64;FRM-FIN-15;fin;all;fin;2;;;rule
ใบส่งต่องานบัญชีการเงิน|ໃບສົ່ງຕໍ່ວຽກບັນຊີການເງິນ|Finance handover
~ใช้เมื่อลาพัก ย้ายงาน หรือลาออก งานเดินต่อได้ในวันถัดไป|ໃຊ້ເມື່ອລາພັກ ຍ້າຍວຽກ ຫຼື ລາອອກ ວຽກເດີນຕໍ່ໄດ້ໃນມື້ຕໍ່ໄປ|For leave, a move or a resignation, so work goes on the next day
?ผู้ส่ง ผู้รับ และวันที่|ຜູ້ສົ່ງ ຜູ້ຮັບ ແລະ ວັນທີ|From, to and date
#นับและส่งมอบ|ນັບ ແລະ ສົ່ງມອບ|Counted and handed over
&เงินสดย่อย นับได้ (กีบ)|ເງິນສົດຍ່ອຍ ນັບໄດ້ (ກີບ)|Petty cash counted (kip)
&เงินในตู้นิรภัย นับได้|ເງິນໃນຕູ້ນິລະໄພ ນັບໄດ້|Cash in the safe
&กุญแจ เลขที่|ກະແຈ ເລກທີ|Keys, numbers
^เปลี่ยนรหัสตู้นิรภัยแล้ว|ປ່ຽນລະຫັດຕູ້ນິລະໄພແລ້ວ|Safe code changed
^เปลี่ยนสิทธิ์ธนาคารและรหัสแอปแล้ว|ປ່ຽນສິດທະນາຄານ ແລະ ລະຫັດແອັບແລ້ວ|Bank access and app code changed
&สมุดใบเสร็จ เลขสุดท้ายที่ใช้|ປຶ້ມໃບຮັບເງິນ ເລກສຸດທ້າຍທີ່ໃຊ້|Receipt book, last number used
#งานค้าง|ວຽກຄ້າງ|Open work
=5;เรื่อง|ເລື່ອງ|Matter;ทำถึงไหน|ເຮັດຮອດໃສ|How far;ครบกำหนด|ຄົບກຳນົດ|Due;ติดต่อใคร|ຕິດຕໍ່ໃຜ|Contact
^บิลครบกำหนดใน 14 วัน พิมพ์จากแอปแล้ว|ບິນຄົບກຳນົດໃນ 14 ວັນ ພິມຈາກແອັບແລ້ວ|Bills due within 14 days printed from the app
^ลูกหนี้ เงินทดรอง และมัดจำ พิมพ์จากแอปหรือแนบทะเบียนแล้ว|ລູກໜີ້ ເງິນທົດລອງ ແລະ ມັດຈຳ ພິມຈາກແອັບ ຫຼື ແນບທະບຽນແລ້ວ|Debtors, advances and deposits printed or registers attached
%ผู้ส่ง|ຜູ້ສົ່ງ|From;ผู้รับ|ຜູ້ຮັບ|To;ผู้จัดการหรือเจ้าของ|ຜູ້ຈັດການ ຫຼື ເຈົ້າຂອງ|Manager or owner
`);
