/* Accounting documents, part 1: income and cash, payments, purchasing. How to write them is at the top of docs.js.
   The ninth field of a header is the group (FING in fin-data.js). "fin" as who sees it means accounting and the owner only. */
docs(`
@fin01;SOP-FIN-01;fin;all;fin;2;;;cash
ตรวจรายรับประจำวัน|ກວດລາຍຮັບປະຈຳວັນ|Daily revenue audit
~รู้ยอดจริงของเมื่อวานก่อน 11:00 และพบยอดผิดตั้งแต่วันแรก|ຮູ້ຍອດຈິງຂອງມື້ວານກ່ອນ 11:00 ແລະ ພົບຍອດຜິດຕັ້ງແຕ່ມື້ທຳອິດ|Know yesterday's true figures before 11:00, and find mistakes on day one
#รับเอกสารจากฟรอนต์|ຮັບເອກະສານຈາກພະແນກຕ້ອນຮັບ|Collect from the front desk
*เปิดซองเงินในตู้นิรภัยพร้อมพนักงานฟรอนต์ นับต่อหน้ากัน แล้วเซ็นทั้งสองคนใน FRM-FIN-02|ເປີດຊອງເງິນໃນຕູ້ນິລະໄພພ້ອມພະນັກງານຕ້ອນຮັບ ນັບຕໍ່ໜ້າກັນ ແລ້ວເຊັນທັງສອງຄົນໃນ FRM-FIN-02|Open the sealed envelope from the safe with a front desk colleague, count together and both sign FRM-FIN-02
-รับรายงานปิดยอดกลางคืน รายงานขายอาหารและบาร์ สลิปบัตร และรายการโอน ตาม SOP-FO-04|ຮັບລາຍງານປິດຍອດກາງຄືນ ລາຍງານຂາຍອາຫານ ແລະ ບາ ສະລິບບັດ ແລະ ລາຍການໂອນ ຕາມ SOP-FO-04|Collect the night audit report, food and bar sales reports, card slips and transfer list made under SOP-FO-04
#ตรวจยอดขาย|ກວດຍອດຂາຍ|Check the sales
*จำนวนห้องที่ขายต้องตรงกับสถานะห้องของแม่บ้าน ห้องที่มีคนพักแต่ไม่มียอด ให้ถามทันที|ຈຳນວນຫ້ອງທີ່ຂາຍຕ້ອງກົງກັບສະຖານະຫ້ອງຂອງແມ່ບ້ານ ຫ້ອງທີ່ມີຄົນພັກແຕ່ບໍ່ມີຍອດ ໃຫ້ຖາມທັນທີ|Rooms sold must match housekeeping's room status. Ask at once about an occupied room with no charge
-ราคาห้องที่ต่ำกว่าราคาประกาศ ห้องฟรี และห้องใช้ภายใน ต้องมีชื่อผู้อนุมัติ|ລາຄາຫ້ອງທີ່ຕ່ຳກວ່າລາຄາປະກາດ ຫ້ອງຟຣີ ແລະ ຫ້ອງໃຊ້ພາຍໃນ ຕ້ອງມີຊື່ຜູ້ອະນຸມັດ|Rates below the posted price, free rooms and house use rooms need the name of the person who approved them
-ตรวจเลขที่บิลและใบเสร็จให้เรียงครบ เลขที่หายต้องมีคำอธิบาย|ກວດເລກທີບິນ ແລະ ໃບຮັບເງິນໃຫ້ລຽງຄົບ ເລກທີຫາຍຕ້ອງມີຄຳອະທິບາຍ|Check that bill and receipt numbers run on. Every missing number needs an explanation
*บิลยกเลิก ส่วนลด และคืนเงิน ต้องมีเหตุผลและลายเซ็นผู้จัดการ ดู SOP-FIN-09|ບິນຍົກເລີກ ສ່ວນຫຼຸດ ແລະ ຄືນເງິນ ຕ້ອງມີເຫດຜົນ ແລະ ລາຍເຊັນຜູ້ຈັດການ ເບິ່ງ SOP-FIN-09|Voids, discounts and refunds need a reason and the manager's signature. See SOP-FIN-09
#ตรวจเงินที่รับ|ກວດເງິນທີ່ຮັບ|Check the money
-รวมสลิปบัตรให้ตรงกับยอดปิดเครื่อง และดูยอดโอนในบัญชีธนาคารจริง ดู SOP-FIN-04|ລວມສະລິບບັດໃຫ້ກົງກັບຍອດປິດເຄື່ອງ ແລະ ເບິ່ງຍອດໂອນໃນບັນຊີທະນາຄານຈິງ ເບິ່ງ SOP-FIN-04|Add the card slips to the terminal total, and look for each transfer in the real bank account. See SOP-FIN-04
-แยกเงินมัดจำที่รับใหม่ กับมัดจำเก่าที่ตัดเป็นค่าห้องของวันนั้น|ແຍກເງິນມັດຈຳທີ່ຮັບໃໝ່ ກັບມັດຈຳເກົ່າທີ່ຕັດເປັນຄ່າຫ້ອງຂອງມື້ນັ້ນ|Separate new deposits from earlier deposits used for that day's rooms
#บันทึกและส่ง|ບັນທຶກ ແລະ ສົ່ງ|Record and send
*บันทึกในแอป หน้า "รายรับ" แนบรูปรายงาน แอปจะบอกยอดต่างทันที|ບັນທຶກໃນແອັບ ໜ້າ "ລາຍຮັບ" ແນບຮູບລາຍງານ ແອັບຈະບອກຍອດຕ່າງທັນທີ|Enter it in the app under "Income" with a photo of the report. The app shows any difference at once
-ยอดต่างทุกจำนวนต้องเขียนสาเหตุ แล้วทำตาม SOP-FIN-05|ຍອດຕ່າງທຸກຈຳນວນຕ້ອງຂຽນສາເຫດ ແລ້ວເຮັດຕາມ SOP-FIN-05|Write the reason for any difference, then follow SOP-FIN-05
-เก็บเอกสารของวันเป็นชุดเดียว เรียงตามวันที่|ເກັບເອກະສານຂອງມື້ເປັນຊຸດດຽວ ລຽງຕາມວັນທີ|File the day's papers as one set, by date
.แอปใช้ไม่ได้ ให้กรอก FRM-FIN-01 แล้วบันทึกย้อนหลังในวันเดียวกัน|ແອັບໃຊ້ບໍ່ໄດ້ ໃຫ້ຕື່ມ FRM-FIN-01 ແລ້ວບັນທຶກຄືນໃນມື້ດຽວກັນ|If the app is down, fill in FRM-FIN-01 and enter it later the same day

@fin02;SOP-FIN-02;fin;all;fin;2;;;cash
เงินสด ตู้นิรภัย และการฝากธนาคาร|ເງິນສົດ ຕູ້ນິລະໄພ ແລະ ການຝາກທະນາຄານ|Cash, safe and bank deposits
~เงินสดอยู่ในโรงแรมน้อยที่สุด และทุกครั้งที่เปลี่ยนมือมีลายเซ็น|ເງິນສົດຢູ່ໃນໂຮງແຮມໜ້ອຍທີ່ສຸດ ແລະ ທຸກຄັ້ງທີ່ປ່ຽນມືມີລາຍເຊັນ|Keep as little cash in the hotel as possible, with a signature each time it changes hands
#ตู้นิรภัย|ຕູ້ນິລະໄພ|The safe
*เปิดตู้ด้วย 2 คนเสมอ คนหนึ่งถือกุญแจ อีกคนถือรหัส|ເປີດຕູ້ດ້ວຍ 2 ຄົນສະເໝີ ຄົນໜຶ່ງຖືກະແຈ ອີກຄົນຖືລະຫັດ|Two people always open the safe: one holds the key, the other the code
-เปลี่ยนรหัสทุก 6 เดือน และทันทีเมื่อคนที่รู้รหัสลาออกหรือย้ายงาน|ປ່ຽນລະຫັດທຸກ 6 ເດືອນ ແລະ ທັນທີເມື່ອຄົນທີ່ຮູ້ລະຫັດລາອອກ ຫຼື ຍ້າຍວຽກ|Change the code every 6 months, and at once when someone who knows it leaves or changes job
-แยกซอง: เงินรายรับ เงินสดย่อย เงินทอนสำรอง เขียนยอดและวันที่หน้าซอง|ແຍກຊອງ: ເງິນລາຍຮັບ ເງິນສົດຍ່ອຍ ເງິນທອນສຳຮອງ ຂຽນຍອດ ແລະ ວັນທີໜ້າຊອງ|Separate envelopes for income, petty cash and spare change, with the amount and date on the front
*ห้ามเก็บเงินหรือของส่วนตัวของพนักงานในตู้นี้ ของแขกแยกช่องและมีใบรับ|ຫ້າມເກັບເງິນ ຫຼື ເຄື່ອງສ່ວນໂຕຂອງພະນັກງານໃນຕູ້ນີ້ ຂອງແຂກແຍກຊ່ອງ ແລະ ມີໃບຮັບ|No staff money or belongings in this safe. Guest valuables go in their own section, with a receipt
#เงินทอน|ເງິນທອນ|Floats
-ฟรอนต์และบาร์มีเงินทอนจำนวนคงที่ตามที่ผู้จัดการกำหนด และเซ็นรับทุกกะ|ພະແນກຕ້ອນຮັບ ແລະ ບາມີເງິນທອນຈຳນວນຄົງທີ່ຕາມທີ່ຜູ້ຈັດການກຳນົດ ແລະ ເຊັນຮັບທຸກກະ|The front desk and bar hold a fixed float set by the manager and signed for each shift
-ฝ่ายบัญชีสุ่มนับเงินทอนอย่างน้อยสัปดาห์ละครั้ง โดยไม่แจ้งล่วงหน้า|ຝ່າຍບັນຊີສຸ່ມນັບເງິນທອນຢ່າງໜ້ອຍອາທິດລະເທື່ອ ໂດຍບໍ່ແຈ້ງລ່ວງໜ້າ|Accounting makes a surprise count of each float at least once a week
#ฝากธนาคาร|ຝາກທະນາຄານ|Bank deposits
-ฝากทุกวันทำการ หรืออย่างช้า 2 วันทำการ เมื่อเงินในตู้เกินยอดที่ประกันคุ้มครองให้ฝากทันที|ຝາກທຸກວັນເຮັດການ ຫຼື ຢ່າງຊ້າ 2 ວັນເຮັດການ ເມື່ອເງິນໃນຕູ້ເກີນຍອດທີ່ປະກັນຄຸ້ມຄອງໃຫ້ຝາກທັນທີ|Deposit every working day, or within 2 working days at most. Deposit at once when the safe holds more than the insurance covers
*นับและปิดผนึก 2 คน ไปธนาคาร 2 คน ไม่ใช้เวลาและเส้นทางเดิมทุกครั้ง|ນັບ ແລະ ປິດຜະນຶກ 2 ຄົນ ໄປທະນາຄານ 2 ຄົນ ບໍ່ໃຊ້ເວລາ ແລະ ເສັ້ນທາງເກົ່າທຸກຄັ້ງ|Two people count and seal, two people go to the bank. Vary the time and the route
*ฝากเต็มยอดที่รับ ห้ามหักเงินรายรับไปจ่ายค่าใช้จ่ายก่อน|ຝາກເຕັມຍອດທີ່ຮັບ ຫ້າມຫັກເງິນລາຍຮັບໄປຈ່າຍຄ່າໃຊ້ຈ່າຍກ່ອນ|Deposit everything received. Never pay expenses out of the takings first
-บันทึก "ฝากธนาคาร" ในแอปทันที แนบรูปใบฝาก คนฝากกับคนกระทบยอดธนาคารควรเป็นคนละคน|ບັນທຶກ "ຝາກທະນາຄານ" ໃນແອັບທັນທີ ແນບຮູບໃບຝາກ ຄົນຝາກກັບຄົນກວດທຽບທະນາຄານຄວນເປັນຄົນລະຄົນ|Enter the bank deposit in the app at once with a photo of the slip. The person who deposits should not be the one who reconciles the bank
#ถูกปล้นหรือเงินหาย|ຖືກປຸ້ນ ຫຼື ເງິນຫາຍ|Robbery or missing money
*ถูกขู่ ให้เงินไปโดยไม่ขัดขืน ความปลอดภัยของคนมาก่อน แล้วแจ้งตำรวจและเจ้าของ|ຖືກຂູ່ ໃຫ້ເງິນໄປໂດຍບໍ່ຂັດຂືນ ຄວາມປອດໄພຂອງຄົນມາກ່ອນ ແລ້ວແຈ້ງຕຳຫຼວດ ແລະ ເຈົ້າຂອງ|If threatened, hand over the money without resisting. People come first. Then call the police and the owner
-ไม่แตะต้องตู้และบริเวณนั้น จนกว่าเจ้าหน้าที่จะมาถึง|ບໍ່ແຕະຕ້ອງຕູ້ ແລະ ບໍລິເວນນັ້ນ ຈົນກວ່າເຈົ້າໜ້າທີ່ຈະມາຮອດ|Do not touch the safe or the area until the police arrive

@fin03;SOP-FIN-03;fin;all;fin;2;;;cash
อัตราแลกเปลี่ยนและราคาเป็นกีบ|ອັດຕາແລກປ່ຽນ ແລະ ລາຄາເປັນກີບ|Exchange rates and prices in kip
~ทุกจุดขายใช้อัตราเดียวกัน และราคาที่ประกาศถูกต้องตามกฎหมาย|ທຸກຈຸດຂາຍໃຊ້ອັດຕາດຽວກັນ ແລະ ລາຄາທີ່ປະກາດຖືກຕ້ອງຕາມກົດໝາຍ|Every outlet uses the same rate, and posted prices follow the law
#อัตราของวัน|ອັດຕາຂອງມື້|The day's rate
-ทุกเช้าดูอัตราซื้อของธนาคารที่โรงแรมใช้ เสนอผู้จัดการ แล้วประกาศให้ทุกจุดขายก่อน 11:00|ທຸກເຊົ້າເບິ່ງອັດຕາຊື້ຂອງທະນາຄານທີ່ໂຮງແຮມໃຊ້ ສະເໜີຜູ້ຈັດການ ແລ້ວປະກາດໃຫ້ທຸກຈຸດຂາຍກ່ອນ 11:00|Each morning take the buying rate of the hotel's bank, agree it with the manager and give it to every outlet before 11:00
*ใช้อัตราที่ประกาศของวันนั้นเท่านั้น และจดอัตราบนใบเสร็จทุกใบที่รับเงินต่างประเทศ|ໃຊ້ອັດຕາທີ່ປະກາດຂອງມື້ນັ້ນເທົ່ານັ້ນ ແລະ ຈົດອັດຕາໃສ່ໃບຮັບເງິນທຸກໃບທີ່ຮັບເງິນຕ່າງປະເທດ|Use only the rate posted that day, and write it on every receipt for foreign cash
-บันทึกอัตราเดียวกันในแอป พร้อมยอดเงินบาทและดอลลาร์ที่นับได้จริง|ບັນທຶກອັດຕາດຽວກັນໃນແອັບ ພ້ອມຍອດເງິນບາດ ແລະ ໂດລາທີ່ນັບໄດ້ຈິງ|Enter the same rate in the app with the baht and dollars actually counted
#ราคาและป้ายราคา|ລາຄາ ແລະ ປ້າຍລາຄາ|Prices and price lists
*เมนู ป้ายราคา เว็บของโรงแรม และใบแจ้งหนี้ในประเทศ แสดงราคาเป็นกีบ|ເມນູ ປ້າຍລາຄາ ເວັບຂອງໂຮງແຮມ ແລະ ໃບແຈ້ງໜີ້ໃນປະເທດ ສະແດງລາຄາເປັນກີບ|Show prices in kip on menus, price lists, the hotel's website and local invoices
-ต้องการตั้งราคาหรือรับชำระเป็นเงินต่างประเทศ ให้ถามธนาคารแห่ง สปป ลาว หรือที่ปรึกษากฎหมายเรื่องใบอนุญาตก่อน|ຕ້ອງການຕັ້ງລາຄາ ຫຼື ຮັບຊຳລະເປັນເງິນຕ່າງປະເທດ ໃຫ້ຖາມທະນາຄານແຫ່ງ ສປປ ລາວ ຫຼື ທີ່ປຶກສາກົດໝາຍເລື່ອງໃບອະນຸຍາດກ່ອນ|Before pricing in or accepting foreign currency, ask the Bank of the Lao PDR or a legal adviser whether a permit is needed
#เงินต่างประเทศที่รับมา|ເງິນຕ່າງປະເທດທີ່ຮັບມາ|Foreign cash received
-ตรวจธนบัตร เก็บแยกสกุล และนำฝากธนาคาร ห้ามแลกกับพนักงานหรือแขกนอกระบบ|ກວດທະນະບັດ ເກັບແຍກສະກຸນ ແລະ ນຳຝາກທະນາຄານ ຫ້າມແລກກັບພະນັກງານ ຫຼື ແຂກນອກລະບົບ|Check the notes, keep currencies apart and bank them. Never exchange with staff or guests off the record
-กำไรหรือขาดทุนจากอัตรา บันทึกตอนธนาคารแลกจริง พร้อมใบของธนาคาร|ກຳໄລ ຫຼື ຂາດທຶນຈາກອັດຕາ ບັນທຶກຕອນທະນາຄານແລກຈິງ ພ້ອມໃບຂອງທະນາຄານ|Record an exchange gain or loss when the bank converts the money, with the bank's slip
!กฎเรื่องราคาเป็นกีบ: ค้นเมื่อ 2 ม.ค. 2027 พบว่าการตั้งราคาเป็นเงินต่างประเทศโดยไม่ได้รับอนุญาตมีค่าปรับ ให้ที่ปรึกษากฎหมายยืนยันฉบับล่าสุด|ກົດເລື່ອງລາຄາເປັນກີບ: ຄົ້ນເມື່ອ 2 ມ.ກ. 2027 ພົບວ່າການຕັ້ງລາຄາເປັນເງິນຕ່າງປະເທດໂດຍບໍ່ໄດ້ຮັບອະນຸຍາດມີຄ່າປັບໄໝ ໃຫ້ທີ່ປຶກສາກົດໝາຍຢືນຢັນສະບັບຫຼ້າສຸດ|Kip pricing rule: checked on 2 Jan 2027, pricing in foreign currency without approval carries a fine. Have a legal adviser confirm the latest version

@fin04;SOP-FIN-04;fin;all;fin;2;;;cash
บัตร เงินโอน และ QR|ບັດ ເງິນໂອນ ແລະ QR|Cards, transfers and QR payments
~ยอดที่ลูกค้าจ่ายเข้าบัญชีโรงแรมจริงครบทุกรายการ|ຍອດທີ່ລູກຄ້າຈ່າຍເຂົ້າບັນຊີໂຮງແຮມແທ້ຄົບທຸກລາຍການ|Every payment really reaches the hotel's account
#ตอนรับชำระ|ຕອນຮັບຊຳລະ|When the guest pays
*เช็กเงินเข้าจากแอปธนาคารของโรงแรม ไม่ใช่จากสลิปในมือถือลูกค้า|ເຊັກເງິນເຂົ້າຈາກແອັບທະນາຄານຂອງໂຮງແຮມ ບໍ່ແມ່ນຈາກສະລິບໃນມືຖືລູກຄ້າ|Confirm the money in the hotel's own banking app, not from the slip on the guest's phone
*ใช้ QR ที่ธนาคารออกให้โรงแรมเท่านั้น ตรวจป้าย QR ทุกวันว่าไม่มีใครติดทับ|ໃຊ້ QR ທີ່ທະນາຄານອອກໃຫ້ໂຮງແຮມເທົ່ານັ້ນ ກວດປ້າຍ QR ທຸກມື້ວ່າບໍ່ມີໃຜຕິດທັບ|Use only the QR code the bank issued to the hotel. Check every day that nobody has stuck another one over it
-ปิดยอดเครื่องรูดบัตรทุกวัน แนบสลิปกับรายงานของกะ|ປິດຍອດເຄື່ອງຮູດບັດທຸກມື້ ແນບສະລິບກັບລາຍງານຂອງກະ|Settle the card terminal every day and attach the slips to the shift report
*ห้ามจดหรือถ่ายรูปเลขบัตรเต็มและเลข 3 ตัวหลังบัตร|ຫ້າມຈົດ ຫຼື ຖ່າຍຮູບເລກບັດເຕັມ ແລະ ເລກ 3 ໂຕຫຼັງບັດ|Never write down or photograph the full card number or the 3 digits on the back
#เช้าวันถัดไป|ເຊົ້າມື້ຕໍ່ໄປ|The next morning
-เทียบรายการโอนทีละรายการกับบัญชีธนาคาร: จำนวน เวลา และเลขห้องหรือเลขบิล|ທຽບລາຍການໂອນທີລະລາຍການກັບບັນຊີທະນາຄານ: ຈຳນວນ ເວລາ ແລະ ເລກຫ້ອງ ຫຼື ເລກບິນ|Match each transfer with the bank account: amount, time, and room or bill number
-เงินจากบัตรเข้าช้ากว่าวันขาย ให้ทำรายการรอเงินเข้า และติดตามเมื่อเกิน 3 วันทำการ|ເງິນຈາກບັດເຂົ້າຊ້າກວ່າມື້ຂາຍ ໃຫ້ເຮັດລາຍການລໍເງິນເຂົ້າ ແລະ ຕິດຕາມເມື່ອເກີນ 3 ວັນເຮັດການ|Card money arrives after the sale. Keep a list of what is still due and chase anything over 3 working days
-ค่าธรรมเนียมที่ธนาคารหัก บันทึกเป็นรายจ่าย ไม่เอาไปลดยอดขาย|ຄ່າທຳນຽມທີ່ທະນາຄານຫັກ ບັນທຶກເປັນລາຍຈ່າຍ ບໍ່ເອົາໄປຫຼຸດຍອດຂາຍ|Record the bank's fee as an expense. Do not take it off the sales figure
#ยอดไม่เข้าหรือถูกโต้แย้ง|ຍອດບໍ່ເຂົ້າ ຫຼື ຖືກໂຕ້ແຍ້ງ|Missing or disputed payments
-โทรธนาคารวันเดียวกัน พร้อมเลขอ้างอิง แล้วจดชื่อผู้รับเรื่อง|ໂທຫາທະນາຄານມື້ດຽວກັນ ພ້ອມເລກອ້າງອີງ ແລ້ວຈົດຊື່ຜູ້ຮັບເລື່ອງ|Call the bank the same day with the reference number, and note who took the call
-บัตรถูกปฏิเสธภายหลัง ส่งใบลงทะเบียน ใบเสร็จ และสลิปที่ลูกค้าเซ็นให้ธนาคารภายในกำหนดของธนาคาร|ບັດຖືກປະຕິເສດພາຍຫຼັງ ສົ່ງໃບລົງທະບຽນ ໃບຮັບເງິນ ແລະ ສະລິບທີ່ລູກຄ້າເຊັນໃຫ້ທະນາຄານພາຍໃນກຳນົດຂອງທະນາຄານ|For a disputed card payment, send the registration card, receipt and signed slip within the bank's deadline

@fin05;SOP-FIN-05;fin;all;fin;2;;;cash
เงินขาดหรือเงินเกิน|ເງິນຂາດ ຫຼື ເງິນເກີນ|Cash short or over
~หาสาเหตุอย่างเป็นธรรม และไม่ให้เกิดซ้ำ|ຫາສາເຫດຢ່າງເປັນທຳ ແລະ ບໍ່ໃຫ້ເກີດຊ້ຳ|Find the cause fairly and stop it happening again
#เมื่อพบยอดต่าง|ເມື່ອພົບຍອດຕ່າງ|When the count differs
-นับซ้ำโดยอีกคนหนึ่ง แล้วตรวจสลิป บิลยกเลิก เงินทอน และอัตราแลกเปลี่ยน|ນັບຊ້ຳໂດຍອີກຄົນໜຶ່ງ ແລ້ວກວດສະລິບ ບິນຍົກເລີກ ເງິນທອນ ແລະ ອັດຕາແລກປ່ຽນ|Have someone else count again, then check slips, voids, float and exchange rate
*บันทึกยอดที่นับได้จริงเสมอ ห้ามเติมหรือหยิบออกให้ตรง เงินเกินก็ต้องบันทึก|ບັນທຶກຍອດທີ່ນັບໄດ້ຈິງສະເໝີ ຫ້າມຕື່ມ ຫຼື ຢິບອອກໃຫ້ກົງ ເງິນເກີນກໍ່ຕ້ອງບັນທຶກ|Always record what was really counted. Never add or remove money to make it match. Record an overage too
-ถามพนักงานของกะเป็นส่วนตัว ฟังคำอธิบาย และจดไว้|ຖາມພະນັກງານຂອງກະເປັນສ່ວນໂຕ ຟັງຄຳອະທິບາຍ ແລະ ຈົດໄວ້|Ask the person on the shift in private, listen and write down the explanation
#แจ้งและตัดสิน|ແຈ້ງ ແລະ ຕັດສິນ|Report and decide
-แจ้งผู้จัดการภายในวันนั้น ยอดเกินวงเงินในหน้าตั้งค่า หรือเกิดซ้ำ 3 ครั้งใน 1 เดือน แจ้งเจ้าของ|ແຈ້ງຜູ້ຈັດການພາຍໃນມື້ນັ້ນ ຍອດເກີນວົງເງິນໃນໜ້າຕັ້ງຄ່າ ຫຼື ເກີດຊ້ຳ 3 ຄັ້ງໃນ 1 ເດືອນ ແຈ້ງເຈົ້າຂອງ|Tell the manager the same day. Tell the owner if it is above the limit in Settings, or the third time in a month
-หาไม่พบแล้ว ให้ลงรายจ่ายหมวด "เงินขาด" พร้อมเลขที่เรื่อง เพื่อให้เห็นยอดรวมทุกเดือน|ຫາບໍ່ພົບແລ້ວ ໃຫ້ລົງລາຍຈ່າຍໝວດ "ເງິນຂາດ" ພ້ອມເລກທີເລື່ອງ ເພື່ອໃຫ້ເຫັນຍອດລວມທຸກເດືອນ|If it cannot be found, enter it under "Cash shortages" so the monthly total is visible
*ห้ามหักเงินเดือนพนักงานเอง ต้องผ่าน HR ตามกฎหมายแรงงานและขั้นตอนวินัย|ຫ້າມຫັກເງິນເດືອນພະນັກງານເອງ ຕ້ອງຜ່ານ HR ຕາມກົດໝາຍແຮງງານ ແລະ ຂັ້ນຕອນວິໄນ|Never deduct it from anyone's pay yourself. It goes through HR under the labour law and the discipline procedure
-สงสัยทุจริต หยุดถามต่อ เก็บหลักฐาน และทำตาม POL-FIN-03|ສົງໄສທຸດຈະລິດ ຢຸດຖາມຕໍ່ ເກັບຫຼັກຖານ ແລະ ເຮັດຕາມ POL-FIN-03|If you suspect fraud, stop asking, keep the evidence and follow POL-FIN-03
#ป้องกัน|ປ້ອງກັນ|Prevent
-หนึ่งลิ้นชัก หนึ่งคน หนึ่งรหัส เปลี่ยนคนต้องนับใหม่|ໜຶ່ງລິ້ນຊັກ ໜຶ່ງຄົນ ໜຶ່ງລະຫັດ ປ່ຽນຄົນຕ້ອງນັບໃໝ່|One drawer, one person, one code. Count again when the person changes

@fin06;FRM-FIN-01;fin;all;fin;2;;;cash
ใบสรุปรายรับประจำวัน|ໃບສະຫຼຸບລາຍຮັບປະຈຳວັນ|Daily income report
~ใช้เมื่อแอปใช้ไม่ได้ หรือแนบกับชุดเอกสารของวัน|ໃຊ້ເມື່ອແອັບໃຊ້ບໍ່ໄດ້ ຫຼື ແນບກັບຊຸດເອກະສານຂອງມື້|For days when the app is down, or to go with the day's papers
?วันที่ขาย และสถานที่|ວັນທີຂາຍ ແລະ ສະຖານທີ່|Date of sale and property
?จำนวนห้องที่ขาย และห้องว่าง|ຈຳນວນຫ້ອງທີ່ຂາຍ ແລະ ຫ້ອງວ່າງ|Rooms sold and rooms empty
#รายได้ (กีบ)|ລາຍໄດ້ (ກີບ)|Income (kip)
=0;รายการ|ລາຍການ|Item;จากรายงาน|ຈາກລາຍງານ|From the report;หลังตรวจ|ຫຼັງກວດ|After checking;หมายเหตุ|ໝາຍເຫດ|Note
+ห้องพัก|ຫ້ອງພັກ|Rooms;;;
+อาหาร|ອາຫານ|Food;;;
+เครื่องดื่มและบาร์|ເຄື່ອງດື່ມ ແລະ ບາ|Drinks and bar;;;
+สปา และกิจกรรม|ສະປາ ແລະ ກິດຈະກຳ|Spa and activities;;;
+จัดเลี้ยงและประชุม|ຈັດລ້ຽງ ແລະ ປະຊຸມ|Events and meetings;;;
+รายได้อื่น|ລາຍໄດ້ອື່ນ|Other income;;;
+บวก มัดจำที่รับวันนี้|ບວກ ມັດຈຳທີ່ຮັບມື້ນີ້|Plus deposits received today;;;
+หัก มัดจำเก่าที่ใช้วันนี้|ລົບ ມັດຈຳເກົ່າທີ່ໃຊ້ມື້ນີ້|Less earlier deposits used today;;;
+รวมที่ต้องรับ (1)|ລວມທີ່ຕ້ອງຮັບ (1)|Total that should come in (1);;;
#เงินที่รับจริง|ເງິນທີ່ຮັບຈິງ|Money received
=0;ช่องทาง|ຊ່ອງທາງ|Way;จำนวนเงิน|ຈຳນວນເງິນ|Amount;อัตรา|ອັດຕາ|Rate;เป็นกีบ|ເປັນກີບ|In kip
+เงินสด กีบ|ເງິນສົດ ກີບ|Cash, kip;;1;
+เงินสด บาท|ເງິນສົດ ບາດ|Cash, baht;;;
+เงินสด ดอลลาร์|ເງິນສົດ ໂດລາ|Cash, US dollars;;;
+บัตร|ບັດ|Cards;;;
+โอนและ QR|ໂອນ ແລະ QR|Transfers and QR;;;
+เว็บจองห้องจะโอนให้|ເວັບຈອງຫ້ອງຈະໂອນໃຫ້|Booking sites will pay;;;
+ลงบัญชีลูกหนี้|ລົງບັນຊີລູກໜີ້|Charged to an account;;;
+รวมที่รับจริง (2)|ລວມທີ່ຮັບຈິງ (2)|Total received (2);;;
?2 ยอดต่าง (2) ลบ (1) และสาเหตุ|ຍອດຕ່າງ (2) ລົບ (1) ແລະ ສາເຫດ|Difference, (2) minus (1), and the reason
%ผู้ส่งยอด|ຜູ້ສົ່ງຍອດ|Handed in by;ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting;ผู้จัดการ|ຜູ້ຈັດການ|Manager

@fin07;FRM-FIN-02;fin;all;fin;2;;;cash
ใบนับเงินสด|ໃບນັບເງິນສົດ|Cash count sheet
~ใช้ตอนเปิดซองเงิน สุ่มนับเงินทอน นับเงินสดย่อย และส่งต่องาน|ໃຊ້ຕອນເປີດຊອງເງິນ ສຸ່ມນັບເງິນທອນ ນັບເງິນສົດຍ່ອຍ ແລະ ສົ່ງຕໍ່ວຽກ|For opening envelopes, surprise counts, petty cash counts and handovers
?วันที่ เวลา และจุดที่นับ|ວັນທີ ເວລາ ແລະ ຈຸດທີ່ນັບ|Date, time and place counted
^ซองรายรับ|ຊອງລາຍຮັບ|Income envelope
^เงินทอน|ເງິນທອນ|Float
^เงินสดย่อย|ເງິນສົດຍ່ອຍ|Petty cash
^ตู้นิรภัย|ຕູ້ນິລະໄພ|Safe
#เงินกีบ|ເງິນກີບ|Kip
=0;ธนบัตร|ທະນະບັດ|Note;จำนวนใบ|ຈຳນວນໃບ|Pieces;รวม|ລວມ|Total
+100,000;;
+50,000;;
+20,000;;
+10,000;;
+5,000;;
+2,000;;
+1,000;;
+500;;
+รวมกีบ|ລວມກີບ|Total kip;;
#เงินต่างประเทศ|ເງິນຕ່າງປະເທດ|Foreign cash
=0;สกุล|ສະກຸນ|Currency;ธนบัตรและจำนวนใบ|ທະນະບັດ ແລະ ຈຳນວນໃບ|Notes and pieces;รวม|ລວມ|Total;อัตรา|ອັດຕາ|Rate;เป็นกีบ|ເປັນກີບ|In kip
+THB;;;;
+USD;;;;
#เทียบยอด|ທຽບຍອດ|Compare
?นับได้ทั้งหมด (กีบ)|ນັບໄດ້ທັງໝົດ (ກີບ)|Total counted (kip)
?ยอดตามรายงานหรือแอป (กีบ)|ຍອດຕາມລາຍງານ ຫຼື ແອັບ (ກີບ)|Report or app balance (kip)
?ต่าง และสาเหตุ|ຕ່າງ ແລະ ສາເຫດ|Difference and reason
%ผู้ถือเงิน|ຜູ້ຖືເງິນ|Held by;ผู้นับ|ຜູ້ນັບ|Counted by;พยาน|ພະຍານ|Witness

@fin10;POL-FIN-01;fin;all;fin;2;;;spend
วงเงินและผู้อนุมัติ|ວົງເງິນ ແລະ ຜູ້ອະນຸມັດ|Spending limits and who approves
~ทุกคนรู้ว่าเรื่องไหนใครตัดสิน และไม่มีใครอนุมัติให้ตัวเอง|ທຸກຄົນຮູ້ວ່າເລື່ອງໃດໃຜຕັດສິນ ແລະ ບໍ່ມີໃຜອະນຸມັດໃຫ້ໂຕເອງ|Everyone knows who decides what, and nobody approves their own request
#หลัก|ຫຼັກການ|Principles
*อนุมัติก่อนสั่งซื้อหรือจ่ายเสมอ ไม่อนุมัติย้อนหลัง ยกเว้นเหตุฉุกเฉินด้านล่าง|ອະນຸມັດກ່ອນສັ່ງຊື້ ຫຼື ຈ່າຍສະເໝີ ບໍ່ອະນຸມັດຍ້ອນຫຼັງ ຍົກເວັ້ນເຫດສຸກເສີນດ້ານລຸ່ມ|Approval always comes before ordering or paying, never after, except for the emergencies below
*ผู้ขอ ผู้อนุมัติ และผู้จ่าย เป็นคนละคน|ຜູ້ຂໍ ຜູ້ອະນຸມັດ ແລະ ຜູ້ຈ່າຍ ເປັນຄົນລະຄົນ|The person who asks, approves and pays are different people
*ห้ามแบ่งยอดเป็นหลายบิลเพื่อให้ต่ำกว่าวงเงิน|ຫ້າມແບ່ງຍອດເປັນຫຼາຍບິນເພື່ອໃຫ້ຕ່ຳກວ່າວົງເງິນ|Never split a payment into several bills to stay under the limit
-วงเงินจ่ายต่อครั้งอยู่ในแอป หน้า "ตั้งค่า" เจ้าของเปลี่ยนได้คนเดียว|ວົງເງິນຈ່າຍຕໍ່ຄັ້ງຢູ່ໃນແອັບ ໜ້າ "ຕັ້ງຄ່າ" ເຈົ້າຂອງປ່ຽນໄດ້ຄົນດຽວ|The limit for one payment is in the app under "Settings". Only the owner can change it
#ตารางอนุมัติ|ຕາຕະລາງອະນຸມັດ|Approval table
=0;เรื่อง|ເລື່ອງ|What;ผู้ขอ|ຜູ້ຂໍ|Asks;ผู้ตรวจ|ຜູ້ກວດ|Checks;ผู้อนุมัติ|ຜູ້ອະນຸມັດ|Approves
+ของใช้ประจำ ไม่เกินวงเงิน|ຂອງໃຊ້ປະຈຳ ບໍ່ເກີນວົງເງິນ|Regular supplies within the limit;หัวหน้าแผนก|ຫົວໜ້າພະແນກ|Department head;ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting;ผู้จัดการ|ຜູ້ຈັດການ|Manager
+จ่ายเงินหรือซื้อของ เกินวงเงิน|ຈ່າຍເງິນ ຫຼື ຊື້ຂອງ ເກີນວົງເງິນ|Any payment or purchase above the limit;ผู้จัดการ|ຜູ້ຈັດການ|Manager;ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting;เจ้าของ|ເຈົ້າຂອງ|Owner
+ซื้อ ขาย หรือทิ้งทรัพย์สิน|ຊື້ ຂາຍ ຫຼື ຖິ້ມຊັບສິນ|Buying, selling or scrapping equipment;ผู้จัดการ|ຜູ້ຈັດການ|Manager;ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting;เจ้าของ ทุกจำนวน|ເຈົ້າຂອງ ທຸກຈຳນວນ|Owner, any amount
+เงินทดรองและค่าเดินทาง|ເງິນທົດລອງ ແລະ ຄ່າເດີນທາງ|Advances and travel;ผู้ใช้เงิน|ຜູ້ໃຊ້ເງິນ|The person using it;ผู้จัดการ|ຜູ້ຈັດການ|Manager;เกินวงเงิน เจ้าของ|ເກີນວົງເງິນ ເຈົ້າຂອງ|Above the limit, the owner
+ส่วนลดและบิลยกเลิก|ສ່ວນຫຼຸດ ແລະ ບິນຍົກເລີກ|Discounts and voids;หัวหน้ากะ|ຫົວໜ້າກະ|Shift leader;ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting;ผู้จัดการ เกินวงเงิน เจ้าของ|ຜູ້ຈັດການ ເກີນວົງເງິນ ເຈົ້າຂອງ|Manager. Above the limit, the owner
+คืนเงินแขก|ຄືນເງິນແຂກ|Guest refunds;ฟรอนต์|ພະແນກຕ້ອນຮັບ|Front desk;ผู้จัดการ|ຜູ້ຈັດການ|Manager;เกินวงเงิน เจ้าของ|ເກີນວົງເງິນ ເຈົ້າຂອງ|Above the limit, the owner
+เงินเดือน โอที และค่าบริการ|ເງິນເດືອນ ໂອທີ ແລະ ຄ່າບໍລິການ|Salaries, overtime and service charge;HR;ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting;เจ้าของ|ເຈົ້າຂອງ|Owner
+งบประมาณและรายการนอกงบ|ງົບປະມານ ແລະ ລາຍການນອກງົບ|Budget and items outside it;ผู้จัดการ|ຜູ້ຈັດການ|Manager;ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting;เจ้าของ|ເຈົ້າຂອງ|Owner
+ผู้ขายใหม่ หรือเปลี่ยนบัญชีรับเงินของผู้ขาย|ຜູ້ຂາຍໃໝ່ ຫຼື ປ່ຽນບັນຊີຮັບເງິນຂອງຜູ້ຂາຍ|New suppliers, or a change of their bank account;ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting;ผู้จัดการ|ຜູ້ຈັດການ|Manager;เจ้าของ|ເຈົ້າຂອງ|Owner
+กู้เงิน เปิดหรือปิดบัญชีธนาคาร|ກູ້ເງິນ ເປີດ ຫຼື ປິດບັນຊີທະນາຄານ|Loans, opening or closing a bank account;–;–;เจ้าของเท่านั้น|ເຈົ້າຂອງເທົ່ານັ້ນ|Owner only
#ส่งคำขอในแอป|ສົ່ງຄຳຂໍໃນແອັບ|Sending a request in the app
-ฝ่ายบัญชีกรอกคำขอในหน้า "ขออนุมัติ" พร้อมเหตุผล ราคาเปรียบเทียบ และรูปเอกสาร|ຝ່າຍບັນຊີຕື່ມຄຳຂໍໃນໜ້າ "ຂໍອະນຸມັດ" ພ້ອມເຫດຜົນ ລາຄາປຽບທຽບ ແລະ ຮູບເອກະສານ|Accounting enters the request under "Approvals" with the reason, prices compared and a photo of the papers
-เจ้าของกดอนุมัติ ส่งกลับให้แก้ หรือไม่อนุมัติ ชื่อและเวลาถูกเก็บไว้ทุกครั้ง|ເຈົ້າຂອງກົດອະນຸມັດ ສົ່ງກັບໃຫ້ແກ້ ຫຼື ບໍ່ອະນຸມັດ ຊື່ ແລະ ເວລາຖືກເກັບໄວ້ທຸກຄັ້ງ|The owner approves, sends it back or refuses. The name and time are kept each time
-จ่ายได้ไม่เกินยอดที่อนุมัติ ยอดเพิ่มต้องขอใหม่|ຈ່າຍໄດ້ບໍ່ເກີນຍອດທີ່ອະນຸມັດ ຍອດເພີ່ມຕ້ອງຂໍໃໝ່|Pay no more than the approved amount. Ask again for anything extra
#เหตุฉุกเฉิน|ເຫດສຸກເສີນ|Emergencies
-เรื่องความปลอดภัยของคน ไฟ น้ำ หรือรักษาพยาบาล ผู้จัดการสั่งจ่ายได้ก่อน โทรบอกเจ้าของทันที และส่งเอกสารภายใน 24 ชั่วโมง|ເລື່ອງຄວາມປອດໄພຂອງຄົນ ໄຟ ນ້ຳ ຫຼື ການປິ່ນປົວ ຜູ້ຈັດການສັ່ງຈ່າຍໄດ້ກ່ອນ ໂທບອກເຈົ້າຂອງທັນທີ ແລະ ສົ່ງເອກະສານພາຍໃນ 24 ຊົ່ວໂມງ|For safety, fire, water or medical care the manager may order payment first, phones the owner at once and sends the papers within 24 hours

@fin11;SOP-FIN-06;fin;all;fin;2;;;spend
การจ่ายเงินทุกประเภท|ການຈ່າຍເງິນທຸກປະເພດ|Making a payment
~จ่ายถูกคน ถูกยอด ครั้งเดียว และมีหลักฐานครบ|ຈ່າຍຖືກຄົນ ຖືກຍອດ ຄັ້ງດຽວ ແລະ ມີຫຼັກຖານຄົບ|Pay the right person the right amount, once, with full proof
#ก่อนจ่าย|ກ່ອນຈ່າຍ|Before paying
*ตรวจ 4 อย่าง: มีการอนุมัติ มีบิลตัวจริง ได้รับของหรือบริการแล้ว และยังไม่เคยจ่าย|ກວດ 4 ຢ່າງ: ມີການອະນຸມັດ ມີບິນໂຕຈິງ ໄດ້ຮັບຂອງ ຫຼື ບໍລິການແລ້ວ ແລະ ຍັງບໍ່ເຄີຍຈ່າຍ|Check four things: approved, original bill, goods or service received, and not already paid
-ตรวจชื่อผู้ขาย วันที่ เลขที่บิล การบวกเลข และภาษีมูลค่าเพิ่ม|ກວດຊື່ຜູ້ຂາຍ ວັນທີ ເລກທີບິນ ການບວກເລກ ແລະ ອາກອນມູນຄ່າເພີ່ມ|Check the supplier's name, date, bill number, the sums and the VAT
-ยอดเกินวงเงิน ส่งคำขอในแอปและรอเจ้าของอนุมัติ ตาม POL-FIN-01|ຍອດເກີນວົງເງິນ ສົ່ງຄຳຂໍໃນແອັບ ແລະ ລໍເຈົ້າຂອງອະນຸມັດ ຕາມ POL-FIN-01|Above the limit, send a request in the app and wait for the owner's approval under POL-FIN-01
#จ่าย|ຈ່າຍ|Paying
-จ่ายด้วยการโอนเป็นหลัก เงินสดใช้เฉพาะยอดเล็ก|ຈ່າຍດ້ວຍການໂອນເປັນຫຼັກ ເງິນສົດໃຊ້ສະເພາະຍອດນ້ອຍ|Pay by bank transfer where possible. Use cash only for small amounts
*โอนไปบัญชีที่อยู่ในทะเบียนผู้ขาย FRM-FIN-08 เท่านั้น ผู้ทำรายการกับผู้กดยืนยันในธนาคารเป็นคนละคน|ໂອນໄປບັນຊີທີ່ຢູ່ໃນທະບຽນຜູ້ຂາຍ FRM-FIN-08 ເທົ່ານັ້ນ ຜູ້ເຮັດລາຍການກັບຜູ້ກົດຢືນຢັນໃນທະນາຄານເປັນຄົນລະຄົນ|Transfer only to the account on the supplier record FRM-FIN-08. One person prepares the transfer, another releases it
*ผู้ขายแจ้งเปลี่ยนบัญชีทางข้อความหรืออีเมล ให้โทรกลับเบอร์เดิมที่มีอยู่เพื่อยืนยันก่อน|ຜູ້ຂາຍແຈ້ງປ່ຽນບັນຊີທາງຂໍ້ຄວາມ ຫຼື ອີເມວ ໃຫ້ໂທກັບເບີເກົ່າທີ່ມີຢູ່ເພື່ອຢືນຢັນກ່ອນ|If a supplier sends new bank details by message or email, call the number you already have to confirm first
-เงินสดให้ผู้รับเซ็นชื่อ เขียนชื่อตัวบรรจง และวันที่ใน FRM-FIN-03|ເງິນສົດໃຫ້ຜູ້ຮັບເຊັນຊື່ ຂຽນຊື່ໃຫ້ຈະແຈ້ງ ແລະ ວັນທີໃນ FRM-FIN-03|For cash, the receiver signs, prints their name and dates FRM-FIN-03
#หลังจ่าย|ຫຼັງຈ່າຍ|After paying
-ประทับหรือเขียน "จ่ายแล้ว" วันที่ และเลขที่ใบสำคัญบนบิลตัวจริง|ປະທັບ ຫຼື ຂຽນ "ຈ່າຍແລ້ວ" ວັນທີ ແລະ ເລກທີໃບສຳຄັນໃສ່ບິນໂຕຈິງ|Mark the original bill "paid" with the date and voucher number
-บันทึกในแอปวันเดียวกัน หน้า "รายจ่าย" เลือกหมวด แนบรูปบิลและสลิป|ບັນທຶກໃນແອັບມື້ດຽວກັນ ໜ້າ "ລາຍຈ່າຍ" ເລືອກໝວດ ແນບຮູບບິນ ແລະ ສະລິບ|Enter it in the app the same day under "Expenses": choose the category and add photos of the bill and slip
-บันทึกผิดให้กด "ยกเลิก" พร้อมเหตุผล แล้วลงใหม่ ไม่มีการลบ|ບັນທຶກຜິດໃຫ້ກົດ "ຍົກເລີກ" ພ້ອມເຫດຜົນ ແລ້ວລົງໃໝ່ ບໍ່ມີການລຶບ|Wrong entry? Cancel it with a reason and enter it again. Nothing is deleted

@fin12;SOP-FIN-07;fin;all;fin;2;;;spend
เงินสดย่อย|ເງິນສົດຍ່ອຍ|Petty cash
~มีเงินพร้อมจ่ายยอดเล็ก โดยเงินในกล่องรวมกับใบเสร็จเท่ากับวงเงินเสมอ|ມີເງິນພ້ອມຈ່າຍຍອດນ້ອຍ ໂດຍເງິນໃນກ່ອງລວມກັບໃບຮັບເງິນເທົ່າກັບວົງເງິນສະເໝີ|Money ready for small payments, where cash plus receipts always equals the fund
#ตั้งวงเงิน|ຕັ້ງວົງເງິນ|Setting it up
-เจ้าของกำหนดวงเงินในแอป หน้า "ตั้งค่า" และระบุผู้ถือเงินเพียง 1 คน|ເຈົ້າຂອງກຳນົດວົງເງິນໃນແອັບ ໜ້າ "ຕັ້ງຄ່າ" ແລະ ລະບຸຜູ້ຖືເງິນພຽງ 1 ຄົນ|The owner sets the fund in the app under "Settings" and names one person to hold it
*เก็บในกล่องล็อก แยกจากเงินรายรับและเงินส่วนตัว|ເກັບໃນກ່ອງລັອກ ແຍກຈາກເງິນລາຍຮັບ ແລະ ເງິນສ່ວນໂຕ|Keep it in a locked box, apart from takings and personal money
#จ่าย|ຈ່າຍ|Paying out
-ใช้กับของเล็กที่จำเป็นทันที ไม่ใช้จ่ายเงินเดือน เงินยืม หรือบิลประจำของผู้ขาย|ໃຊ້ກັບຂອງນ້ອຍທີ່ຈຳເປັນທັນທີ ບໍ່ໃຊ້ຈ່າຍເງິນເດືອນ ເງິນຢືມ ຫຼື ບິນປະຈຳຂອງຜູ້ຂາຍ|Use it for small, urgent items, not for salaries, loans or regular supplier bills
*ไม่มีใบเสร็จ ไม่จ่าย ร้านที่ไม่มีใบเสร็จให้กรอก FRM-FIN-04 ผู้ซื้อและผู้จัดการเซ็น|ບໍ່ມີໃບຮັບເງິນ ບໍ່ຈ່າຍ ຮ້ານທີ່ບໍ່ມີໃບຮັບເງິນໃຫ້ຕື່ມ FRM-FIN-04 ຜູ້ຊື້ ແລະ ຜູ້ຈັດການເຊັນ|No receipt, no payment. If the shop gives none, fill in FRM-FIN-04, signed by the buyer and the manager
-บันทึกในแอปทันที เลือกจ่ายจาก "เงินสดย่อย"|ບັນທຶກໃນແອັບທັນທີ ເລືອກຈ່າຍຈາກ "ເງິນສົດຍ່ອຍ"|Enter it in the app at once, paid from "Petty cash"
*ห้ามให้พนักงานยืมเงินสดย่อย ไม่ว่าจำนวนเท่าไร|ຫ້າມໃຫ້ພະນັກງານຢືມເງິນສົດຍ່ອຍ ບໍ່ວ່າຈຳນວນເທົ່າໃດ|Never lend petty cash to staff, whatever the amount
#นับและเติม|ນັບ ແລະ ເຕີມ|Counting and filling up
*นับทุกเย็น แล้วกดบันทึกการนับเงินสดย่อยในแอป|ນັບທຸກແລງ ແລ້ວກົດບັນທຶກການນັບເງິນສົດຍ່ອຍໃນແອັບ|Count it every afternoon and save the petty cash count in the app
-เติมเมื่อเหลือต่ำกว่า 1 ใน 3 ของวงเงิน เติมเท่ายอดใบเสร็จที่จ่ายไป|ເຕີມເມື່ອເຫຼືອຕ່ຳກວ່າ 1 ໃນ 3 ຂອງວົງເງິນ ເຕີມເທົ່າຍອດໃບຮັບເງິນທີ່ຈ່າຍໄປ|Fill it up when less than a third is left, by the amount of the receipts paid
-ผู้จัดการสุ่มนับอย่างน้อยเดือนละครั้ง ใช้ FRM-FIN-02|ຜູ້ຈັດການສຸ່ມນັບຢ່າງໜ້ອຍເດືອນລະເທື່ອ ໃຊ້ FRM-FIN-02|The manager makes a surprise count at least once a month with FRM-FIN-02

@fin13;SOP-FIN-08;fin;all;fin;2;;;spend
เงินทดรองและค่าเดินทาง|ເງິນທົດລອງ ແລະ ຄ່າເດີນທາງ|Advances and travel costs
~เบิกเงินไปใช้งานได้ทันเวลา และเคลียร์ครบทุกกีบ|ເບີກເງິນໄປໃຊ້ວຽກໄດ້ທັນເວລາ ແລະ ສະສາງຄົບທຸກກີບ|Staff get work money in time and account for every kip
#ขอเบิก|ຂໍເບີກ|Asking
-กรอก FRM-FIN-05 บอกงาน จำนวนเงิน และวันที่จะเคลียร์ ผู้จัดการเซ็น|ຕື່ມ FRM-FIN-05 ບອກວຽກ ຈຳນວນເງິນ ແລະ ວັນທີຈະສະສາງ ຜູ້ຈັດການເຊັນ|Fill in FRM-FIN-05 with the job, the amount and the date it will be settled. The manager signs
-เกินวงเงิน ฝ่ายบัญชีส่งคำขอ "เงินทดรอง" ในแอปให้เจ้าของอนุมัติ|ເກີນວົງເງິນ ຝ່າຍບັນຊີສົ່ງຄຳຂໍ "ເງິນທົດລອງ" ໃນແອັບໃຫ້ເຈົ້າຂອງອະນຸມັດ|Above the limit, accounting sends an advance request in the app to the owner
*คนที่ยังมีเงินทดรองเก่าไม่เคลียร์ เบิกใหม่ไม่ได้|ຄົນທີ່ຍັງມີເງິນທົດລອງເກົ່າບໍ່ສະສາງ ເບີກໃໝ່ບໍ່ໄດ້|Nobody gets a new advance while an old one is open
#เคลียร์เงิน|ສະສາງເງິນ|Settling
-ภายใน 7 วันหลังซื้อของหรือกลับจากเดินทาง ส่งใบเสร็จตัวจริงและเงินที่เหลือ|ພາຍໃນ 7 ວັນຫຼັງຊື້ຂອງ ຫຼື ກັບຈາກເດີນທາງ ສົ່ງໃບຮັບເງິນໂຕຈິງ ແລະ ເງິນທີ່ເຫຼືອ|Within 7 days of the purchase or the trip, hand in original receipts and the money left
-ฝ่ายบัญชีตรวจใบเสร็จต่อหน้า แล้วบันทึกรายจ่ายตามหมวดจริง|ຝ່າຍບັນຊີກວດໃບຮັບເງິນຕໍ່ໜ້າ ແລ້ວບັນທຶກລາຍຈ່າຍຕາມໝວດຈິງ|Accounting checks the receipts together with the person and records each cost in its real category
-ค่าเดินทางจ่ายตามใบเสร็จจริง ที่พักและอาหารไม่เกินอัตราที่เจ้าของอนุมัติ|ຄ່າເດີນທາງຈ່າຍຕາມໃບຮັບເງິນຈິງ ທີ່ພັກ ແລະ ອາຫານບໍ່ເກີນອັດຕາທີ່ເຈົ້າຂອງອະນຸມັດ|Travel is paid against real receipts. Room and meals within the rates the owner approved
*เกิน 7 วันยังไม่เคลียร์ แจ้งผู้จัดการ เกิน 14 วันแจ้งเจ้าของ|ເກີນ 7 ວັນຍັງບໍ່ສະສາງ ແຈ້ງຜູ້ຈັດການ ເກີນ 14 ວັນແຈ້ງເຈົ້າຂອງ|Still open after 7 days: tell the manager. After 14 days: tell the owner
.เงินเดือนเบิกล่วงหน้าเป็นเรื่องของ HR ไม่ใช่เงินทดรองนี้|ເງິນເດືອນເບີກລ່ວງໜ້າເປັນເລື່ອງຂອງ HR ບໍ່ແມ່ນເງິນທົດລອງນີ້|Advances on salary are handled by HR and are not covered here

@fin14;SOP-FIN-09;fin;all;fin;2;;;spend
คืนเงิน ส่วนลด และบิลยกเลิก|ຄືນເງິນ ສ່ວນຫຼຸດ ແລະ ບິນຍົກເລີກ|Refunds, discounts and voided bills
~ช่วยแขกได้เร็ว โดยทุกกีบที่ลดหรือคืนมีเหตุผลและผู้รับผิดชอบ|ຊ່ວຍແຂກໄດ້ໄວ ໂດຍທຸກກີບທີ່ຫຼຸດ ຫຼື ຄືນມີເຫດຜົນ ແລະ ຜູ້ຮັບຜິດຊອບ|Help guests fast, with a reason and a name behind every kip reduced or returned
#ส่วนลดและบิลยกเลิก|ສ່ວນຫຼຸດ ແລະ ບິນຍົກເລີກ|Discounts and voids
*ผู้จัดการเซ็นในวันเดียวกัน คนที่ออกบิลยกเลิกบิลของตัวเองไม่ได้|ຜູ້ຈັດການເຊັນໃນມື້ດຽວກັນ ຄົນທີ່ອອກບິນຍົກເລີກບິນຂອງໂຕເອງບໍ່ໄດ້|The manager signs the same day. Whoever made the bill cannot void it
-เก็บบิลที่ยกเลิกครบทุกสำเนา เขียนเหตุผลและเลขบิลใหม่|ເກັບບິນທີ່ຍົກເລີກຄົບທຸກສຳເນົາ ຂຽນເຫດຜົນ ແລະ ເລກບິນໃໝ່|Keep every copy of a voided bill, with the reason and the new bill number
-ส่วนลดประจำ เช่น บริษัทและพนักงาน ใช้ตามรายการที่เจ้าของอนุมัติไว้|ສ່ວນຫຼຸດປະຈຳ ເຊັ່ນ ບໍລິສັດ ແລະ ພະນັກງານ ໃຊ້ຕາມລາຍການທີ່ເຈົ້າຂອງອະນຸມັດໄວ້|Standing discounts, such as company and staff rates, follow the list the owner approved
#คืนเงินแขก|ຄືນເງິນແຂກ|Refunding a guest
-ตรวจเงื่อนไขการจองและใบเสร็จเดิม กรอก FRM-FIN-06 ผู้จัดการเซ็น|ກວດເງື່ອນໄຂການຈອງ ແລະ ໃບຮັບເງິນເກົ່າ ຕື່ມ FRM-FIN-06 ຜູ້ຈັດການເຊັນ|Check the booking terms and the original receipt, fill in FRM-FIN-06 and have the manager sign
*คืนทางเดิมที่แขกจ่าย และคืนให้ผู้จ่ายเท่านั้น บัตรคืนเข้าบัตรใบเดิม|ຄືນທາງເກົ່າທີ່ແຂກຈ່າຍ ແລະ ຄືນໃຫ້ຜູ້ຈ່າຍເທົ່ານັ້ນ ບັດຄືນເຂົ້າບັດໃບເກົ່າ|Refund the same way the guest paid and only to the person who paid. Card payments go back to the same card
*มีคนจ่ายเกินแล้วขอให้โอนส่วนต่างไปบัญชีอื่น ให้หยุดและแจ้งเจ้าของ เป็นวิธีโกงที่พบบ่อย|ມີຄົນຈ່າຍເກີນແລ້ວຂໍໃຫ້ໂອນສ່ວນຕ່າງໄປບັນຊີອື່ນ ໃຫ້ຢຸດ ແລະ ແຈ້ງເຈົ້າຂອງ ເປັນວິທີໂກງທີ່ພົບເລື້ອຍ|If someone overpays and asks you to send the difference to another account, stop and tell the owner. It is a common scam
-บอกแขกว่าเงินจะเข้าเมื่อไร ให้หลักฐาน และบันทึกหมวด "คืนเงินแขก"|ບອກແຂກວ່າເງິນຈະເຂົ້າເມື່ອໃດ ໃຫ້ຫຼັກຖານ ແລະ ບັນທຶກໝວດ "ຄືນເງິນແຂກ"|Tell the guest when it will arrive, give proof, and record it under "Guest refunds"
#ตรวจทุกเดือน|ກວດທຸກເດືອນ|Every month
-รวมส่วนลด บิลยกเลิก และเงินคืน แยกตามพนักงาน ส่งเจ้าของพร้อมรายงานเดือน|ລວມສ່ວນຫຼຸດ ບິນຍົກເລີກ ແລະ ເງິນຄືນ ແຍກຕາມພະນັກງານ ສົ່ງເຈົ້າຂອງພ້ອມລາຍງານເດືອນ|Total the discounts, voids and refunds by staff member and send them to the owner with the monthly report

@fin15;FRM-FIN-03;fin;all;fin;2;;;spend
ใบขออนุมัติและใบสำคัญจ่าย|ໃບຂໍອະນຸມັດ ແລະ ໃບສຳຄັນຈ່າຍ|Payment request and voucher
~หนึ่งใบต่อหนึ่งการจ่าย แนบบิลตัวจริงไว้ด้านหลัง|ໜຶ່ງໃບຕໍ່ໜຶ່ງການຈ່າຍ ແນບບິນໂຕຈິງໄວ້ດ້ານຫຼັງ|One form for each payment, with the original bill attached
?เลขที่ และวันที่|ເລກທີ ແລະ ວັນທີ|Number and date
?แผนก และผู้ขอ|ພະແນກ ແລະ ຜູ້ຂໍ|Department and person asking
?จ่ายให้ (ชื่อผู้ขายหรือผู้รับเงิน)|ຈ່າຍໃຫ້ (ຊື່ຜູ້ຂາຍ ຫຼື ຜູ້ຮັບເງິນ)|Pay to (supplier or person)
=4;รายการ|ລາຍການ|Item;เลขที่บิล|ເລກທີບິນ|Bill number;หมวดรายจ่าย|ໝວດລາຍຈ່າຍ|Expense category;จำนวนเงิน|ຈຳນວນເງິນ|Amount
?รวมเงิน (ตัวเลขและตัวอักษร)|ລວມເງິນ (ຕົວເລກ ແລະ ຕົວອັກສອນ)|Total, in figures and words
?2 เหตุผลที่ต้องจ่าย|ເຫດຜົນທີ່ຕ້ອງຈ່າຍ|Why it is needed
#เอกสารครบ|ເອກະສານຄົບ|Papers complete
^ใบขอซื้อหรือใบสั่งซื้อ|ໃບຂໍຊື້ ຫຼື ໃບສັ່ງຊື້|Purchase request or order
^ใบตรวจรับของ FRM-STO-01|ໃບກວດຮັບຂອງ FRM-STO-01|Goods receiving log FRM-STO-01
^บิลหรือใบกำกับภาษีตัวจริง|ບິນ ຫຼື ໃບເກັບເງິນອາກອນໂຕຈິງ|Original bill or tax invoice
^มีงบของเดือนนี้เหลือ|ມີງົບຂອງເດືອນນີ້ເຫຼືອ|Money left in this month's budget
#การจ่าย|ການຈ່າຍ|Payment
&เงินสด ผู้รับเงิน|ເງິນສົດ ຜູ້ຮັບເງິນ|Cash, received by
&โอน บัญชีเลขที่ และวันที่โอน|ໂອນ ບັນຊີເລກທີ ແລະ ວັນທີໂອນ|Transfer, account number and date
%ผู้ขอ|ຜູ້ຂໍ|Requested by;ฝ่ายบัญชีตรวจ|ຝ່າຍບັນຊີກວດ|Checked by accounting;ผู้อนุมัติ|ຜູ້ອະນຸມັດ|Approved by;ผู้รับเงิน|ຜູ້ຮັບເງິນ|Received by

@fin16;FRM-FIN-04;fin;all;fin;2;;;spend
ใบสำคัญเงินสดย่อย|ໃບສຳຄັນເງິນສົດຍ່ອຍ|Petty cash voucher
~ใช้เมื่อร้านไม่มีใบเสร็จ หรือรวมใบเสร็จเพื่อขอเติมเงิน|ໃຊ້ເມື່ອຮ້ານບໍ່ມີໃບຮັບເງິນ ຫຼື ລວມໃບຮັບເງິນເພື່ອຂໍເຕີມເງິນ|For shops that give no receipt, or to list receipts when filling up the fund
?เลขที่ และวันที่|ເລກທີ ແລະ ວັນທີ|Number and date
=8;วันที่|ວັນທີ|Date;ซื้ออะไร จากไหน|ຊື້ຫຍັງ ຈາກໃສ|What and where from;แผนก|ພະແນກ|Department;มีใบเสร็จ|ມີໃບຮັບເງິນ|Receipt;จำนวนเงิน (กีบ)|ຈຳນວນເງິນ (ກີບ)|Amount (kip)
?รวมจ่าย|ລວມຈ່າຍ|Total paid
?เงินสดที่นับได้ในกล่อง|ເງິນສົດທີ່ນັບໄດ້ໃນກ່ອງ|Cash counted in the box
?รวมสองยอด ต้องเท่ากับวงเงิน|ລວມສອງຍອດ ຕ້ອງເທົ່າກັບວົງເງິນ|Both together, equal to the fund
.ไม่มีใบเสร็จ ให้เขียนชื่อร้าน สถานที่ และเบอร์โทร|ບໍ່ມີໃບຮັບເງິນ ໃຫ້ຂຽນຊື່ຮ້ານ ສະຖານທີ່ ແລະ ເບີໂທ|With no receipt, write the shop's name, place and phone number
%ผู้ซื้อหรือผู้ถือเงิน|ຜູ້ຊື້ ຫຼື ຜູ້ຖືເງິນ|Buyer or holder;ผู้จัดการ|ຜູ້ຈັດການ|Manager;ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting

@fin17;FRM-FIN-05;fin;all;fin;2;;;spend
ใบเบิกและเคลียร์เงินทดรอง|ໃບເບີກ ແລະ ສະສາງເງິນທົດລອງ|Advance and settlement form
~ใช้ใบเดียวตั้งแต่เบิกจนเคลียร์เสร็จ|ໃຊ້ໃບດຽວຕັ້ງແຕ່ເບີກຈົນສະສາງແລ້ວ|One form from the advance to the settlement
#เบิกเงิน|ເບີກເງິນ|Advance
?ชื่อ แผนก และวันที่|ຊື່ ພະແນກ ແລະ ວັນທີ|Name, department and date
?2 ใช้เงินเพื่องานอะไร|ໃຊ້ເງິນເພື່ອວຽກຫຍັງ|What the money is for
?จำนวนเงินที่ขอ|ຈຳນວນເງິນທີ່ຂໍ|Amount asked for
?จะเคลียร์ภายในวันที่ (ไม่เกิน 7 วันหลังจบงาน)|ຈະສະສາງພາຍໃນວັນທີ (ບໍ່ເກີນ 7 ວັນຫຼັງຈົບວຽກ)|Will be settled by (within 7 days of finishing)
%ผู้เบิก|ຜູ້ເບີກ|Requested by;ผู้อนุมัติ|ຜູ້ອະນຸມັດ|Approved by;ผู้จ่ายเงิน|ຜູ້ຈ່າຍເງິນ|Paid by
#เคลียร์เงิน|ສະສາງເງິນ|Settlement
=6;วันที่|ວັນທີ|Date;รายการ|ລາຍການ|Item;เลขที่ใบเสร็จ|ເລກທີໃບຮັບເງິນ|Receipt number;จำนวนเงิน|ຈຳນວນເງິນ|Amount
?รวมใช้จริง|ລວມໃຊ້ຈິງ|Total spent
&คืนเงินที่เหลือ|ຄືນເງິນທີ່ເຫຼືອ|Money returned
&จ่ายเพิ่มให้ผู้เบิก|ຈ່າຍເພີ່ມໃຫ້ຜູ້ເບີກ|Extra paid to the person
%ผู้เบิก|ຜູ້ເບີກ|Requested by;ฝ่ายบัญชีตรวจ|ຝ່າຍບັນຊີກວດ|Checked by accounting

@fin18;FRM-FIN-06;fin;all;fin;2;;;spend
ใบขอคืนเงิน ส่วนลด หรือยกเลิกบิล|ໃບຂໍຄືນເງິນ ສ່ວນຫຼຸດ ຫຼື ຍົກເລີກບິນ|Refund, discount or void request
~บอกเหตุผลและผู้อนุมัติของทุกยอดที่ลดหรือคืน|ບອກເຫດຜົນ ແລະ ຜູ້ອະນຸມັດຂອງທຸກຍອດທີ່ຫຼຸດ ຫຼື ຄືນ|Show the reason and the approver for every amount reduced or returned
^คืนเงิน|ຄືນເງິນ|Refund
^ส่วนลด|ສ່ວນຫຼຸດ|Discount
^ยกเลิกบิล|ຍົກເລີກບິນ|Void
?วันที่ ชื่อแขก และเลขห้องหรือโต๊ะ|ວັນທີ ຊື່ແຂກ ແລະ ເລກຫ້ອງ ຫຼື ໂຕະ|Date, guest name and room or table
?เลขที่บิลเดิม และยอดเดิม|ເລກທີບິນເກົ່າ ແລະ ຍອດເກົ່າ|Original bill number and amount
?ยอดที่ลดหรือคืน|ຍອດທີ່ຫຼຸດ ຫຼື ຄືນ|Amount reduced or returned
?3 เหตุผล|ເຫດຜົນ|Reason
#วิธีคืนเงิน|ວິທີຄືນເງິນ|How it is returned
&เงินสด ผู้รับ|ເງິນສົດ ຜູ້ຮັບ|Cash, received by
&เข้าบัตรใบเดิม เลขอ้างอิง|ເຂົ້າບັດໃບເກົ່າ ເລກອ້າງອີງ|Same card, reference number
&โอนเข้าบัญชีของผู้จ่าย|ໂອນເຂົ້າບັນຊີຂອງຜູ້ຈ່າຍ|Transfer to the payer's account
%ผู้ขอ|ຜູ້ຂໍ|Requested by;ผู้จัดการ|ຜູ້ຈັດການ|Manager;ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting;แขก (ถ้าคืนเงินสด)|ແຂກ (ຖ້າຄືນເງິນສົດ)|Guest, for a cash refund

@fin20;SOP-FIN-10;fin;all;fin;2;;;buy
จากสั่งซื้อถึงจ่ายเงิน|ຈາກສັ່ງຊື້ຮອດຈ່າຍເງິນ|From purchase to payment
~จ่ายเฉพาะของที่สั่ง ได้รับจริง และราคาตรง ใช้คู่กับ SOP-STO-02|ຈ່າຍສະເພາະຂອງທີ່ສັ່ງ ໄດ້ຮັບຈິງ ແລະ ລາຄາກົງ ໃຊ້ຄູ່ກັບ SOP-STO-02|Pay only for what was ordered, received and priced as agreed. Used with SOP-STO-02
#เลือกผู้ขาย|ເລືອກຜູ້ຂາຍ|Choosing suppliers
-ผู้ขายใหม่กรอก FRM-FIN-08 แนบใบทะเบียนวิสาหกิจ เลขผู้เสียภาษี และบัญชีธนาคารชื่อเดียวกัน|ຜູ້ຂາຍໃໝ່ຕື່ມ FRM-FIN-08 ແນບໃບທະບຽນວິສາຫະກິດ ເລກປະຈຳຕົວຜູ້ເສຍອາກອນ ແລະ ບັນຊີທະນາຄານຊື່ດຽວກັນ|New suppliers complete FRM-FIN-08 with their business registration, tax number and a bank account in the same name
-ของราคาสูงหรือของใหม่ เปรียบเทียบอย่างน้อย 3 ร้านใน FRM-FIN-07|ຂອງລາຄາສູງ ຫຼື ຂອງໃໝ່ ປຽບທຽບຢ່າງໜ້ອຍ 3 ຮ້ານໃນ FRM-FIN-07|For costly or new items, compare at least 3 suppliers on FRM-FIN-07
-ทบทวนราคาของที่ซื้อประจำ 10 รายการแรกทุก 6 เดือน|ທົບທວນລາຄາຂອງທີ່ຊື້ປະຈຳ 10 ລາຍການທຳອິດທຸກ 6 ເດືອນ|Review the prices of the 10 biggest regular items every 6 months
#เทียบเอกสาร 3 ใบ|ທຽບເອກະສານ 3 ໃບ|Match three papers
*ใบสั่งซื้อ ใบตรวจรับ และบิล ต้องตรงกันทั้งชนิด จำนวน และราคา|ໃບສັ່ງຊື້ ໃບກວດຮັບ ແລະ ບິນ ຕ້ອງກົງກັນທັງຊະນິດ ຈຳນວນ ແລະ ລາຄາ|The order, the receiving log and the bill must agree on item, quantity and price
-ของขาดหรือคืน ให้ผู้ขายออกใบลดหนี้ หรือแก้ยอดบนบิลพร้อมลายเซ็นทั้งสองฝ่าย|ຂອງຂາດ ຫຼື ຄືນ ໃຫ້ຜູ້ຂາຍອອກໃບຫຼຸດໜີ້ ຫຼື ແກ້ຍອດໃສ່ບິນພ້ອມລາຍເຊັນທັງສອງຝ່າຍ|For short or returned goods, get a credit note, or correct the bill with both signatures
*ไม่จ่ายจากใบเสนอราคา สำเนา หรือรูปถ่าย ต้องเป็นบิลตัวจริง|ບໍ່ຈ່າຍຈາກໃບສະເໜີລາຄາ ສຳເນົາ ຫຼື ຮູບຖ່າຍ ຕ້ອງເປັນບິນໂຕຈິງ|Never pay from a quotation, copy or photo. Only the original bill
#บันทึกและวางแผนจ่าย|ບັນທຶກ ແລະ ວາງແຜນຈ່າຍ|Record and plan
-บันทึกบิลในแอปวันที่ได้รับ หน้า "บิลและลูกหนี้" ใส่วันครบกำหนด แอปจะเตือนและกันเลขที่บิลซ้ำ|ບັນທຶກບິນໃນແອັບວັນທີ່ໄດ້ຮັບ ໜ້າ "ບິນ ແລະ ລູກໜີ້" ໃສ່ວັນຄົບກຳນົດ ແອັບຈະເຕືອນ ແລະ ກັນເລກທີບິນຊ້ຳ|Enter the bill in the app the day it arrives under "Bills and debtors" with its due date. The app reminds you and refuses a repeated bill number
-จ่ายสัปดาห์ละรอบ รวมบิลที่ครบกำหนดใน 7 วัน ส่งเจ้าของอนุมัติพร้อมกัน|ຈ່າຍອາທິດລະຮອບ ລວມບິນທີ່ຄົບກຳນົດໃນ 7 ວັນ ສົ່ງເຈົ້າຂອງອະນຸມັດພ້ອມກັນ|Pay once a week: gather the bills due within 7 days and send them to the owner together
-ทุกสิ้นเดือน เทียบใบสรุปยอดของผู้ขายรายใหญ่กับแอป|ທຸກທ້າຍເດືອນ ທຽບໃບສະຫຼຸບຍອດຂອງຜູ້ຂາຍລາຍໃຫຍ່ກັບແອັບ|Every month end, compare the main suppliers' statements with the app
#มัดจำผู้ขาย|ມັດຈຳຜູ້ຂາຍ|Deposits to suppliers
-จ่ายล่วงหน้าเมื่อมีสัญญาหรือใบสั่งซื้อที่เจ้าของอนุมัติ และจดยอดที่ต้องหักตอนจ่ายงวดสุดท้าย|ຈ່າຍລ່ວງໜ້າເມື່ອມີສັນຍາ ຫຼື ໃບສັ່ງຊື້ທີ່ເຈົ້າຂອງອະນຸມັດ ແລະ ຈົດຍອດທີ່ຕ້ອງຫັກຕອນຈ່າຍງວດສຸດທ້າຍ|Pay in advance only under a contract or order the owner approved, and note the amount to take off the last payment

@fin21;SOP-FIN-11;fin;all;fin;2;;;buy
สต๊อกสิ้นเดือน และต้นทุนอาหารกับเครื่องดื่ม|ສະຕັອກທ້າຍເດືອນ ແລະ ຕົ້ນທຶນອາຫານກັບເຄື່ອງດື່ມ|Month-end stock, and food and drinks cost
~รู้ต้นทุนจริงทุกเดือน และเห็นของหายหรือสูญเปล่าเร็ว|ຮູ້ຕົ້ນທຶນຈິງທຸກເດືອນ ແລະ ເຫັນຂອງຫາຍ ຫຼື ສູນເສຍໄວ|Know the true cost every month, and spot loss and waste early
#นับสต๊อก|ນັບສະຕັອກ|Count
*วันสุดท้ายของเดือนหลังปิดครัว นับ 2 คน ฝ่ายบัญชีเป็นคนจด ตาม SOP-STO-02|ມື້ສຸດທ້າຍຂອງເດືອນຫຼັງປິດຄົວ ນັບ 2 ຄົນ ຝ່າຍບັນຊີເປັນຄົນຈົດ ຕາມ SOP-STO-02|On the last day of the month after the kitchen closes, two people count and accounting writes, under SOP-STO-02
-นับให้ครบทุกที่: คลัง ครัว บาร์ ตู้แช่ และมินิบาร์ ขวดที่เปิดแล้วประมาณเป็นส่วนสิบ|ນັບໃຫ້ຄົບທຸກບ່ອນ: ສາງ ຄົວ ບາ ຕູ້ແຊ່ ແລະ ມິນິບາ ແກ້ວທີ່ເປີດແລ້ວປະມານເປັນສ່ວນສິບ|Count every place: store, kitchen, bar, freezers and minibars. Estimate open bottles in tenths
-ตีราคาตามราคาซื้อล่าสุด ใช้วิธีเดียวกันทุกเดือน|ຕີລາຄາຕາມລາຄາຊື້ຫຼ້າສຸດ ໃຊ້ວິທີດຽວກັນທຸກເດືອນ|Value at the latest purchase price, the same way every month
#คำนวณ|ຄິດໄລ່|Work it out
*ต้นทุนที่ใช้ = สต๊อกต้นเดือน + ซื้อระหว่างเดือน − สต๊อกสิ้นเดือน|ຕົ້ນທຶນທີ່ໃຊ້ = ສະຕັອກຕົ້ນເດືອນ + ຊື້ລະຫວ່າງເດືອນ − ສະຕັອກທ້າຍເດືອນ|Cost used = opening stock + purchases − closing stock
-หักอาหารพนักงาน ของที่เลี้ยงแขก และของเสียที่จดไว้ แยกออกจากต้นทุนขาย|ຫັກອາຫານພະນັກງານ ຂອງທີ່ລ້ຽງແຂກ ແລະ ຂອງເສຍທີ່ຈົດໄວ້ ແຍກອອກຈາກຕົ້ນທຶນຂາຍ|Take out staff meals, items given to guests and recorded waste, and show them apart
-% ต้นทุนอาหาร = ต้นทุนอาหาร ÷ ยอดขายอาหาร × 100 เครื่องดื่มทำแยกกัน ใช้ FRM-FIN-10|% ຕົ້ນທຶນອາຫານ = ຕົ້ນທຶນອາຫານ ÷ ຍອດຂາຍອາຫານ × 100 ເຄື່ອງດື່ມເຮັດແຍກກັນ ໃຊ້ FRM-FIN-10|Food cost % = food cost ÷ food sales × 100. Do drinks separately, on FRM-FIN-10
#ดูผลและแก้|ເບິ່ງຜົນ ແລະ ແກ້|Act on it
-เทียบกับเป้าที่เจ้าของตั้งในงบ และเดือนก่อน|ທຽບກັບເປົ້າທີ່ເຈົ້າຂອງຕັ້ງໃນງົບ ແລະ ເດືອນກ່ອນ|Compare with the owner's target in the budget and with last month
-สูงกว่าเป้าเกิน 2 จุด ประชุมกับหัวหน้าครัวหรือบาร์ภายใน 3 วัน ดูราคาซื้อ ขนาดจาน ของเสีย และบิลยกเลิก|ສູງກວ່າເປົ້າເກີນ 2 ຈຸດ ປະຊຸມກັບຫົວໜ້າຄົວ ຫຼື ບາພາຍໃນ 3 ວັນ ເບິ່ງລາຄາຊື້ ຂະໜາດຈານ ຂອງເສຍ ແລະ ບິນຍົກເລີກ|More than 2 points above target: meet the head chef or bar head within 3 days and look at prices, portions, waste and voids
-สต๊อกต่างจากแอปเกิน 2% ให้นับซ้ำและหาสาเหตุก่อนปรับยอด|ສະຕັອກຕ່າງຈາກແອັບເກີນ 2% ໃຫ້ນັບຊ້ຳ ແລະ ຫາສາເຫດກ່ອນປັບຍອດ|If stock differs from the app by more than 2%, count again and find the cause before correcting

@fin22;SOP-FIN-12;fin;all;fin;2;;;buy
ทรัพย์สินของโรงแรม|ຊັບສິນຂອງໂຮງແຮມ|Hotel assets
~รู้ว่ามีอะไร อยู่ที่ไหน สภาพอย่างไร และใครดูแล|ຮູ້ວ່າມີຫຍັງ ຢູ່ໃສ ສະພາບແນວໃດ ແລະ ໃຜດູແລ|Know what we own, where it is, its condition and who looks after it
#รับเข้า|ຮັບເຂົ້າ|When it arrives
-ของที่ใช้ได้เกิน 1 ปีและราคาถึงเกณฑ์ที่ผู้ทำบัญชีกำหนด ลงทะเบียน FRM-FIN-09 วันที่รับ|ຂອງທີ່ໃຊ້ໄດ້ເກີນ 1 ປີ ແລະ ລາຄາຮອດເກນທີ່ຜູ້ເຮັດບັນຊີກຳນົດ ລົງທະບຽນ FRM-FIN-09 ວັນທີ່ຮັບ|Items that last over a year and reach the value set by the accountant go on register FRM-FIN-09 the day they arrive
-ติดเลขทรัพย์สิน ถ่ายรูป เก็บบิลและใบรับประกันในแฟ้มเดียวกัน|ຕິດເລກຊັບສິນ ຖ່າຍຮູບ ເກັບບິນ ແລະ ໃບຮັບປະກັນໃນແຟ້ມດຽວກັນ|Label it with its number, photograph it, and file the bill and warranty together
-ผู้ทำบัญชีคิดค่าเสื่อมตามอัตราที่กฎหมายภาษีกำหนด|ຜູ້ເຮັດບັນຊີຄິດຄ່າເສື່ອມຕາມອັດຕາທີ່ກົດໝາຍອາກອນກຳນົດ|The accountant works out depreciation at the rates set by the tax law
#ระหว่างใช้|ລະຫວ່າງໃຊ້|While in use
*ย้ายแผนก ยืม หรือนำออกนอกโรงแรม ต้องกรอกใบและมีลายเซ็นผู้จัดการ|ຍ້າຍພະແນກ ຢືມ ຫຼື ນຳອອກນອກໂຮງແຮມ ຕ້ອງຕື່ມໃບ ແລະ ມີລາຍເຊັນຜູ້ຈັດການ|Moving, lending or taking an item off the property needs a form and the manager's signature
-ซ่อมรวมเกินครึ่งหนึ่งของราคาซื้อใหม่ ให้เสนอเปลี่ยนแทนซ่อม|ສ້ອມລວມເກີນເຄິ່ງໜຶ່ງຂອງລາຄາຊື້ໃໝ່ ໃຫ້ສະເໜີປ່ຽນແທນສ້ອມ|When repairs add up to more than half the price of a new one, propose replacing it
#นับและตัดออก|ນັບ ແລະ ຕັດອອກ|Count and write off
*นับทุกชิ้นปีละครั้งในเดือนมกราคม โดยคนที่ไม่ได้ดูแลของนั้น|ນັບທຸກຊິ້ນປີລະເທື່ອໃນເດືອນມັງກອນ ໂດຍຄົນທີ່ບໍ່ໄດ້ດູແລຂອງນັ້ນ|Count everything once a year in January, by someone who does not look after the items
*ขาย บริจาค หรือทิ้ง ต้องให้เจ้าของอนุมัติในแอปทุกครั้ง เงินที่ได้ลงเป็นรายได้อื่น|ຂາຍ ບໍລິຈາກ ຫຼື ຖິ້ມ ຕ້ອງໃຫ້ເຈົ້າຂອງອະນຸມັດໃນແອັບທຸກຄັ້ງ ເງິນທີ່ໄດ້ລົງເປັນລາຍໄດ້ອື່ນ|Selling, giving away or scrapping always needs the owner's approval in the app. Record the money as other income
-ตรวจวงเงินประกันภัยให้พอกับมูลค่าทรัพย์สินทุกปี|ກວດວົງເງິນປະກັນໄພໃຫ້ພໍກັບມູນຄ່າຊັບສິນທຸກປີ|Check every year that the insurance covers the value of the assets

@fin23;FRM-FIN-07;fin;all;fin;2;;;buy
ใบขอซื้อและเปรียบเทียบราคา|ໃບຂໍຊື້ ແລະ ປຽບທຽບລາຄາ|Purchase request and price comparison
~ใช้กับของราคาสูง ของใหม่ และทุกครั้งที่เกินวงเงิน|ໃຊ້ກັບຂອງລາຄາສູງ ຂອງໃໝ່ ແລະ ທຸກຄັ້ງທີ່ເກີນວົງເງິນ|For costly items, new items and anything above the limit
?แผนก ผู้ขอ และวันที่|ພະແນກ ຜູ້ຂໍ ແລະ ວັນທີ|Department, person asking and date
?ของหรือบริการที่ต้องการ และจำนวน|ຂອງ ຫຼື ບໍລິການທີ່ຕ້ອງການ ແລະ ຈຳນວນ|What is needed and how many
?2 เหตุผล และวันที่ต้องใช้|ເຫດຜົນ ແລະ ວັນທີຕ້ອງໃຊ້|Reason and date needed
^ตรวจแล้ว ไม่มีของเหลือในคลัง|ກວດແລ້ວ ບໍ່ມີຂອງເຫຼືອໃນສາງ|Checked: none left in the store
^อยู่ในงบของเดือนนี้|ຢູ່ໃນງົບຂອງເດືອນນີ້|In this month's budget
#เปรียบเทียบราคา|ປຽບທຽບລາຄາ|Price comparison
=0;หัวข้อ|ຫົວຂໍ້|Point;ร้านที่ 1|ຮ້ານທີ 1|Supplier 1;ร้านที่ 2|ຮ້ານທີ 2|Supplier 2;ร้านที่ 3|ຮ້ານທີ 3|Supplier 3
+ชื่อร้านและเบอร์โทร|ຊື່ຮ້ານ ແລະ ເບີໂທ|Name and phone;;;
+ราคารวมภาษีและค่าส่ง|ລາຄາລວມອາກອນ ແລະ ຄ່າສົ່ງ|Price with tax and delivery;;;
+คุณภาพหรือรุ่น|ຄຸນນະພາບ ຫຼື ລຸ້ນ|Quality or model;;;
+รับประกัน|ຮັບປະກັນ|Warranty;;;
+วันส่งของ|ວັນສົ່ງຂອງ|Delivery date;;;
+เครดิตกี่วัน|ເຄຣດິດຈັກວັນ|Days of credit;;;
?2 ร้านที่เลือก และเหตุผล (ถ้าไม่ใช่ราคาต่ำสุด ให้อธิบาย)|ຮ້ານທີ່ເລືອກ ແລະ ເຫດຜົນ (ຖ້າບໍ່ແມ່ນລາຄາຕ່ຳສຸດ ໃຫ້ອະທິບາຍ)|Supplier chosen and why. Explain if it is not the cheapest
^ผู้ขอไม่มีความเกี่ยวข้องกับร้านที่เลือก|ຜູ້ຂໍບໍ່ມີຄວາມກ່ຽວຂ້ອງກັບຮ້ານທີ່ເລືອກ|The person asking has no tie to the supplier chosen
%ผู้ขอ|ຜູ້ຂໍ|Requested by;ผู้จัดการ|ຜູ້ຈັດການ|Manager;ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting;เจ้าของ (เกินวงเงิน)|ເຈົ້າຂອງ (ເກີນວົງເງິນ)|Owner, above the limit

@fin24;FRM-FIN-08;fin;all;fin;2;;;buy
ทะเบียนผู้ขาย|ທະບຽນຜູ້ຂາຍ|Supplier record
~รู้ว่าผู้ขายมีตัวตนจริง และเงินเข้าบัญชีที่ถูกต้อง|ຮູ້ວ່າຜູ້ຂາຍມີຕົວຕົນຈິງ ແລະ ເງິນເຂົ້າບັນຊີທີ່ຖືກຕ້ອງ|Know that the supplier is real and the money reaches the right account
^ผู้ขายใหม่|ຜູ້ຂາຍໃໝ່|New supplier
^เปลี่ยนข้อมูลหรือบัญชีธนาคาร|ປ່ຽນຂໍ້ມູນ ຫຼື ບັນຊີທະນາຄານ|Change of details or bank account
?ชื่อกิจการ และชื่อผู้ติดต่อ|ຊື່ກິດຈະການ ແລະ ຊື່ຜູ້ຕິດຕໍ່|Business name and contact person
?ที่อยู่ เบอร์โทร และอีเมล|ທີ່ຢູ່ ເບີໂທ ແລະ ອີເມວ|Address, phone and email
?เลขทะเบียนวิสาหกิจ และเลขผู้เสียภาษี|ເລກທະບຽນວິສາຫະກິດ ແລະ ເລກປະຈຳຕົວຜູ້ເສຍອາກອນ|Business registration and tax number
?ขายอะไรให้เรา|ຂາຍຫຍັງໃຫ້ພວກເຮົາ|What they supply
?เครดิตกี่วัน และวงเงินเครดิต|ເຄຣດິດຈັກວັນ ແລະ ວົງເງິນເຄຣດິດ|Days of credit and credit limit
?ธนาคาร ชื่อบัญชี และเลขที่บัญชี|ທະນາຄານ ຊື່ບັນຊີ ແລະ ເລກທີບັນຊີ|Bank, account name and number
#ตรวจแล้ว|ກວດແລ້ວ|Checked
^มีสำเนาทะเบียนวิสาหกิจและเลขผู้เสียภาษี|ມີສຳເນົາທະບຽນວິສາຫະກິດ ແລະ ເລກປະຈຳຕົວຜູ້ເສຍອາກອນ|Copy of the registration and tax number
^ชื่อบัญชีตรงกับชื่อกิจการหรือเจ้าของกิจการ|ຊື່ບັນຊີກົງກັບຊື່ກິດຈະການ ຫຼື ເຈົ້າຂອງກິດຈະການ|Account name matches the business or its owner
&โทรยืนยันบัญชีกับเบอร์ที่มีอยู่เดิม พูดกับใคร เมื่อไร|ໂທຢືນຢັນບັນຊີກັບເບີທີ່ມີຢູ່ເກົ່າ ເວົ້າກັບໃຜ ເມື່ອໃດ|Account confirmed by calling the known number: who and when
^ไม่ใช่ญาติหรือกิจการของพนักงาน หรือเปิดเผยแล้วตาม POL-FIN-03|ບໍ່ແມ່ນຍາດພີ່ນ້ອງ ຫຼື ກິດຈະການຂອງພະນັກງານ ຫຼື ເປີດເຜີຍແລ້ວຕາມ POL-FIN-03|Not a relative's or staff member's business, or declared under POL-FIN-03
%ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting;ผู้จัดการ|ຜູ້ຈັດການ|Manager;เจ้าของ|ເຈົ້າຂອງ|Owner

@fin25;FRM-FIN-09;fin;all;fin;2;;;buy
ทะเบียนทรัพย์สิน และใบย้ายหรือตัดออก|ທະບຽນຊັບສິນ ແລະ ໃບຍ້າຍ ຫຼື ຕັດອອກ|Asset register, transfer and write-off
~ใช้กับ SOP-FIN-12|ໃຊ້ກັບ SOP-FIN-12|Used with SOP-FIN-12
#ทะเบียน|ທະບຽນ|Register
=10;เลขที่|ເລກທີ|Number;ชื่อและรุ่น|ຊື່ ແລະ ລຸ້ນ|Name and model;วันที่ซื้อ|ວັນທີຊື້|Bought on;ราคา|ລາຄາ|Price;อยู่ที่ไหน|ຢູ່ໃສ|Where;ผู้ดูแล|ຜູ້ດູແລ|Looked after by;สภาพ|ສະພາບ|Condition;วันที่นับ|ວັນທີນັບ|Counted on
#ย้าย ยืม หรือตัดออก|ຍ້າຍ ຢືມ ຫຼື ຕັດອອກ|Move, lend or write off
?เลขที่และชื่อทรัพย์สิน|ເລກທີ ແລະ ຊື່ຊັບສິນ|Asset number and name
&ย้าย จาก และไปที่|ຍ້າຍ ຈາກ ແລະ ໄປທີ່|Move, from and to
&ยืม ผู้ยืม และวันที่คืน|ຢືມ ຜູ້ຢືມ ແລະ ວັນທີຄືນ|Lend, to whom and return date
&ขาย ราคา และผู้ซื้อ|ຂາຍ ລາຄາ ແລະ ຜູ້ຊື້|Sell, price and buyer
&ทิ้งหรือบริจาค เหตุผล|ຖິ້ມ ຫຼື ບໍລິຈາກ ເຫດຜົນ|Scrap or give away, reason
%ผู้ดูแล|ຜູ້ດູແລ|Looked after by;ผู้จัดการ|ຜູ້ຈັດການ|Manager;ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting;เจ้าของ|ເຈົ້າຂອງ|Owner

@fin26;FRM-FIN-10;fin;all;fin;2;;;buy
ใบคำนวณต้นทุนอาหารและเครื่องดื่ม|ໃບຄິດໄລ່ຕົ້ນທຶນອາຫານ ແລະ ເຄື່ອງດື່ມ|Food and drinks cost worksheet
~ทำทุกเดือนหลังนับสต๊อก ตาม SOP-FIN-11|ເຮັດທຸກເດືອນຫຼັງນັບສະຕັອກ ຕາມ SOP-FIN-11|Done every month after the stock count, under SOP-FIN-11
?เดือน และสถานที่|ເດືອນ ແລະ ສະຖານທີ່|Month and property
=0;รายการ (กีบ)|ລາຍການ (ກີບ)|Item (kip);อาหาร|ອາຫານ|Food;เครื่องดื่ม|ເຄື່ອງດື່ມ|Drinks
+1. สต๊อกต้นเดือน|1. ສະຕັອກຕົ້ນເດືອນ|1. Opening stock;;
+2. ซื้อระหว่างเดือน|2. ຊື້ລະຫວ່າງເດືອນ|2. Purchases;;
+3. สต๊อกสิ้นเดือน|3. ສະຕັອກທ້າຍເດືອນ|3. Closing stock;;
+4. ใช้ไป = 1 + 2 − 3|4. ໃຊ້ໄປ = 1 + 2 − 3|4. Used = 1 + 2 − 3;;
+5. อาหารพนักงาน|5. ອາຫານພະນັກງານ|5. Staff meals;;
+6. เลี้ยงแขกและของแถม|6. ລ້ຽງແຂກ ແລະ ຂອງແຖມ|6. Given to guests;;
+7. ของเสียที่จดไว้|7. ຂອງເສຍທີ່ຈົດໄວ້|7. Recorded waste;;
+8. ต้นทุนขาย = 4 − 5 − 6 − 7|8. ຕົ້ນທຶນຂາຍ = 4 − 5 − 6 − 7|8. Cost of sales = 4 − 5 − 6 − 7;;
+9. ยอดขายก่อนภาษี|9. ຍອດຂາຍກ່ອນອາກອນ|9. Sales before tax;;
+10. % ต้นทุน = 8 ÷ 9 × 100|10. % ຕົ້ນທຶນ = 8 ÷ 9 × 100|10. Cost % = 8 ÷ 9 × 100;;
+11. เป้าหมาย %|11. ເປົ້າໝາຍ %|11. Target %;;
+12. เดือนก่อน %|12. ເດືອນກ່ອນ %|12. Last month %;;
?3 สาเหตุที่ต่าง และสิ่งที่จะแก้|ສາເຫດທີ່ຕ່າງ ແລະ ສິ່ງທີ່ຈະແກ້|Why it differs and what will change
%ฝ่ายบัญชี|ຝ່າຍບັນຊີ|Accounting;หัวหน้าครัวหรือบาร์|ຫົວໜ້າຄົວ ຫຼື ບາ|Head chef or bar head;ผู้จัดการ|ຜູ້ຈັດການ|Manager
`);
