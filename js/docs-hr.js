/* HR documents, part 1: recruitment, starting work, time and leave, pay. How to write them is at the top of docs.js.
   The ninth field of a header is the group on the HR page. "hr" as who sees it means HR and the owner only. */
const HRG = {
  hire: _('รับสมัครและคัดเลือก|ຮັບສະໝັກ ແລະ ຄັດເລືອກ|Recruitment'), start: _('เริ่มงาน|ເລີ່ມວຽກ|Starting work'), time: _('เวลา ลา และโอที|ເວລາ ລາພັກ ແລະ ໂອທີ|Time, leave and overtime'),
  pay: _('ค่าจ้างและสวัสดิการ|ຄ່າຈ້າງ ແລະ ສະຫວັດດີການ|Pay and benefits'), perf: _('ผลงานและการพัฒนา|ຜົນງານ ແລະ ການພັດທະນາ|Performance and training'), rules: _('ระเบียบ วินัย และร้องเรียน|ລະບຽບ ວິໄນ ແລະ ການຮ້ອງຮຽນ|Rules, conduct and complaints'),
  health: _('สุขภาพและความปลอดภัย|ສຸຂະພາບ ແລະ ຄວາມປອດໄພ|Health and safety'), leave: _('พ้นสภาพ|ອອກຈາກວຽກ|Leaving'), office: _('งานประจำของ HR|ວຽກປະຈຳຂອງ HR|HR office'),
};
docs(`
@hr10;SOP-HR-02;hr;all;mgr;2;;;hire
สรรหาและคัดเลือกพนักงาน|ຊອກຫາ ແລະ ຄັດເລືອກພະນັກງານ|Recruitment and selection
~ได้คนที่ทำงานได้จริง ด้วยวิธีที่ยุติธรรมและเหมือนกันทุกคน|ໄດ້ຄົນທີ່ເຮັດວຽກໄດ້ຈິງ ດ້ວຍວິທີທີ່ຍຸຕິທຳ ແລະ ຄືກັນທຸກຄົນ|Find people who can do the job, with a fair process that is the same for everyone
#ขอคนและประกาศ|ຂໍຄົນ ແລະ ປະກາດ|Request and advertise
-หัวหน้าแผนกกรอก FRM-HR-04 ผู้จัดการและเจ้าของอนุมัติก่อนประกาศรับ|ຫົວໜ້າພະແນກຕື່ມ FRM-HR-04 ຜູ້ຈັດການ ແລະ ເຈົ້າຂອງອະນຸມັດກ່ອນປະກາດຮັບ|The department head fills in FRM-HR-04. Manager and owner approve before the job is advertised
-ประกาศหน้าที่ กะ ช่วงค่าจ้าง และวิธีสมัคร ให้พนักงานในโรงแรมสมัครก่อน|ປະກາດໜ້າທີ່ ກະ ຊ່ວງຄ່າຈ້າງ ແລະ ວິທີສະໝັກ ໃຫ້ພະນັກງານໃນໂຮງແຮມສະໝັກກ່ອນ|State the duties, shifts, pay range and how to apply. Offer it to current staff first
*รับคนอายุ 18 ปีขึ้นไป ห้ามระบุเพศ ศาสนา ชนเผ่า หรือความพิการที่ไม่เกี่ยวกับงาน|ຮັບຄົນອາຍຸ 18 ປີຂຶ້ນໄປ ຫ້າມລະບຸເພດ ສາສະໜາ ຊົນເຜົ່າ ຫຼື ຄວາມພິການທີ່ບໍ່ກ່ຽວກັບວຽກ|Hire people aged 18 or over. Never ask for a gender, religion, ethnicity or ability that the job does not need
*ห้ามเก็บเงินจากผู้สมัคร และห้ามยึดเอกสารตัวจริง|ຫ້າມເກັບເງິນຈາກຜູ້ສະໝັກ ແລະ ຫ້າມຍຶດເອກະສານຕົວຈິງ|Never charge applicants or keep their original documents
#คัดเลือก|ຄັດເລືອກ|Select
-คัดใบสมัคร FRM-HR-05 ตามคุณสมบัติที่ขอไว้ ตอบผู้สมัครทุกคนภายใน 7 วัน|ຄັດໃບສະໝັກ FRM-HR-05 ຕາມຄຸນສົມບັດທີ່ຂໍໄວ້ ຕອບຜູ້ສະໝັກທຸກຄົນພາຍໃນ 7 ມື້|Sort applications FRM-HR-05 against the requirements. Answer every applicant within 7 days
-สัมภาษณ์โดย 2 คน ใช้คำถามชุดเดียวกัน ให้คะแนนใน FRM-HR-06 ทันที|ສຳພາດໂດຍ 2 ຄົນ ໃຊ້ຄຳຖາມຊຸດດຽວກັນ ໃຫ້ຄະແນນໃນ FRM-HR-06 ທັນທີ|Two people interview with the same questions and score on FRM-HR-06 right away
-ให้ลองทำงานจริงสั้นๆ เช่น ปูเตียง ชงกาแฟ รับโทรศัพท์|ໃຫ້ລອງເຮັດວຽກຈິງສັ້ນໆ ເຊັ່ນ ປູຕຽງ ຊົງກາເຟ ຮັບໂທລະສັບ|Give a short practical task, such as making a bed, making coffee or taking a call
*ไม่ถามเรื่องตั้งครรภ์ แผนมีลูก ศาสนา หรือการเมือง|ບໍ່ຖາມເລື່ອງຖືພາ ແຜນມີລູກ ສາສະໜາ ຫຼື ການເມືອງ|Do not ask about pregnancy, family plans, religion or politics
-โทรถามที่ทำงานเก่าอย่างน้อย 1 แห่ง เมื่อผู้สมัครอนุญาตแล้ว|ໂທຖາມບ່ອນເຮັດວຽກເກົ່າຢ່າງໜ້ອຍ 1 ແຫ່ງ ເມື່ອຜູ້ສະໝັກອະນຸຍາດແລ້ວ|Call at least one past employer, with the applicant's permission
#ตกลงจ้าง|ຕົກລົງຈ້າງ|Hire
-ผู้จัดการเลือกคน HR ตรวจเอกสารและงบ เจ้าของอนุมัติค่าจ้าง|ຜູ້ຈັດການເລືອກຄົນ HR ກວດເອກະສານ ແລະ ງົບ ເຈົ້າຂອງອະນຸມັດຄ່າຈ້າງ|The manager chooses, HR checks papers and budget, the owner approves the pay
*ส่งหนังสือเสนอจ้าง FRM-HR-07 และเซ็นสัญญา FRM-HR-08 ก่อนวันเริ่มงาน|ສົ່ງໜັງສືສະເໜີຈ້າງ FRM-HR-07 ແລະ ເຊັນສັນຍາ FRM-HR-08 ກ່ອນວັນເລີ່ມວຽກ|Send the offer FRM-HR-07 and sign the contract FRM-HR-08 before the first day
-เก็บใบสมัครของคนที่ไม่ได้รับเลือก 6 เดือน แล้วทำลายตาม POL-HR-08|ເກັບໃບສະໝັກຂອງຄົນທີ່ບໍ່ໄດ້ຮັບເລືອກ 6 ເດືອນ ແລ້ວທຳລາຍຕາມ POL-HR-08|Keep other applications for 6 months, then destroy them under POL-HR-08

@hr11;FRM-HR-04;hr;all;mgr;2;;;hire
ใบขอกำลังคน|ໃບຂໍກຳລັງຄົນ|Staff request
~จ้างเมื่อจำเป็นและมีงบเท่านั้น|ຈ້າງເມື່ອຈຳເປັນ ແລະ ມີງົບເທົ່ານັ້ນ|Hire only when it is needed and there is a budget
?แผนก และวันที่ขอ|ພະແນກ ແລະ ວັນທີຂໍ|Department and date
?ตำแหน่ง และจำนวนคน|ຕຳແໜ່ງ ແລະ ຈຳນວນຄົນ|Position and number of people
?ต้องการให้เริ่มงานวันที่|ຕ້ອງການໃຫ້ເລີ່ມວຽກວັນທີ|Needed from
#เหตุผล|ເຫດຜົນ|Reason
&แทนคนที่ออก (ชื่อ)|ແທນຄົນທີ່ອອກ (ຊື່)|Replaces someone who left (name)
&งานเพิ่ม พร้อมตัวเลข เช่น จำนวนห้องหรือลูกค้า|ວຽກເພີ່ມ ພ້ອມຕົວເລກ ເຊັ່ນ ຈຳນວນຫ້ອງ ຫຼື ລູກຄ້າ|More work, with figures such as rooms or guests
&งานตามฤดูกาล ตั้งแต่วันที่ ถึงวันที่|ວຽກຕາມລະດູການ ແຕ່ວັນທີ ເຖິງວັນທີ|Seasonal, from and to
#คนที่ต้องการ|ຄົນທີ່ຕ້ອງການ|Who we need
?2 หน้าที่หลัก (ดู GDE-HR-02)|ໜ້າທີ່ຫຼັກ (ເບິ່ງ GDE-HR-02)|Main duties (see GDE-HR-02)
?2 ทักษะ ภาษา และประสบการณ์ที่จำเป็นจริง|ທັກສະ ພາສາ ແລະ ປະສົບການທີ່ຈຳເປັນຈິງ|Skills, languages and experience really needed
?กะทำงาน และช่วงค่าจ้าง|ກະເຮັດວຽກ ແລະ ຊ່ວງຄ່າຈ້າງ|Shifts and pay range
#ผลอนุมัติ|ຜົນອະນຸມັດ|Decision
^อนุมัติ|ອະນຸມັດ|Approved
&ไม่อนุมัติ เพราะ|ບໍ່ອະນຸມັດ ເພາະ|Not approved, because
%หัวหน้าแผนก|ຫົວໜ້າພະແນກ|Department head;ผู้จัดการ|ຜູ້ຈັດການ|Manager;เจ้าของ|ເຈົ້າຂອງ|Owner

@hr12;FRM-HR-05;hr;all;mgr;2;;1;hire
ใบสมัครงาน|ໃບສະໝັກວຽກ|Job application
~เราใช้ข้อมูลนี้เพื่อพิจารณาจ้างงานเท่านั้น|ພວກເຮົາໃຊ້ຂໍ້ມູນນີ້ເພື່ອພິຈາລະນາຈ້າງງານເທົ່ານັ້ນ|We use these details only to consider your application
#ผู้สมัคร|ຜູ້ສະໝັກ|Applicant
?ตำแหน่งที่สมัคร และวันที่เริ่มงานได้|ຕຳແໜ່ງທີ່ສະໝັກ ແລະ ວັນທີເລີ່ມວຽກໄດ້|Position and date you can start
?ชื่อและนามสกุล|ຊື່ ແລະ ນາມສະກຸນ|Full name
?วันเกิด และสัญชาติ|ວັນເກີດ ແລະ ສັນຊາດ|Date of birth and nationality
?เบอร์โทร และอีเมล|ເບີໂທ ແລະ ອີເມວ|Phone and email
?ที่อยู่ปัจจุบัน|ທີ່ຢູ່ປັດຈຸບັນ|Current address
#การศึกษาและการอบรม|ການສຶກສາ ແລະ ການອົບຮົມ|Education and training
=3;สถาบัน|ສະຖາບັນ|School;วุฒิหรือหลักสูตร|ວຸດທິ ຫຼື ຫຼັກສູດ|Level or course;ปีที่จบ|ປີທີ່ຈົບ|Year
#ประสบการณ์ เริ่มจากล่าสุด|ປະສົບການ ເລີ່ມຈາກຫຼ້າສຸດ|Experience, latest first
=3;ที่ทำงาน|ບ່ອນເຮັດວຽກ|Employer;ตำแหน่ง|ຕຳແໜ່ງ|Position;ตั้งแต่ ถึง|ແຕ່ ເຖິງ|From, to;เหตุที่ออก|ເຫດຜົນທີ່ອອກ|Reason for leaving
#ภาษาและทักษะ|ພາສາ ແລະ ທັກສະ|Languages and skills
?ภาษาที่พูดได้ และระดับ|ພາສາທີ່ເວົ້າໄດ້ ແລະ ລະດັບ|Languages you speak, and how well
?ทักษะอื่น เช่น คอมพิวเตอร์ ขับรถ ว่ายน้ำ ทำอาหาร|ທັກສະອື່ນ ເຊັ່ນ ຄອມພິວເຕີ ຂັບລົດ ລອຍນ້ຳ ເຮັດອາຫານ|Other skills, such as computer, driving, swimming, cooking
^ทำงานเป็นกะ วันหยุด และกลางคืนได้|ເຮັດວຽກເປັນກະ ວັນພັກ ແລະ ກາງຄືນໄດ້|I can work shifts, holidays and nights
#ผู้ที่เราโทรถามได้|ຜູ້ທີ່ພວກເຮົາໂທຖາມໄດ້|People we may call
=2;ชื่อ|ຊື່|Name;ความสัมพันธ์|ຄວາມສຳພັນ|Relationship;เบอร์โทร|ເບີໂທ|Phone
.ข้อมูลทั้งหมดเป็นความจริง และยินยอมให้โรงแรมติดต่อบุคคลข้างต้น|ຂໍ້ມູນທັງໝົດເປັນຄວາມຈິງ ແລະ ຍິນຍອມໃຫ້ໂຮງແຮມຕິດຕໍ່ບຸກຄົນຂ້າງເທິງ|The details above are true, and the hotel may contact the people listed
%ผู้สมัคร|ຜູ້ສະໝັກ|Applicant

@hr13;FRM-HR-06;hr;all;mgr;2;;;hire
แบบสัมภาษณ์และตรวจบุคคลอ้างอิง|ແບບສຳພາດ ແລະ ກວດບຸກຄົນອ້າງອີງ|Interview and reference check
~ให้คะแนนจากคำตอบและงานที่ทำได้จริง ไม่ใช่ความรู้สึก|ໃຫ້ຄະແນນຈາກຄຳຕອບ ແລະ ວຽກທີ່ເຮັດໄດ້ຈິງ ບໍ່ແມ່ນຄວາມຮູ້ສຶກ|Score the answers and the work shown, not a feeling
?ชื่อผู้สมัคร ตำแหน่ง และวันที่|ຊື່ຜູ້ສະໝັກ ຕຳແໜ່ງ ແລະ ວັນທີ|Applicant, position and date
#คำถามและคะแนน 1 ไม่ได้ ถึง 4 ดีมาก|ຄຳຖາມ ແລະ ຄະແນນ 1 ບໍ່ໄດ້ ເຖິງ 4 ດີຫຼາຍ|Questions, scored 1 (no) to 4 (very good)
=0;คำถาม|ຄຳຖາມ|Question;คะแนน|ຄະແນນ|Score;สิ่งที่ตอบหรือทำ|ສິ່ງທີ່ຕອບ ຫຼື ເຮັດ|What they said or did
+งานที่เคยทำ เหมือนงานนี้ตรงไหน|ວຽກທີ່ເຄີຍເຮັດ ຄືວຽກນີ້ບ່ອນໃດ|How is your past work like this job;;
+เล่าเรื่องที่แขกหรือลูกค้าไม่พอใจ แล้วคุณทำอย่างไร|ເລົ່າເລື່ອງທີ່ແຂກ ຫຼື ລູກຄ້າບໍ່ພໍໃຈ ແລ້ວເຈົ້າເຮັດແນວໃດ|Tell us about an unhappy guest and what you did;;
+เพื่อนร่วมงานทำผิดขั้นตอน คุณจะทำอย่างไร|ເພື່ອນຮ່ວມງານເຮັດຜິດຂັ້ນຕອນ ເຈົ້າຈະເຮັດແນວໃດ|A colleague skips a step. What do you do;;
+พบเงินหรือของมีค่าในห้องพัก คุณจะทำอย่างไร|ພົບເງິນ ຫຼື ຂອງມີຄ່າໃນຫ້ອງພັກ ເຈົ້າຈະເຮັດແນວໃດ|You find money or valuables in a room. What do you do;;
+ทำกะดึกหรือวันหยุดได้แค่ไหน|ເຮັດກະເດິກ ຫຼື ວັນພັກໄດ້ຊ່ຳໃດ|How often can you work nights or holidays;;
+ภาษาที่งานนี้ต้องใช้|ພາສາທີ່ວຽກນີ້ຕ້ອງໃຊ້|Languages this job needs;;
+งานที่ให้ลองทำ|ວຽກທີ່ໃຫ້ລອງເຮັດ|Practical task;;
#โทรถามที่ทำงานเก่า|ໂທຖາມບ່ອນເຮັດວຽກເກົ່າ|Call to a past employer
?ชื่อคนที่คุยด้วย ตำแหน่ง และเบอร์|ຊື່ຄົນທີ່ລົມນຳ ຕຳແໜ່ງ ແລະ ເບີ|Who you spoke to, position and number
?ทำงานตั้งแต่วันที่ ถึงวันที่ และหน้าที่|ເຮັດວຽກແຕ່ວັນທີ ເຖິງວັນທີ ແລະ ໜ້າທີ່|Dates and duties confirmed
?2 ความตรงเวลา ความซื่อสัตย์ และจะรับกลับไหม|ຄວາມຕົງເວລາ ຄວາມຊື່ສັດ ແລະ ຈະຮັບກັບບໍ່|Punctuality, honesty, and would they hire them again
#ผล|ຜົນ|Result
^รับ|ຮັບ|Hire
^สำรอง|ສຳຮອງ|Reserve list
&ไม่รับ เพราะ|ບໍ່ຮັບ ເພາະ|Do not hire, because
%ผู้สัมภาษณ์ 1|ຜູ້ສຳພາດ 1|Interviewer 1;ผู้สัมภาษณ์ 2|ຜູ້ສຳພາດ 2|Interviewer 2

@hr14;FRM-HR-07;hr;all;hr;2;;1;hire
หนังสือเสนอจ้างงาน|ໜັງສືສະເໜີຈ້າງງານ|Job offer letter
?วันที่|ວັນທີ|Date
?เรียน คุณ|ຮຽນ ທ່ານ|Dear
.โรงแรมยินดีเสนองานให้ท่านตามรายละเอียดต่อไปนี้|ໂຮງແຮມຍິນດີສະເໜີວຽກໃຫ້ທ່ານຕາມລາຍລະອຽດຕໍ່ໄປນີ້|We are pleased to offer you the following position
?ตำแหน่ง และแผนก|ຕຳແໜ່ງ ແລະ ພະແນກ|Position and department
?ผู้บังคับบัญชา และสถานที่ทำงาน|ຫົວໜ້າໂດຍກົງ ແລະ ສະຖານທີ່ເຮັດວຽກ|Reports to, and place of work
?วันเริ่มงาน|ວັນເລີ່ມວຽກ|Start date
?ระยะทดลองงาน (วัน)|ໄລຍະທົດລອງວຽກ (ມື້)|Probation (days)
?ค่าจ้างต่อเดือน (กีบ) ระหว่างทดลองงาน และหลังผ่าน|ຄ່າຈ້າງຕໍ່ເດືອນ (ກີບ) ລະຫວ່າງທົດລອງວຽກ ແລະ ຫຼັງຜ່ານ|Monthly pay (kip) during and after probation
?เงินเพิ่มและสวัสดิการ เช่น อาหาร ที่พัก|ເງິນເພີ່ມ ແລະ ສະຫວັດດີການ ເຊັ່ນ ອາຫານ ທີ່ພັກ|Allowances and benefits, such as meals or housing
?วันและชั่วโมงทำงาน|ວັນ ແລະ ຊົ່ວໂມງເຮັດວຽກ|Working days and hours
#เอกสารที่ต้องนำมาวันแรก|ເອກະສານທີ່ຕ້ອງເອົາມາວັນທຳອິດ|Please bring on the first day
^บัตรประจำตัวหรือหนังสือเดินทาง|ບັດປະຈຳຕົວ ຫຼື ໜັງສືຜ່ານແດນ|ID card or passport
^รูปถ่าย และสำเนาวุฒิหรือใบอบรม|ຮູບຖ່າຍ ແລະ ສຳເນົາວຸດທິ ຫຼື ໃບອົບຮົມ|Photo, and copies of certificates
^เลขบัญชีธนาคาร และเลขประกันสังคมถ้ามี|ເລກບັນຊີທະນາຄານ ແລະ ເລກປະກັນສັງຄົມຖ້າມີ|Bank account, and social security number if you have one
^ใบตรวจสุขภาพ|ໃບກວດສຸຂະພາບ|Health certificate
?กรุณาตอบรับภายในวันที่|ກະລຸນາຕອບຮັບພາຍໃນວັນທີ|Please reply by
.ข้อเสนอนี้มีผลเมื่อเซ็นสัญญาจ้างแล้ว|ຂໍ້ສະເໜີນີ້ມີຜົນເມື່ອເຊັນສັນຍາຈ້າງແລ້ວ|This offer takes effect once the employment contract is signed
%ผู้แทนโรงแรม|ຜູ້ຕາງໜ້າໂຮງແຮມ|For the hotel;ผู้รับข้อเสนอ|ຜູ້ຮັບຂໍ້ສະເໜີ|Accepted by

@hr15;FRM-HR-08;hr;all;hr;2;;1;start
สัญญาจ้างงาน|ສັນຍາຈ້າງງານ|Employment contract
!แบบตั้งต้น ให้ผู้รู้กฎหมายแรงงานลาวตรวจก่อนใช้ครั้งแรก|ແບບເລີ່ມຕົ້ນ ໃຫ້ຜູ້ຮູ້ກົດໝາຍແຮງງານລາວກວດກ່ອນໃຊ້ຄັ້ງທຳອິດ|This is a starting version. Have someone who knows Lao labour law check it before first use
.ทำ 2 ฉบับ เก็บฝ่ายละ 1 ฉบับ ถ้าข้อความต่างกันให้ถือฉบับภาษาลาว|ເຮັດ 2 ສະບັບ ເກັບຝ່າຍລະ 1 ສະບັບ ຖ້າຂໍ້ຄວາມຕ່າງກັນໃຫ້ຖືສະບັບພາສາລາວ|Made in 2 copies, one for each side. If the texts differ, the Lao text applies
#คู่สัญญา|ຄູ່ສັນຍາ|The parties
?นายจ้าง: ชื่อกิจการ ที่อยู่ และผู้แทน|ຜູ້ຈ້າງ: ຊື່ກິດຈະການ ທີ່ຢູ່ ແລະ ຜູ້ຕາງໜ້າ|Employer: business name, address and representative
?ลูกจ้าง: ชื่อ วันเกิด และสัญชาติ|ຜູ້ເຮັດວຽກ: ຊື່ ວັນເກີດ ແລະ ສັນຊາດ|Employee: name, date of birth and nationality
?เลขบัตรประจำตัวหรือหนังสือเดินทาง และที่อยู่|ເລກບັດປະຈຳຕົວ ຫຼື ໜັງສືຜ່ານແດນ ແລະ ທີ່ຢູ່|ID or passport number and address
#งาน|ວຽກ|The job
?ตำแหน่ง แผนก และสถานที่ทำงาน|ຕຳແໜ່ງ ພະແນກ ແລະ ສະຖານທີ່ເຮັດວຽກ|Position, department and place of work
.หน้าที่ตามรายละเอียดตำแหน่งงานที่แนบ|ໜ້າທີ່ຕາມລາຍລະອຽດຕຳແໜ່ງງານທີ່ຄັດຕິດ|Duties are in the attached job description
&ไม่กำหนดระยะเวลา เริ่มวันที่|ບໍ່ກຳນົດໄລຍະເວລາ ເລີ່ມວັນທີ|No end date, starting on
&มีกำหนด เริ่มวันที่ ถึงวันที่|ມີກຳນົດ ເລີ່ມວັນທີ ເຖິງວັນທີ|Fixed term, from and to
#ทดลองงาน|ທົດລອງວຽກ|Probation
?ทดลองงานกี่วัน (ไม่เกิน 30 วันสำหรับงานใช้แรงกาย 60 วันสำหรับงานที่ใช้ทักษะ)|ທົດລອງວຽກຈັກມື້ (ບໍ່ເກີນ 30 ມື້ສຳລັບວຽກໃຊ້ແຮງກາຍ 60 ມື້ສຳລັບວຽກທີ່ໃຊ້ທັກສະ)|Days of probation (at most 30 for physical work, 60 for skilled work)
.ระหว่างทดลองงานได้ค่าจ้างไม่ต่ำกว่า 90% โรงแรมแจ้งผลอย่างน้อย 7 วันก่อนครบกำหนด|ລະຫວ່າງທົດລອງວຽກໄດ້ຄ່າຈ້າງບໍ່ຕ່ຳກວ່າ 90% ໂຮງແຮມແຈ້ງຜົນຢ່າງໜ້ອຍ 7 ມື້ກ່ອນຄົບກຳນົດ|Pay during probation is at least 90%. The hotel gives the result at least 7 days before it ends
#ค่าจ้าง|ຄ່າຈ້າງ|Pay
?ค่าจ้าง (กีบ) ต่อเดือน ต่อวัน หรือต่อชั่วโมง|ຄ່າຈ້າງ (ກີບ) ຕໍ່ເດືອນ ຕໍ່ມື້ ຫຼື ຕໍ່ຊົ່ວໂມງ|Pay (kip) per month, day or hour
?เงินเพิ่ม วันจ่าย และวิธีจ่าย|ເງິນເພີ່ມ ວັນຈ່າຍ ແລະ ວິທີຈ່າຍ|Allowances, pay day and method
.หักภาษีเงินได้และประกันสังคมตามกฎหมาย การหักอื่นตาม POL-HR-04|ຫັກອາກອນລາຍໄດ້ ແລະ ປະກັນສັງຄົມຕາມກົດໝາຍ ການຫັກອື່ນຕາມ POL-HR-04|Income tax and social security are deducted by law. Other deductions follow POL-HR-04
#เวลาทำงานและวันหยุด|ເວລາເຮັດວຽກ ແລະ ວັນພັກ|Working time and rest
.ไม่เกิน 8 ชั่วโมงต่อวัน 48 ชั่วโมงต่อสัปดาห์ หยุดอย่างน้อยสัปดาห์ละ 1 วัน ตามตารางกะที่ประกาศ|ບໍ່ເກີນ 8 ຊົ່ວໂມງຕໍ່ມື້ 48 ຊົ່ວໂມງຕໍ່ອາທິດ ພັກຢ່າງໜ້ອຍອາທິດລະ 1 ມື້ ຕາມຕາຕະລາງກະທີ່ປະກາດ|At most 8 hours a day and 48 hours a week, with at least 1 rest day a week, as in the published schedule
.โอทีตาม POL-HR-03 วันลาตาม POL-HR-02|ໂອທີຕາມ POL-HR-03 ວັນລາຕາມ POL-HR-02|Overtime follows POL-HR-03 and leave follows POL-HR-02
#หน้าที่ของสองฝ่าย|ໜ້າທີ່ຂອງສອງຝ່າຍ|Duties of both sides
.โรงแรมจ่ายค่าจ้างตรงเวลา ขึ้นทะเบียนประกันสังคม และดูแลความปลอดภัย|ໂຮງແຮມຈ່າຍຄ່າຈ້າງຕົງເວລາ ຂຶ້ນທະບຽນປະກັນສັງຄົມ ແລະ ດູແລຄວາມປອດໄພ|The hotel pays on time, registers the employee for social security and keeps the workplace safe
.ลูกจ้างทำตามข้อบังคับ POL-HR-05 และรักษาความลับของแขกและโรงแรม|ຜູ້ເຮັດວຽກເຮັດຕາມຂໍ້ບັງຄັບ POL-HR-05 ແລະ ຮັກສາຄວາມລັບຂອງແຂກ ແລະ ໂຮງແຮມ|The employee follows the rules in POL-HR-05 and keeps guest and hotel information confidential
#การสิ้นสุดสัญญา|ການສິ້ນສຸດສັນຍາ|Ending the contract
.บอกล่วงหน้าเป็นหนังสือ 30 วันสำหรับงานใช้แรงกาย 45 วันสำหรับงานที่ใช้ทักษะ และเป็นไปตามกฎหมายแรงงาน|ບອກລ່ວງໜ້າເປັນໜັງສື 30 ມື້ສຳລັບວຽກໃຊ້ແຮງກາຍ 45 ມື້ສຳລັບວຽກທີ່ໃຊ້ທັກສະ ແລະ ເປັນໄປຕາມກົດໝາຍແຮງງານ|Give written notice of 30 days for physical work or 45 days for skilled work, and follow the labour law
?2 ข้อตกลงอื่น|ຂໍ້ຕົກລົງອື່ນ|Other terms
%นายจ้าง|ຜູ້ຈ້າງ|Employer;ลูกจ้าง|ຜູ້ເຮັດວຽກ|Employee;พยาน|ພະຍານ|Witness

@hr16;FRM-HR-09;hr;all;hr;2;;;start
ข้อมูลพนักงานและผู้ติดต่อฉุกเฉิน|ຂໍ້ມູນພະນັກງານ ແລະ ຜູ້ຕິດຕໍ່ສຸກເສີນ|Staff details and emergency contact
~กรอกวันแรก แล้ว HR ใส่ในแฟ้มพนักงานในแอป|ຕື່ມວັນທຳອິດ ແລ້ວ HR ໃສ່ໃນແຟ້ມພະນັກງານໃນແອັບ|Fill in on the first day. HR copies it to the staff file in the app
#ส่วนตัว|ສ່ວນໂຕ|Personal
?ชื่อภาษาลาว และภาษาอังกฤษ|ຊື່ພາສາລາວ ແລະ ພາສາອັງກິດ|Name in Lao and in English
?ชื่อเล่นที่ใช้บนป้ายชื่อ|ຊື່ຫຼິ້ນທີ່ໃຊ້ໃນປ້າຍຊື່|Name for the name badge
?วันเกิด และสัญชาติ|ວັນເກີດ ແລະ ສັນຊາດ|Date of birth and nationality
?เลขบัตรประจำตัวหรือหนังสือเดินทาง และวันหมดอายุ|ເລກບັດປະຈຳຕົວ ຫຼື ໜັງສືຜ່ານແດນ ແລະ ວັນໝົດອາຍຸ|ID or passport number and expiry
?ที่อยู่ปัจจุบัน เบอร์โทร และอีเมล|ທີ່ຢູ່ປັດຈຸບັນ ເບີໂທ ແລະ ອີເມວ|Current address, phone and email
#การจ่ายเงิน|ການຈ່າຍເງິນ|Payment
?ธนาคาร ชื่อบัญชี และเลขบัญชี|ທະນາຄານ ຊື່ບັນຊີ ແລະ ເລກບັນຊີ|Bank, account name and number
?เลขประกันสังคม และเลขผู้เสียภาษีถ้ามี|ເລກປະກັນສັງຄົມ ແລະ ເລກຜູ້ເສຍອາກອນຖ້າມີ|Social security and tax numbers, if any
?จำนวนบุตรหรือผู้ที่ต้องดูแล|ຈຳນວນລູກ ຫຼື ຜູ້ທີ່ຕ້ອງເບິ່ງແຍງ|Children or people you support
#ผู้ติดต่อฉุกเฉิน|ຜູ້ຕິດຕໍ່ສຸກເສີນ|Emergency contact
=2;ชื่อ|ຊື່|Name;ความสัมพันธ์|ຄວາມສຳພັນ|Relationship;เบอร์โทร|ເບີໂທ|Phone
#สุขภาพ เฉพาะที่ต้องรู้เพื่อความปลอดภัย|ສຸຂະພາບ ສະເພາະທີ່ຕ້ອງຮູ້ເພື່ອຄວາມປອດໄພ|Health, only what is needed for safety
?ยาที่แพ้ กรุ๊ปเลือด และเรื่องที่อยากให้ช่วยดูแล (ไม่บังคับ)|ຢາທີ່ແພ້ ກຸ່ມເລືອດ ແລະ ເລື່ອງທີ່ຢາກໃຫ້ຊ່ວຍເບິ່ງແຍງ (ບໍ່ບັງຄັບ)|Drug allergies, blood group and any support needed (optional)
.ข้อมูลเปลี่ยนให้แจ้ง HR ภายใน 7 วัน|ຂໍ້ມູນປ່ຽນໃຫ້ແຈ້ງ HR ພາຍໃນ 7 ມື້|Tell HR within 7 days if anything changes
%พนักงาน|ພະນັກງານ|Staff member;HR

@hr17;FRM-HR-10;hr;all;hr;2;;;start
ใบตรวจแฟ้มพนักงาน|ໃບກວດແຟ້ມພະນັກງານ|Staff file checklist
~แฟ้มครบทุกคน พร้อมเมื่อแผนกแรงงานหรือประกันสังคมมาตรวจ|ແຟ້ມຄົບທຸກຄົນ ພ້ອມເມື່ອພະແນກແຮງງານ ຫຼື ປະກັນສັງຄົມມາກວດ|Every file is complete and ready for a labour or social security inspection
?ชื่อ ตำแหน่ง และวันเริ่มงาน|ຊື່ ຕຳແໜ່ງ ແລະ ວັນເລີ່ມວຽກ|Name, position and start date
#ก่อนเริ่มงาน|ກ່ອນເລີ່ມວຽກ|Before starting
^ใบสมัคร FRM-HR-05 และผลสัมภาษณ์ FRM-HR-06|ໃບສະໝັກ FRM-HR-05 ແລະ ຜົນສຳພາດ FRM-HR-06|Application FRM-HR-05 and interview FRM-HR-06
^สำเนาบัตรประจำตัวหรือหนังสือเดินทาง ตรวจกับตัวจริงแล้วคืน|ສຳເນົາບັດປະຈຳຕົວ ຫຼື ໜັງສືຜ່ານແດນ ກວດກັບຕົວຈິງແລ້ວສົ່ງຄືນ|Copy of ID or passport, checked against the original, which is given back
^สำเนาวุฒิ ใบอบรม และใบอนุญาตที่งานต้องใช้|ສຳເນົາວຸດທິ ໃບອົບຮົມ ແລະ ໃບອະນຸຍາດທີ່ວຽກຕ້ອງໃຊ້|Certificates and licences the job needs
^ใบตรวจสุขภาพ โดยเฉพาะคนทำอาหาร|ໃບກວດສຸຂະພາບ ໂດຍສະເພາະຄົນເຮັດອາຫານ|Health certificate, above all for food handlers
^หนังสือเสนอจ้าง FRM-HR-07 และสัญญา FRM-HR-08 ที่เซ็นแล้ว|ໜັງສືສະເໜີຈ້າງ FRM-HR-07 ແລະ ສັນຍາ FRM-HR-08 ທີ່ເຊັນແລ້ວ|Signed offer FRM-HR-07 and contract FRM-HR-08
#สัปดาห์แรก|ອາທິດທຳອິດ|First week
^ข้อมูลพนักงาน FRM-HR-09 ลงแฟ้มในแอปแล้ว|ຂໍ້ມູນພະນັກງານ FRM-HR-09 ລົງແຟ້ມໃນແອັບແລ້ວ|Staff details FRM-HR-09 entered in the app
^ข้อตกลงความลับ FRM-HR-12 และใบรับของ FRM-HR-11|ຂໍ້ຕົກລົງຄວາມລັບ FRM-HR-12 ແລະ ໃບຮັບເຄື່ອງ FRM-HR-11|Confidentiality FRM-HR-12 and equipment receipt FRM-HR-11
&ขึ้นทะเบียนประกันสังคมแล้ว เลขที่|ຂຶ້ນທະບຽນປະກັນສັງຄົມແລ້ວ ເລກທີ|Registered for social security, number
^รายละเอียดตำแหน่งงาน GDE-HR-02 และรับทราบข้อบังคับ POL-HR-05|ລາຍລະອຽດຕຳແໜ່ງງານ GDE-HR-02 ແລະ ຮັບຊາບຂໍ້ບັງຄັບ POL-HR-05|Job description GDE-HR-02 and rules POL-HR-05 acknowledged
^ใบตรวจรับพนักงานใหม่ FRM-HR-01|ໃບກວດຮັບພະນັກງານໃໝ່ FRM-HR-01|New staff checklist FRM-HR-01
#ระหว่างทำงาน|ລະຫວ່າງເຮັດວຽກ|During employment
^ผลทดลองงาน FRM-HR-02 และหนังสือแจ้งผล FRM-HR-18|ຜົນທົດລອງວຽກ FRM-HR-02 ແລະ ໜັງສືແຈ້ງຜົນ FRM-HR-18|Probation review FRM-HR-02 and result letter FRM-HR-18
^ประเมินผลงาน อบรม ใบเตือน และการปรับค่าจ้าง|ປະເມີນຜົນງານ ອົບຮົມ ໃບຕັກເຕືອນ ແລະ ການປັບຄ່າຈ້າງ|Reviews, training, warnings and pay changes
&คนต่างชาติ: ใบอนุญาตทำงาน บัตรพำนัก และวันหมดอายุ|ຄົນຕ່າງປະເທດ: ໃບອະນຸຍາດເຮັດວຽກ ບັດພຳນັກ ແລະ ວັນໝົດອາຍຸ|Foreign staff: work permit, stay permit and expiry dates
*เก็บแฟ้มในตู้ล็อก เปิดได้เฉพาะ HR และเจ้าของ|ເກັບແຟ້ມໃນຕູ້ລັອກ ເປີດໄດ້ສະເພາະ HR ແລະ ເຈົ້າຂອງ|Keep files in a locked cabinet that only HR and the owner open
%HR

@hr18;FRM-HR-11;hr;all;mgr;2;;;start
ใบรับเครื่องแบบและอุปกรณ์|ໃບຮັບເຄື່ອງແບບ ແລະ ອຸປະກອນ|Uniform and equipment receipt
~รู้ว่าใครถืออะไร และคืนครบในวันสุดท้าย|ຮູ້ວ່າໃຜຖືຫຍັງ ແລະ ສົ່ງຄືນຄົບໃນວັນສຸດທ້າຍ|Know who holds what, and get it all back on the last day
?ชื่อ ตำแหน่ง และแผนก|ຊື່ ຕຳແໜ່ງ ແລະ ພະແນກ|Name, position and department
=3;รายการ|ລາຍການ|Item;จำนวน ขนาด หรือเลขที่|ຈຳນວນ ຂະໜາດ ຫຼື ເລກທີ|Quantity, size or number;วันที่รับ|ວັນທີຮັບ|Received;วันที่คืน|ວັນທີສົ່ງຄືນ|Returned;สภาพ|ສະພາບ|Condition
+เครื่องแบบ|ເຄື່ອງແບບ|Uniform;;;;
+ป้ายชื่อหรือบัตรพนักงาน|ປ້າຍຊື່ ຫຼື ບັດພະນັກງານ|Name badge or staff card;;;;
+กุญแจหรือคีย์การ์ด|ກະແຈ ຫຼື ຄີກາດ|Keys or key card;;;;
+กุญแจตู้ล็อกเกอร์|ກະແຈຕູ້ລັອກເກີ|Locker key;;;;
+โทรศัพท์หรือวิทยุสื่อสาร|ໂທລະສັບ ຫຼື ວິທະຍຸສື່ສານ|Phone or radio;;;;
+อุปกรณ์ป้องกัน เช่น รองเท้า ถุงมือ|ອຸປະກອນປ້ອງກັນ ເຊັ່ນ ເກີບ ຖົງມື|Protective gear, such as shoes or gloves;;;;
.โรงแรมออกค่าอุปกรณ์ป้องกันให้ ของสึกตามการใช้งานไม่ต้องชดใช้|ໂຮງແຮມອອກຄ່າອຸປະກອນປ້ອງກັນໃຫ້ ຂອງສວກຕາມການໃຊ້ງານບໍ່ຕ້ອງຊົດໃຊ້|The hotel pays for protective gear. Normal wear is not charged
*ของหายให้แจ้งทันที โดยเฉพาะกุญแจ|ຂອງເສຍໃຫ້ແຈ້ງທັນທີ ໂດຍສະເພາະກະແຈ|Report anything lost at once, above all keys
%ผู้รับ|ຜູ້ຮັບ|Received by;ผู้จ่าย|ຜູ້ຈ່າຍ|Issued by;ผู้รับคืน|ຜູ້ຮັບຄືນ|Returned to

@hr19;FRM-HR-12;hr;all;hr;2;;;start
ข้อตกลงรักษาความลับและการใช้ข้อมูล|ຂໍ້ຕົກລົງຮັກສາຄວາມລັບ ແລະ ການໃຊ້ຂໍ້ມູນ|Confidentiality and personal data agreement
?ชื่อ และตำแหน่ง|ຊື່ ແລະ ຕຳແໜ່ງ|Name and position
#ฉันตกลงว่า|ຂ້ອຍຕົກລົງວ່າ|I agree that
-ไม่บอกใครว่าใครเข้าพัก ห้องไหน หรือทำอะไร ตาม POL-GEN-01|ບໍ່ບອກໃຜວ່າໃຜເຂົ້າພັກ ຫ້ອງໃດ ຫຼື ເຮັດຫຍັງ ຕາມ POL-GEN-01|I tell nobody who stays here, in which room or what they do, as in POL-GEN-01
-ไม่ถ่ายรูปหรือโพสต์เรื่องแขก เพื่อนร่วมงาน หรือเอกสารของโรงแรม|ບໍ່ຖ່າຍຮູບ ຫຼື ໂພສເລື່ອງແຂກ ເພື່ອນຮ່ວມງານ ຫຼື ເອກະສານຂອງໂຮງແຮມ|I do not photograph or post about guests, colleagues or hotel documents
-ไม่เปิดเผยราคา ต้นทุน สูตร รายชื่อลูกค้า หรือเงินเดือนที่รู้จากหน้าที่|ບໍ່ເປີດເຜີຍລາຄາ ຕົ້ນທຶນ ສູດ ລາຍຊື່ລູກຄ້າ ຫຼື ເງິນເດືອນທີ່ຮູ້ຈາກໜ້າທີ່|I do not share prices, costs, recipes, customer lists or pay that I learn through my work
-ไม่ให้ใครใช้รหัสเข้าแอปหรือบัตรของฉัน|ບໍ່ໃຫ້ໃຜໃຊ້ລະຫັດເຂົ້າແອັບ ຫຼື ບັດຂອງຂ້ອຍ|I let nobody use my app code or card
-คืนเอกสารและลบข้อมูลของโรงแรมจากเครื่องส่วนตัวเมื่อออก และยังรักษาความลับต่อไป|ສົ່ງຄືນເອກະສານ ແລະ ລຶບຂໍ້ມູນຂອງໂຮງແຮມຈາກເຄື່ອງສ່ວນໂຕເມື່ອອອກ ແລະ ຍັງຮັກສາຄວາມລັບຕໍ່ໄປ|When I leave I return documents, delete hotel data from my own devices and still keep it confidential
.ข้อตกลงนี้ไม่ห้ามการแจ้งเจ้าหน้าที่เรื่องผิดกฎหมายหรือไม่ปลอดภัย|ຂໍ້ຕົກລົງນີ້ບໍ່ຫ້າມການແຈ້ງເຈົ້າໜ້າທີ່ເລື່ອງຜິດກົດໝາຍ ຫຼື ບໍ່ປອດໄພ|Nothing here stops anyone from telling the authorities about something illegal or unsafe
#ข้อมูลของฉันที่โรงแรมใช้|ຂໍ້ມູນຂອງຂ້ອຍທີ່ໂຮງແຮມໃຊ້|My data that the hotel uses
.โรงแรมเก็บข้อมูลในแฟ้ม เวลาเข้าออก และใบรับรองแพทย์ เพื่อจ่ายค่าจ้าง ทำตามกฎหมาย และดูแลความปลอดภัยเท่านั้น|ໂຮງແຮມເກັບຂໍ້ມູນໃນແຟ້ມ ເວລາເຂົ້າອອກ ແລະ ໃບຢັ້ງຢືນແພດ ເພື່ອຈ່າຍຄ່າຈ້າງ ເຮັດຕາມກົດໝາຍ ແລະ ດູແລຄວາມປອດໄພເທົ່ານັ້ນ|The hotel keeps my file, clock times and medical certificates only to pay me, follow the law and keep people safe
.เปิดดูได้เฉพาะ HR และเจ้าของ ฉันขอดูและขอแก้ข้อมูลของตัวเองได้|ເປີດເບິ່ງໄດ້ສະເພາະ HR ແລະ ເຈົ້າຂອງ ຂ້ອຍຂໍເບິ່ງ ແລະ ຂໍແກ້ຂໍ້ມູນຂອງຕົນເອງໄດ້|Only HR and the owner can open it. I may see my own data and ask for corrections
^ยินยอมให้ใช้รูปของฉันในงานโฆษณาของโรงแรม (ไม่บังคับ ยกเลิกได้)|ຍິນຍອມໃຫ້ໃຊ້ຮູບຂອງຂ້ອຍໃນງານໂຄສະນາຂອງໂຮງແຮມ (ບໍ່ບັງຄັບ ຍົກເລີກໄດ້)|The hotel may use my photo in its advertising (optional, can be withdrawn)
%พนักงาน|ພະນັກງານ|Staff member;HR

@hr20;FRM-HR-13;hr;all;hr;2;;1;start
ข้อตกลงจ้างรายวันหรือฝึกงาน|ຂໍ້ຕົກລົງຈ້າງລາຍວັນ ຫຼື ຝຶກງານ|Casual work or internship agreement
~ใช้กับงานสั้นๆ งานเลี้ยง หรือนักศึกษาฝึกงาน งานต่อเนื่องให้ใช้สัญญา FRM-HR-08|ໃຊ້ກັບວຽກສັ້ນໆ ງານລ້ຽງ ຫຼື ນັກສຶກສາຝຶກງານ ວຽກຕໍ່ເນື່ອງໃຫ້ໃຊ້ສັນຍາ FRM-HR-08|For short work, events or student interns. For regular work use contract FRM-HR-08
^จ้างรายวัน|ຈ້າງລາຍວັນ|Casual work
&ฝึกงาน สถาบัน และอาจารย์ผู้ดูแล|ຝຶກງານ ສະຖາບັນ ແລະ ອາຈານຜູ້ດູແລ|Internship, school and supervising teacher
?ชื่อ วันเกิด และเบอร์โทร|ຊື່ ວັນເກີດ ແລະ ເບີໂທ|Name, date of birth and phone
?เลขบัตรประจำตัว และผู้ติดต่อฉุกเฉิน|ເລກບັດປະຈຳຕົວ ແລະ ຜູ້ຕິດຕໍ່ສຸກເສີນ|ID number and emergency contact
?แผนก งานที่ทำ และหัวหน้าที่ดูแล|ພະແນກ ວຽກທີ່ເຮັດ ແລະ ຫົວໜ້າທີ່ດູແລ|Department, tasks and supervisor
?ตั้งแต่วันที่ ถึงวันที่ และเวลาทำงาน|ແຕ່ວັນທີ ເຖິງວັນທີ ແລະ ເວລາເຮັດວຽກ|From, to and working hours
?ค่าจ้างต่อวันหรือเบี้ยเลี้ยง (กีบ) และวันจ่าย|ຄ່າຈ້າງຕໍ່ມື້ ຫຼື ເບ້ຍລ້ຽງ (ກີບ) ແລະ ວັນຈ່າຍ|Daily pay or allowance (kip) and pay day
#ข้อตกลง|ຂໍ້ຕົກລົງ|Terms
-ได้รับการสอนงานและความปลอดภัยก่อนเริ่ม และได้อุปกรณ์ป้องกัน|ໄດ້ຮັບການສອນວຽກ ແລະ ຄວາມປອດໄພກ່ອນເລີ່ມ ແລະ ໄດ້ອຸປະກອນປ້ອງກັນ|Training, a safety briefing and protective gear come before the work starts
-ลงเวลาทุกครั้ง และพักอย่างน้อยสัปดาห์ละ 1 วัน|ລົງເວລາທຸກຄັ້ງ ແລະ ພັກຢ່າງໜ້ອຍອາທິດລະ 1 ມື້|Clock in and out every time, with at least 1 rest day a week
*คนฝึกงานไม่ทำงานแทนพนักงานประจำ และไม่ทำงานเสี่ยงโดยไม่มีคนดูแล|ຄົນຝຶກງານບໍ່ເຮັດວຽກແທນພະນັກງານປະຈຳ ແລະ ບໍ່ເຮັດວຽກສ່ຽງໂດຍບໍ່ມີຄົນດູແລ|Interns do not replace regular staff and do no risky work without supervision
-รักษาความลับของแขกและโรงแรม|ຮັກສາຄວາມລັບຂອງແຂກ ແລະ ໂຮງແຮມ|Keep guest and hotel information confidential
%ผู้ทำงานหรือฝึกงาน|ຜູ້ເຮັດວຽກ ຫຼື ຝຶກງານ|Worker or intern;ผู้แทนโรงแรม|ຜູ້ຕາງໜ້າໂຮງແຮມ|For the hotel;สถาบัน (ฝึกงาน)|ສະຖາບັນ (ຝຶກງານ)|School (interns)

@hr02;GDE-HR-01;hr;all;sup;0;;;start
คู่มือพนักงานใหม่|ຄູ່ມືພະນັກງານໃໝ່|New staff handbook
~สิ่งที่ทุกคนต้องรู้ตั้งแต่วันแรก|ສິ່ງທີ່ທຸກຄົນຕ້ອງຮູ້ຕັ້ງແຕ່ມື້ທຳອິດ|What everyone needs to know from day one
#เวลาทำงาน|ເວລາເຮັດວຽກ|Working time
-มาถึงก่อนเริ่มกะ 10 นาที แต่งตัวเรียบร้อย และรับช่วงงานจากกะก่อน|ມາຮອດກ່ອນເລີ່ມກະ 10 ນາທີ ແຕ່ງໂຕຮຽບຮ້ອຍ ແລະ ຮັບຊ່ວງວຽກຈາກກະກ່ອນ|Arrive 10 minutes before the shift, dressed for work, and take the handover
*ลงเวลาเข้าและออกด้วยตัวเองทุกครั้ง ห้ามลงแทนกัน ลืมลงเวลาให้แจ้ง HR ในวันเดียวกัน|ລົງເວລາເຂົ້າ ແລະ ອອກດ້ວຍຕົນເອງທຸກຄັ້ງ ຫ້າມລົງແທນກັນ ລືມລົງເວລາໃຫ້ແຈ້ງ HR ໃນມື້ດຽວກັນ|Clock in and out yourself every time, never for someone else. If you forget, tell HR the same day
-ดูตารางกะในหน้าของตัวเอง เปลี่ยนกะต้องให้ผู้จัดการแก้ตารางก่อน|ເບິ່ງຕາຕະລາງກະໃນໜ້າຂອງຕົນເອງ ປ່ຽນກະຕ້ອງໃຫ້ຜູ້ຈັດການແກ້ຕາຕະລາງກ່ອນ|See your shifts on your own page. To swap, the manager must change the roster first
-ทำงานไม่เกิน 48 ชั่วโมงต่อสัปดาห์ หยุดอย่างน้อยสัปดาห์ละ 1 วัน|ເຮັດວຽກບໍ່ເກີນ 48 ຊົ່ວໂມງຕໍ່ອາທິດ ພັກຢ່າງໜ້ອຍອາທິດລະ 1 ມື້|No more than 48 hours a week, with at least 1 day off
#ลาและโอที|ລາ ແລະ ໂອທີ|Leave and overtime
-ขอในแอปหรือแจ้งผู้จัดการ ผู้จัดการอนุมัติขั้นที่ 1 แล้ว HR อนุมัติขั้นที่ 2|ຂໍໃນແອັບ ຫຼື ແຈ້ງຜູ້ຈັດການ ຜູ້ຈັດການອະນຸມັດຂັ້ນທີ 1 ແລ້ວ HR ອະນຸມັດຂັ້ນທີ 2|Ask in the app or tell the manager. The manager approves step 1, then HR approves step 2
*หยุดหรือทำโอทีได้เมื่ออนุมัติครบ 100% เท่านั้น|ພັກ ຫຼື ເຮັດໂອທີໄດ້ເມື່ອອະນຸມັດຄົບ 100% ເທົ່ານັ້ນ|Take leave or work overtime only once it is 100% approved
-ป่วย: โทรแจ้งหัวหน้าก่อนเริ่มกะอย่างน้อย 2 ชั่วโมง และส่งใบรับรองแพทย์ให้ HR|ປ່ວຍ: ໂທແຈ້ງຫົວໜ້າກ່ອນເລີ່ມກະຢ່າງໜ້ອຍ 2 ຊົ່ວໂມງ ແລະ ສົ່ງໃບຢັ້ງຢືນແພດໃຫ້ HR|Sick: call your supervisor at least 2 hours before the shift and send HR a medical certificate
-สิทธิ์วันลาที่เหลือและสลิปเงินเดือน ดูได้ในหน้าของตัวเอง|ສິດວັນລາທີ່ເຫຼືອ ແລະ ໃບເງິນເດືອນ ເບິ່ງໄດ້ໃນໜ້າຂອງຕົນເອງ|Your remaining leave and payslips are on your own page
#การบริการ|ການບໍລິການ|Service
-ทักทายทุกคนที่เดินผ่านในระยะ 3 เมตร ยิ้ม และสบตา|ທັກທາຍທຸກຄົນທີ່ຍ່າງຜ່ານໃນໄລຍະ 3 ແມັດ ຍິ້ມ ແລະ ສົບຕາ|Greet everyone who comes within 3 metres with a smile and eye contact
-ไม่พูดว่า "ไม่รู้" ให้พูดว่า "ขอไปถามให้" แล้วกลับมาตอบ|ບໍ່ເວົ້າວ່າ "ບໍ່ຮູ້" ໃຫ້ເວົ້າວ່າ "ຂໍໄປຖາມໃຫ້" ແລ້ວກັບມາຕອບ|Do not say "I don't know". Say "Let me find out", then come back with the answer
-พบของชำรุดหรือขยะ จัดการหรือแจ้งทันที ไม่เดินผ่าน|ພົບຂອງເປ່ເພ ຫຼື ຂີ້ເຫຍື້ອ ຈັດການ ຫຼື ແຈ້ງທັນທີ ບໍ່ຍ່າງຜ່ານ|See damage or litter: deal with it or report it. Never walk past
#ข้อห้าม|ຂໍ້ຫ້າມ|Not allowed
*ขโมย ทำร้าย คุกคาม ดื่มแอลกอฮอล์หรือใช้ยาเสพติดในเวลางาน|ລັກ ທຳຮ້າຍ ຄຸກຄາມ ດື່ມແອນກໍຮໍ ຫຼື ໃຊ້ຢາເສບຕິດໃນເວລາວຽກ|Stealing, violence, harassment, and alcohol or drugs at work
*เปิดเผยข้อมูลแขก เข้าห้องแขกโดยไม่มีงาน หรือใช้ของของแขก|ເປີດເຜີຍຂໍ້ມູນແຂກ ເຂົ້າຫ້ອງແຂກໂດຍບໍ່ມີວຽກ ຫຼື ໃຊ້ເຄື່ອງຂອງແຂກ|Revealing guest details, entering a guest room without a task, or using a guest's things
-ใช้โทรศัพท์ส่วนตัวต่อหน้าแขก หรือสูบบุหรี่นอกจุดที่กำหนด|ໃຊ້ໂທລະສັບສ່ວນໂຕຕໍ່ໜ້າແຂກ ຫຼື ສູບຢານອກຈຸດທີ່ກຳນົດ|Using a personal phone in front of guests, or smoking outside the smoking area
#มีปัญหา|ມີບັນຫາ|If there is a problem
-พูดกับหัวหน้าก่อน ถ้าเรื่องเกี่ยวกับหัวหน้าให้ไปที่ผู้จัดการหรือ HR เรื่องของคุณจะเป็นความลับ|ລົມກັບຫົວໜ້າກ່ອນ ຖ້າເລື່ອງກ່ຽວກັບຫົວໜ້າໃຫ້ໄປຫາຜູ້ຈັດການ ຫຼື HR ເລື່ອງຂອງເຈົ້າຈະເປັນຄວາມລັບ|Talk to your supervisor first. If it is about them, go to the manager or HR. It will be kept confidential
.อ่านต่อในวันแรก: PLN-GEN-01 แผนอพยพ, SOP-GEN-03 ความปลอดภัยในการทำงาน และ POL-GEN-01 ข้อมูลแขก|ອ່ານຕໍ່ໃນມື້ທຳອິດ: PLN-GEN-01 ແຜນອົບພະຍົບ, SOP-GEN-03 ຄວາມປອດໄພໃນການເຮັດວຽກ ແລະ POL-GEN-01 ຂໍ້ມູນແຂກ|Also read on day one: PLN-GEN-01 evacuation, SOP-GEN-03 safety at work and POL-GEN-01 guest data
.ระเบียบฉบับเต็ม: POL-HR-01 เวลาและกะ, POL-HR-02 การลา, POL-HR-03 โอที, POL-HR-04 ค่าจ้าง, POL-HR-05 ข้อบังคับและวินัย, POL-HR-06 ป้องกันการล่วงละเมิด และ POL-HR-07 เจ็บป่วยและตั้งครรภ์|ລະບຽບສະບັບເຕັມ: POL-HR-01 ເວລາ ແລະ ກະ, POL-HR-02 ການລາພັກ, POL-HR-03 ໂອທີ, POL-HR-04 ຄ່າຈ້າງ, POL-HR-05 ຂໍ້ບັງຄັບ ແລະ ວິໄນ, POL-HR-06 ປ້ອງກັນການລ່ວງລະເມີດ ແລະ POL-HR-07 ເຈັບປ່ວຍ ແລະ ຖືພາ|Full rules: POL-HR-01 hours and shifts, POL-HR-02 leave, POL-HR-03 overtime, POL-HR-04 pay, POL-HR-05 conduct, POL-HR-06 preventing harassment and POL-HR-07 illness and pregnancy

@hr04;FRM-HR-01;hr;all;sup;0;;;start
ใบตรวจรับพนักงานใหม่|ໃບກວດຮັບພະນັກງານໃໝ່|New staff onboarding checklist
~พนักงานใหม่ได้เรียนรู้ครบ และหัวหน้าไม่ลืมเรื่องสำคัญ|ພະນັກງານໃໝ່ໄດ້ຮຽນຮູ້ຄົບ ແລະ ຫົວໜ້າບໍ່ລືມເລື່ອງສຳຄັນ|New staff learn everything they need and nothing important is forgotten
?ชื่อ ตำแหน่ง แผนก และวันเริ่มงาน|ຊື່ ຕຳແໜ່ງ ພະແນກ ແລະ ວັນເລີ່ມວຽກ|Name, position, department and start date
#ก่อนวันแรก|ກ່ອນມື້ທຳອິດ|Before day one
^เซ็นสัญญาจ้าง และเก็บสำเนาบัตรประจำตัว|ເຊັນສັນຍາຈ້າງ ແລະ ເກັບສຳເນົາບັດປະຈຳໂຕ|Contract signed and copy of ID kept
^เครื่องแบบ ป้ายชื่อ ล็อกเกอร์ และรหัสพนักงานพร้อม|ເຄື່ອງແບບ ປ້າຍຊື່ ລັອກເກີ ແລະ ລະຫັດພະນັກງານພ້ອມ|Uniform, badge, locker and staff code ready
#วันแรก|ມື້ທຳອິດ|Day one
^พาเดินทั่วโรงแรม แนะนำหัวหน้าและเพื่อนร่วมงาน|ພາຍ່າງທົ່ວໂຮງແຮມ ແນະນຳຫົວໜ້າ ແລະ ເພື່ອນຮ່ວມງານ|Shown round and introduced to the team
^รู้ทางหนีไฟ จุดรวมพล ถังดับเพลิง และกล่องปฐมพยาบาล|ຮູ້ທາງໜີໄຟ ຈຸດລວມພົນ ຖັງດັບເພີງ ແລະ ກ່ອງປະຖົມພະຍາບານ|Knows fire exits, assembly point, extinguishers and first-aid kits
^อ่านคู่มือพนักงานใหม่ และลงเวลาเป็น|ອ່ານຄູ່ມືພະນັກງານໃໝ່ ແລະ ລົງເວລາເປັນ|Has read the handbook and can clock in
^รู้กฎเรื่องข้อมูลแขกและกุญแจ|ຮູ້ກົດເລື່ອງຂໍ້ມູນແຂກ ແລະ ກະແຈ|Knows the rules on guest data and keys
#สัปดาห์แรก|ອາທິດທຳອິດ|First week
^ขึ้นทะเบียนประกันสังคมแล้ว ก่อนจ่ายเงินเดือนแรก|ຂຶ້ນທະບຽນປະກັນສັງຄົມແລ້ວ ກ່ອນຈ່າຍເງິນເດືອນທຳອິດ|Registered for social security, before the first pay day
^อ่านเอกสารขั้นตอนของแผนกครบ|ອ່ານເອກະສານຂັ້ນຕອນຂອງພະແນກຄົບ|Has read the department's procedures
^ทำงานคู่กับพี่เลี้ยง|ເຮັດວຽກຄູ່ກັບພີ່ລ້ຽງ|Worked alongside a buddy
^ใช้สารเคมีและเครื่องมือของแผนกอย่างปลอดภัย|ໃຊ້ສານເຄມີ ແລະ ເຄື່ອງມືຂອງພະແນກຢ່າງປອດໄພ|Uses the department's chemicals and tools safely
#ครบ 30 วัน|ຄົບ 30 ມື້|After 30 days
^ทำงานเองได้ตามมาตรฐาน หัวหน้าประเมิน SOP แล้ว|ເຮັດວຽກເອງໄດ້ຕາມມາດຕະຖານ ຫົວໜ້າປະເມີນ SOP ແລ້ວ|Works alone to standard, SOP evaluation done
^คุยกับผู้จัดการเรื่องงานและปัญหา|ລົມກັບຜູ້ຈັດການເລື່ອງວຽກ ແລະ ບັນຫາ|Talked with the manager about the job and any problems
%พนักงาน|ພະນັກງານ|Staff member;หัวหน้าแผนก|ຫົວໜ້າພະແນກ|Department head;HR

@hr03;GDE-HR-02;hr;all;mgr;0;;;start
รายละเอียดตำแหน่งงาน|ລາຍລະອຽດຕຳແໜ່ງງານ|Job descriptions
~ทุกคนรู้ว่ารับผิดชอบอะไร และขึ้นกับใคร|ທຸກຄົນຮູ້ວ່າຮັບຜິດຊອບຫຍັງ ແລະ ຂຶ້ນກັບໃຜ|Everyone knows what they are responsible for and who they report to
.ใช้เป็นฉบับตั้งต้น ปรับให้ตรงกับสัญญาจ้างของแต่ละคน|ໃຊ້ເປັນສະບັບເລີ່ມຕົ້ນ ປັບໃຫ້ກົງກັບສັນຍາຈ້າງຂອງແຕ່ລະຄົນ|A starting version. Adjust it to match each person's contract
=0;ตำแหน่ง|ຕຳແໜ່ງ|Position;หน้าที่หลัก|ໜ້າທີ່ຫຼັກ|Main duties;ขึ้นกับ|ຂຶ້ນກັບ|Reports to;ทักษะที่ต้องมี|ທັກສະທີ່ຕ້ອງມີ|Skills needed
+ผู้จัดการ|ຜູ້ຈັດການ|Manager;บริการ รายได้ ต้นทุน คน และความปลอดภัย อนุมัติลาและโอทีขั้นที่ 1|ບໍລິການ ລາຍຮັບ ຕົ້ນທຶນ ຄົນ ແລະ ຄວາມປອດໄພ ອະນຸມັດລາ ແລະ ໂອທີຂັ້ນທີ 1|Service, revenue, costs, people and safety. Approves leave and overtime at step 1;เจ้าของ ผู้จัดการพื้นที่|ເຈົ້າຂອງ ຜູ້ຈັດການເຂດ|Owner, area manager;บริหารโรงแรม อังกฤษดี|ບໍລິຫານໂຮງແຮມ ອັງກິດດີ|Hotel management, good English
+ฝ่ายบุคคล|ຝ່າຍບຸກຄະລາກອນ|HR;แฟ้มพนักงาน เวลา ลา โอทีขั้นที่ 2 และเงินเดือน|ແຟ້ມພະນັກງານ ເວລາ ລາ ໂອທີຂັ້ນທີ 2 ແລະ ເງິນເດືອນ|Staff files, time, leave and overtime at step 2, payroll;เจ้าของ|ເຈົ້າຂອງ|Owner;กฎหมายแรงงาน รักษาความลับ|ກົດໝາຍແຮງງານ ຮັກສາຄວາມລັບ|Labour law, confidentiality
+หัวหน้าแผนก|ຫົວໜ້າພະແນກ|Department head;ตรวจงาน สอนงาน ทำแบบตรวจ ดูแลสต๊อกของแผนก|ກວດວຽກ ສອນວຽກ ເຮັດແບບກວດ ເບິ່ງແຍງສະຕັອກຂອງພະແນກ|Checks work, trains, completes checklists, looks after department stock;ผู้จัดการ|ຜູ້ຈັດການ|Manager;ชำนาญงาน สอนคนอื่นได้|ຊຳນານວຽກ ສອນຄົນອື່ນໄດ້|Skilled and able to teach
+พนักงานต้อนรับ|ພະນັກງານຕ້ອນຮັບ|Receptionist;เช็กอิน เช็กเอาต์ รับจอง รับเงิน และดูแลคำขอแขก|ເຊັກອິນ ເຊັກເອົາ ຮັບຈອງ ຮັບເງິນ ແລະ ເບິ່ງແຍງຄຳຂໍແຂກ|Check-in, check-out, bookings, payments and guest requests;หัวหน้าฟรอนต์|ຫົວໜ້າຕ້ອນຮັບ|Front office head;อังกฤษ คอมพิวเตอร์|ອັງກິດ ຄອມພິວເຕີ|English, computer
+แม่บ้าน|ແມ່ບ້ານ|Room attendant;ทำห้อง เติมของใช้ แจ้งของชำรุดและของลืม|ເຮັດຫ້ອງ ຕື່ມເຄື່ອງໃຊ້ ແຈ້ງຂອງເປ່ເພ ແລະ ຂອງລືມ|Cleans rooms, refills supplies, reports damage and found items;หัวหน้าแม่บ้าน|ຫົວໜ້າແມ່ບ້ານ|Housekeeping head;ละเอียด ใช้สารเคมีเป็น|ລະອຽດ ໃຊ້ສານເຄມີເປັນ|Attention to detail, safe use of chemicals
+พ่อครัวแม่ครัว|ພໍ່ຄົວແມ່ຄົວ|Cook;เตรียมและปรุงตามสูตร วัดอุณหภูมิ ทำความสะอาดครัว|ກຽມ ແລະ ປຸງຕາມສູດ ວັດອຸນຫະພູມ ທຳຄວາມສະອາດຄົວ|Prepares and cooks to recipe, records temperatures, cleans;หัวหน้าครัว|ຫົວໜ້າຄົວ|Head of kitchen;ความปลอดภัยอาหาร|ຄວາມປອດໄພອາຫານ|Food safety
+พนักงานบริการและบาร์|ພະນັກງານບໍລິການ ແລະ ບາ|Waiter and bartender;รับออร์เดอร์ เสิร์ฟ ชงเครื่องดื่มตามสูตร ปิดบิล|ຮັບອໍເດີ ເສີບ ຊົງເຄື່ອງດື່ມຕາມສູດ ປິດບິນ|Takes orders, serves, makes drinks to recipe, closes bills;หัวหน้าห้องอาหารหรือบาร์|ຫົວໜ້າຮ້ານອາຫານ ຫຼື ບາ|Restaurant or bar head;รู้เมนู สารก่อภูมิแพ้|ຮູ້ເມນູ ສານກໍ່ພູມແພ້|Menu and allergen knowledge
+ช่าง|ຊ່າງ|Engineer;ซ่อมตามแจ้ง บำรุงตามแผน ตรวจความปลอดภัยอาคาร|ສ້ອມຕາມແຈ້ງ ບຳລຸງຕາມແຜນ ກວດຄວາມປອດໄພອາຄານ|Repairs, planned maintenance, building safety checks;ผู้จัดการ|ຜູ້ຈັດການ|Manager;ไฟฟ้า ประปา แอร์|ໄຟຟ້າ ປະປາ ແອ|Electrical, plumbing, air conditioning
+เจ้าหน้าที่คลัง|ເຈົ້າໜ້າທີ່ສາງ|Storekeeper;รับ เก็บ จ่าย และนับของ|ຮັບ ເກັບ ຈ່າຍ ແລະ ນັບຂອງ|Receives, stores, issues and counts goods;ผู้จัดการ|ຜູ້ຈັດການ|Manager;ละเอียด ซื่อสัตย์|ລະອຽດ ຊື່ສັດ|Careful and honest
+รปภ. และพื้นที่ส่วนกลาง|ຍາມ ແລະ ພື້ນທີ່ສ່ວນກາງ|Security and public areas;เดินตรวจ ดูกล้อง ดูแลลานจอดและห้องน้ำ|ຍ່າງກວດ ເບິ່ງກ້ອງ ເບິ່ງແຍງບ່ອນຈອດ ແລະ ຫ້ອງນ້ຳ|Patrols, CCTV, parking and public restrooms;ผู้จัดการ|ຜູ້ຈັດການ|Manager;ปฐมพยาบาล ดับเพลิง|ປະຖົມພະຍາບານ ດັບເພີງ|First aid, fire safety
+สระ สวน สปา และเรือ (รีสอร์ท)|ສະ ສວນ ສະປາ ແລະ ເຮືອ (ຣີສອດ)|Pool, garden, spa and boats (resort);ดูแลพื้นที่ของตนให้ปลอดภัยและสะอาด บริการตามขั้นตอน|ເບິ່ງແຍງພື້ນທີ່ຂອງຕົນໃຫ້ປອດໄພ ແລະ ສະອາດ ບໍລິການຕາມຂັ້ນຕອນ|Keeps their area safe and clean, serves by procedure;หัวหน้าแผนก|ຫົວໜ້າພະແນກ|Department head;CPR ว่ายน้ำ หรือใบรับรองนวด|CPR ລອຍນ້ຳ ຫຼື ໃບຢັ້ງຢືນນວດ|CPR, swimming or massage certificate
%พนักงาน|ພະນັກງານ|Staff member;ผู้จัดการ|ຜູ້ຈັດການ|Manager

@hr01;FRM-HR-02;hr;all;mgr;1;;;start
แบบประเมินทดลองงาน|ແບບປະເມີນທົດລອງວຽກ|Probation review form
~ตัดสินจากงานที่เห็นจริง และบอกพนักงานทันเวลาให้ปรับปรุง|ຕັດສິນຈາກວຽກທີ່ເຫັນຈິງ ແລະ ບອກພະນັກງານທັນເວລາໃຫ້ປັບປຸງ|Judge real work, and tell the person early enough to improve
#วิธีใช้|ວິທີໃຊ້|How to use it
-ประเมิน 3 ครั้ง: ครบ 2 สัปดาห์ ครบ 30 วัน และอย่างน้อย 7 วันก่อนหมดทดลองงาน|ປະເມີນ 3 ຄັ້ງ: ຄົບ 2 ອາທິດ ຄົບ 30 ມື້ ແລະ ຢ່າງໜ້ອຍ 7 ມື້ກ່ອນໝົດທົດລອງວຽກ|Review 3 times: after 2 weeks, after 30 days, and at least 7 days before probation ends
*ระยะทดลองงานต้องไม่เกินที่กฎหมายแรงงานและสัญญากำหนด ให้ HR ยืนยันก่อนใช้|ໄລຍະທົດລອງວຽກຕ້ອງບໍ່ເກີນທີ່ກົດໝາຍແຮງງານ ແລະ ສັນຍາກຳນົດ ໃຫ້ HR ຢືນຢັນກ່ອນໃຊ້|Probation must not be longer than the labour law and contract allow. HR confirms this first
-ให้คะแนน 1 ต้องปรับปรุง 2 ใกล้ได้ 3 ได้มาตรฐาน 4 ดีมาก พร้อมตัวอย่างจริง|ໃຫ້ຄະແນນ 1 ຕ້ອງປັບປຸງ 2 ໃກ້ໄດ້ 3 ໄດ້ມາດຕະຖານ 4 ດີຫຼາຍ ພ້ອມຕົວຢ່າງຈິງ|Score 1 needs work, 2 nearly there, 3 meets standard, 4 very good, with a real example
-คุยกันตัวต่อตัว ให้พนักงานพูดก่อน แล้วเซ็นทั้งสองฝ่าย|ລົມກັນສອງຕໍ່ສອງ ໃຫ້ພະນັກງານເວົ້າກ່ອນ ແລ້ວເຊັນທັງສອງຝ່າຍ|Talk one to one, let the person speak first, and both sign
#ข้อมูล|ຂໍ້ມູນ|Details
?ชื่อ ตำแหน่ง แผนก|ຊື່ ຕຳແໜ່ງ ພະແນກ|Name, position, department
?วันเริ่มงาน และวันหมดทดลองงาน|ວັນເລີ່ມວຽກ ແລະ ວັນໝົດທົດລອງວຽກ|Start date and end of probation
=0;หัวข้อ|ຫົວຂໍ້|Topic;2 สัปดาห์|2 ອາທິດ|2 weeks;30 วัน|30 ມື້|30 days;ก่อนครบ|ກ່ອນຄົບ|Before the end;ตัวอย่างจริง|ຕົວຢ່າງຈິງ|Real example
+ตรงเวลาและลงเวลาครบ|ຕົງເວລາ ແລະ ລົງເວລາຄົບ|On time, clocks in and out;;;;
+ทำตามขั้นตอนของแผนก|ເຮັດຕາມຂັ້ນຕອນຂອງພະແນກ|Follows department procedures;;;;
+บริการแขก|ບໍລິການແຂກ|Guest service;;;;
+ความสะอาดและการแต่งกาย|ຄວາມສະອາດ ແລະ ການແຕ່ງກາຍ|Cleanliness and grooming;;;;
+ความปลอดภัย|ຄວາມປອດໄພ|Safety;;;;
+ทำงานกับทีม|ເຮັດວຽກກັບທີມ|Teamwork;;;;
+ซื่อสัตย์และรักษาความลับ|ຊື່ສັດ ແລະ ຮັກສາຄວາມລັບ|Honest and keeps confidences;;;;
#ผลครั้งสุดท้าย|ຜົນຄັ້ງສຸດທ້າຍ|Final result
^ผ่านทดลองงาน|ຜ່ານທົດລອງວຽກ|Passed
^ไม่ผ่าน พร้อมเหตุผล แจ้ง HR ก่อนคุยกับพนักงาน|ບໍ່ຜ່ານ ພ້ອມເຫດຜົນ ແຈ້ງ HR ກ່ອນລົມກັບພະນັກງານ|Not passed, with reasons. Tell HR before talking to the person
?3 สิ่งที่ตกลงกันว่าจะปรับปรุง|ສິ່ງທີ່ຕົກລົງກັນວ່າຈະປັບປຸງ|Agreed improvements
%พนักงาน|ພະນັກງານ|Staff member;ผู้จัดการ|ຜູ້ຈັດການ|Manager;HR

@hr21;SOP-HR-03;hr;all;hr;2;;;start
การจ้างพนักงานต่างชาติ|ການຈ້າງພະນັກງານຕ່າງປະເທດ|Employing foreign staff
~ทุกคนมีเอกสารถูกต้องก่อนเริ่มงาน และไม่ขาดอายุ|ທຸກຄົນມີເອກະສານຖືກຕ້ອງກ່ອນເລີ່ມວຽກ ແລະ ບໍ່ຂາດອາຍຸ|Everyone has valid papers before starting, and none expire
#ก่อนจ้าง|ກ່ອນຈ້າງ|Before hiring
-ตรวจว่าหาคนลาวที่ทำงานนี้ได้หรือไม่ และเก็บหลักฐานการประกาศรับ|ກວດວ່າຫາຄົນລາວທີ່ເຮັດວຽກນີ້ໄດ້ຫຼືບໍ່ ແລະ ເກັບຫຼັກຖານການປະກາດຮັບ|Check whether a Lao person can do the job, and keep proof of the advert
-ขอโควตาแรงงานต่างชาติประจำปีจากแผนกแรงงาน แหล่งทางการระบุเพดาน 15% ของคนงานทั้งหมดสำหรับงานใช้แรงกาย และ 25% สำหรับงานที่ใช้ทักษะ|ຂໍໂຄຕ້າແຮງງານຕ່າງປະເທດປະຈຳປີຈາກພະແນກແຮງງານ ແຫຼ່ງທາງການລະບຸເພດານ 15% ຂອງແຮງງານທັງໝົດສຳລັບວຽກໃຊ້ແຮງກາຍ ແລະ 25% ສຳລັບວຽກທີ່ໃຊ້ທັກສະ|Apply to the labour office for the yearly quota of foreign workers. An official source gives a limit of 15% of all workers for physical work and 25% for skilled work
#เอกสาร|ເອກະສານ|Papers
*ห้ามเริ่มงานก่อนได้วีซ่าที่ทำงานได้ ใบอนุญาตทำงาน และบัตรพำนัก วีซ่าท่องเที่ยวทำงานไม่ได้|ຫ້າມເລີ່ມວຽກກ່ອນໄດ້ວີຊາທີ່ເຮັດວຽກໄດ້ ໃບອະນຸຍາດເຮັດວຽກ ແລະ ບັດພຳນັກ ວີຊາທ່ອງທ່ຽວເຮັດວຽກບໍ່ໄດ້|No work before the work visa, work permit and stay permit are issued. A tourist visa does not allow work
-ใบอนุญาตผูกกับนายจ้างและตำแหน่ง ย้ายงานหรือเปลี่ยนหน้าที่ต้องยื่นใหม่|ໃບອະນຸຍາດຜູກກັບຜູ້ຈ້າງ ແລະ ຕຳແໜ່ງ ຍ້າຍວຽກ ຫຼື ປ່ຽນໜ້າທີ່ຕ້ອງຍື່ນໃໝ່|The permit is tied to one employer and job. A move or new duties need a new application
*ห้ามยึดหนังสือเดินทาง เก็บได้เฉพาะสำเนา|ຫ້າມຍຶດໜັງສືຜ່ານແດນ ເກັບໄດ້ສະເພາະສຳເນົາ|Never keep a passport, only a copy
#ระหว่างทำงาน|ລະຫວ່າງເຮັດວຽກ|During employment
-ลงวันหมดอายุทุกใบในตาราง เริ่มต่ออายุ 60 วันก่อนหมด|ລົງວັນໝົດອາຍຸທຸກໃບໃນຕາຕະລາງ ເລີ່ມຕໍ່ອາຍຸ 60 ມື້ກ່ອນໝົດ|List every expiry date and start renewal 60 days before
-ค่าจ้าง เวลา วันลา และความปลอดภัย เหมือนพนักงานลาว|ຄ່າຈ້າງ ເວລາ ວັນລາ ແລະ ຄວາມປອດໄພ ຄືພະນັກງານລາວ|Pay rules, hours, leave and safety are the same as for Lao staff
-เมื่อออก แจ้งแผนกแรงงานและคืนใบอนุญาต|ເມື່ອອອກ ແຈ້ງພະແນກແຮງງານ ແລະ ສົ່ງຄືນໃບອະນຸຍາດ|When someone leaves, tell the labour office and return the permits
=6;ชื่อ|ຊື່|Name;สัญชาติ|ສັນຊາດ|Nationality;หนังสือเดินทางหมดอายุ|ໜັງສືຜ່ານແດນໝົດອາຍຸ|Passport expires;ใบอนุญาตทำงานหมดอายุ|ໃບອະນຸຍາດເຮັດວຽກໝົດອາຍຸ|Work permit expires;บัตรพำนักหมดอายุ|ບັດພຳນັກໝົດອາຍຸ|Stay permit expires;เริ่มต่ออายุ|ເລີ່ມຕໍ່ອາຍຸ|Start renewal

@hr22;POL-HR-01;hr;all;sup;2;;;time
เวลาทำงาน กะ และการลงเวลา|ເວລາເຮັດວຽກ ກະ ແລະ ການລົງເວລາ|Working hours, shifts and clocking in
~ทุกคนรู้กะล่วงหน้า และได้ค่าจ้างตรงกับเวลาที่ทำ|ທຸກຄົນຮູ້ກະລ່ວງໜ້າ ແລະ ໄດ້ຄ່າຈ້າງຕົງກັບເວລາທີ່ເຮັດ|Everyone knows their shifts in advance and is paid for the time worked
#ชั่วโมงทำงาน|ຊົ່ວໂມງເຮັດວຽກ|Hours
-ไม่เกิน 8 ชั่วโมงต่อวัน และ 48 ชั่วโมงต่อสัปดาห์ ไม่รวมโอที|ບໍ່ເກີນ 8 ຊົ່ວໂມງຕໍ່ມື້ ແລະ 48 ຊົ່ວໂມງຕໍ່ອາທິດ ບໍ່ລວມໂອທີ|At most 8 hours a day and 48 hours a week, without overtime
*หยุดอย่างน้อยสัปดาห์ละ 1 วัน และพักระหว่างกะอย่างน้อย 8 ชั่วโมง|ພັກຢ່າງໜ້ອຍອາທິດລະ 1 ມື້ ແລະ ພັກລະຫວ່າງກະຢ່າງໜ້ອຍ 8 ຊົ່ວໂມງ|At least 1 rest day a week and at least 8 hours between shifts
-พักกินข้าวตามที่หัวหน้าจัด ไม่ทิ้งจุดงานโดยไม่มีคนแทน|ພັກກິນເຂົ້າຕາມທີ່ຫົວໜ້າຈັດ ບໍ່ປະຈຸດວຽກໂດຍບໍ່ມີຄົນແທນ|Take the meal break your supervisor sets. Never leave a post uncovered
#ตารางกะ|ຕາຕະລາງກະ|Schedule
-ผู้จัดการวางตารางในแอป HR อนุมัติและประกาศก่อนเริ่มสัปดาห์|ຜູ້ຈັດການວາງຕາຕະລາງໃນແອັບ HR ອະນຸມັດ ແລະ ປະກາດກ່ອນເລີ່ມອາທິດ|The manager plans in the app. HR approves and publishes before the week starts
-ดูกะของตัวเองในหน้าของฉัน ขอเปลี่ยนด้วย FRM-HR-16 และรอให้ตารางในแอปเปลี่ยนก่อน|ເບິ່ງກະຂອງຕົນເອງໃນໜ້າຂອງຂ້ອຍ ຂໍປ່ຽນດ້ວຍ FRM-HR-16 ແລະ ລໍໃຫ້ຕາຕະລາງໃນແອັບປ່ຽນກ່ອນ|See your shifts on your own page. Ask for a change with FRM-HR-16 and wait until the app shows it
#ลงเวลา|ລົງເວລາ|Clocking in and out
*ลงเวลาเข้าและออกด้วยตัวเองทุกครั้ง ลงแทนกันเป็นความผิดร้ายแรง|ລົງເວລາເຂົ້າ ແລະ ອອກດ້ວຍຕົນເອງທຸກຄັ້ງ ລົງແທນກັນເປັນຄວາມຜິດຮ້າຍແຮງ|Clock in and out yourself every time. Doing it for someone else is serious misconduct
-มาถึงก่อนเริ่มกะ 10 นาที แต่งตัวพร้อม และรับงานต่อจากกะก่อน|ມາຮອດກ່ອນເລີ່ມກະ 10 ນາທີ ແຕ່ງໂຕພ້ອມ ແລະ ຮັບວຽກຕໍ່ຈາກກະກ່ອນ|Arrive 10 minutes early, dressed, and take the handover
-ลืมลงเวลาหรือเครื่องเสีย แจ้ง HR ในวันเดียวกันด้วย FRM-HR-16|ລືມລົງເວລາ ຫຼື ເຄື່ອງເປ່ ແຈ້ງ HR ໃນມື້ດຽວກັນດ້ວຍ FRM-HR-16|If you forget or the clock fails, tell HR the same day with FRM-HR-16
#มาสายและขาดงาน|ມາຊ້າ ແລະ ຂາດວຽກ|Late and absent
-รู้ว่าจะสาย โทรบอกหัวหน้าทันที|ຮູ້ວ່າຈະຊ້າ ໂທບອກຫົວໜ້າທັນທີ|If you will be late, call your supervisor at once
*ไม่มาโดยไม่บอก นับเป็นขาดงาน ไม่ได้ค่าจ้างวันนั้น และเข้าขั้นตอนวินัย|ບໍ່ມາໂດຍບໍ່ບອກ ນັບເປັນຂາດວຽກ ບໍ່ໄດ້ຄ່າຈ້າງມື້ນັ້ນ ແລະ ເຂົ້າຂັ້ນຕອນວິໄນ|Not coming without telling us is absence: no pay for that day, and the conduct process applies

@hr23;POL-HR-02;hr;all;sup;2;;;time
ระเบียบการลา|ລະບຽບການລາພັກ|Leave policy
~รู้สิทธิ์ วิธีขอ และทุกคนได้รับการดูแลเหมือนกัน|ຮູ້ສິດ ວິທີຂໍ ແລະ ທຸກຄົນໄດ້ຮັບການດູແລຄືກັນ|Know what you are entitled to, how to ask, and that everyone is treated the same
#ประเภทการลา|ປະເພດການລາ|Types of leave
=0;ประเภท|ປະເພດ|Type;ต่อปี|ຕໍ່ປີ|A year;ค่าจ้าง|ຄ່າຈ້າງ|Pay;เงื่อนไข|ເງື່ອນໄຂ|Conditions
+ลาพักประจำปี|ພັກປະຈຳປີ|Annual leave;15 วัน|15 ມື້|15 days;100%;ทำงานครบ 1 ปี|ເຮັດວຽກຄົບ 1 ປີ|After 1 year of service
+ลาป่วย|ລາປ່ວຍ|Sick leave;30 วัน|30 ມື້|30 days;100%;มีใบรับรองแพทย์|ມີໃບຢັ້ງຢືນແພດ|With a medical certificate
+ลากิจ เช่น แต่งงาน งานศพในครอบครัว|ລາກິດ ເຊັ່ນ ແຕ່ງງານ ງານສົບໃນຄອບຄົວ|Personal leave, such as a wedding or family funeral;3 วัน|3 ມື້|3 days;100%;บอกเหตุผล|ບອກເຫດຜົນ|Give the reason
+ลาคลอด|ລາເກີດລູກ|Maternity leave;105 วัน|105 ມື້|105 days;100%;ใบแพทย์ แฝด 120 วัน|ໃບແພດ ລູກຝາແຝດ 120 ມື້|Medical certificate, 120 days for twins
+ลาไม่รับค่าจ้าง|ລາບໍ່ຮັບຄ່າແຮງ|Unpaid leave;ตามตกลง|ຕາມຕົກລົງ|As agreed;0%;ผู้จัดการและ HR อนุมัติ|ຜູ້ຈັດການ ແລະ HR ອະນຸມັດ|Manager and HR approve
.จำนวนวันนี้ตรงกับที่ตั้งในแอป ถ้า HR แก้ในแอป ให้ยึดตามแอป|ຈຳນວນມື້ນີ້ຕົງກັບທີ່ຕັ້ງໃນແອັບ ຖ້າ HR ແກ້ໃນແອັບ ໃຫ້ຍຶດຕາມແອັບ|These days match the app settings. If HR changes the app, the app applies
#ขอลา|ຂໍລາ|Asking for leave
-ขอในแอป หน้าของฉัน ถ้าใช้แอปไม่ได้ใช้ FRM-HR-14|ຂໍໃນແອັບ ໜ້າຂອງຂ້ອຍ ຖ້າໃຊ້ແອັບບໍ່ໄດ້ໃຊ້ FRM-HR-14|Ask in the app on your own page, or with FRM-HR-14 if the app does not work
-ลาพักประจำปีและลากิจ ขอล่วงหน้าอย่างน้อย 7 วัน ยกเว้นเหตุฉุกเฉิน|ພັກປະຈຳປີ ແລະ ລາກິດ ຂໍລ່ວງໜ້າຢ່າງໜ້ອຍ 7 ມື້ ຍົກເວັ້ນເຫດສຸກເສີນ|Ask at least 7 days ahead for annual and personal leave, except in an emergency
*ป่วย โทรบอกหัวหน้าก่อนเริ่มกะอย่างน้อย 2 ชั่วโมง|ປ່ວຍ ໂທບອກຫົວໜ້າກ່ອນເລີ່ມກະຢ່າງໜ້ອຍ 2 ຊົ່ວໂມງ|If you are sick, call your supervisor at least 2 hours before the shift
*หยุดได้เมื่อแอปแสดงว่าอนุมัติครบ 100%: ผู้จัดการขั้นที่ 1 แล้ว HR ขั้นที่ 2|ພັກໄດ້ເມື່ອແອັບສະແດງວ່າອະນຸມັດຄົບ 100%: ຜູ້ຈັດການຂັ້ນທີ 1 ແລ້ວ HR ຂັ້ນທີ 2|Take the day off only when the app shows 100%: step 1 the manager, step 2 HR
#ข้อควรรู้|ຂໍ້ຄວນຮູ້|Good to know
-ช่วงแขกเต็ม ผู้จัดการอาจขอเลื่อนวันลาพัก พร้อมเสนอวันใหม่|ຊ່ວງແຂກເຕັມ ຜູ້ຈັດການອາດຂໍເລື່ອນວັນລາພັກ ພ້ອມສະເໜີວັນໃໝ່|In busy weeks the manager may ask to move annual leave, and offers another date
-ไม่มีใครถูกลงโทษเพราะป่วยจริงหรือตั้งครรภ์|ບໍ່ມີໃຜຖືກລົງໂທດເພາະປ່ວຍຈິງ ຫຼື ຖືພາ|Nobody is punished for being truly sick or pregnant
-วันลาที่เหลือดูได้ในหน้าของฉัน|ວັນລາທີ່ເຫຼືອເບິ່ງໄດ້ໃນໜ້າຂອງຂ້ອຍ|Your remaining days are on your own page

@hr24;POL-HR-03;hr;all;sup;2;;;time
ระเบียบโอที|ລະບຽບໂອທີ|Overtime policy
~จ่ายโอทีถูกต้องทุกชั่วโมงที่อนุมัติ และไม่ให้ใครทำงานเกินกำลัง|ຈ່າຍໂອທີຖືກຕ້ອງທຸກຊົ່ວໂມງທີ່ອະນຸມັດ ແລະ ບໍ່ໃຫ້ໃຜເຮັດວຽກເກີນກຳລັງ|Pay every approved hour correctly and keep anyone from being overworked
#ข้อกำหนด|ຂໍ້ກຳນົດ|Rules
-โอทีต้องสมัครใจ และทำเมื่อจำเป็น|ໂອທີຕ້ອງສະໝັກໃຈ ແລະ ເຮັດເມື່ອຈຳເປັນ|Overtime is voluntary and only when needed
*ไม่เกิน 3 ชั่วโมงต่อวัน และ 45 ชั่วโมงต่อเดือน|ບໍ່ເກີນ 3 ຊົ່ວໂມງຕໍ່ມື້ ແລະ 45 ຊົ່ວໂມງຕໍ່ເດືອນ|At most 3 hours a day and 45 hours a month
*พนักงานตั้งครรภ์หรือมีลูกอายุต่ำกว่า 1 ปี ไม่ทำโอทีและกะกลางคืน|ພະນັກງານຖືພາ ຫຼື ມີລູກອາຍຸຕ່ຳກວ່າ 1 ປີ ບໍ່ເຮັດໂອທີ ແລະ ກະກາງຄືນ|No overtime or night shifts for anyone pregnant or with a child under 1 year
#ขออนุมัติ|ຂໍອະນຸມັດ|Approval
-ขอก่อนทำ ในแอปหรือ FRM-HR-15 งานด่วนให้ผู้จัดการบันทึกในวันเดียวกัน|ຂໍກ່ອນເຮັດ ໃນແອັບ ຫຼື FRM-HR-15 ວຽກດ່ວນໃຫ້ຜູ້ຈັດການບັນທຶກໃນມື້ດຽວກັນ|Ask before the work, in the app or with FRM-HR-15. For urgent work the manager records it the same day
-ผู้จัดการอนุมัติขั้นที่ 1 HR อนุมัติขั้นที่ 2 ครบ 100% จึงนับเป็นเงิน|ຜູ້ຈັດການອະນຸມັດຂັ້ນທີ 1 HR ອະນຸມັດຂັ້ນທີ 2 ຄົບ 100% ຈຶ່ງນັບເປັນເງິນ|Manager approves step 1, HR step 2. It is paid once it shows 100%
-ต้องลงเวลาเข้าออกจริง นับทุก 30 นาทีที่ครบ|ຕ້ອງລົງເວລາເຂົ້າອອກຈິງ ນັບທຸກ 30 ນາທີທີ່ຄົບ|You must clock in and out. Each full 30 minutes counts
#อัตรา เทียบกับค่าจ้างต่อชั่วโมง|ອັດຕາ ທຽບກັບຄ່າຈ້າງຕໍ່ຊົ່ວໂມງ|Rates, compared with hourly pay
=0;วัน|ວັນ|Day;เวลา|ເວລາ|Time;อัตรา|ອັດຕາ|Rate
+วันทำงาน|ວັນເຮັດວຽກ|Working day;ก่อน 22:00|ກ່ອນ 22:00|Before 22:00;150%
+วันทำงาน|ວັນເຮັດວຽກ|Working day;22:00 ถึง 06:00|22:00 ເຖິງ 06:00|22:00 to 06:00;200%
+วันหยุดและวันหยุดราชการ|ວັນພັກ ແລະ ວັນພັກລັດຖະການ|Rest day or public holiday;ก่อน 16:00|ກ່ອນ 16:00|Before 16:00;250%
+วันหยุดและวันหยุดราชการ|ວັນພັກ ແລະ ວັນພັກລັດຖະການ|Rest day or public holiday;16:00 ถึง 22:00|16:00 ເຖິງ 22:00|16:00 to 22:00;300%
+วันหยุดและวันหยุดราชการ|ວັນພັກ ແລະ ວັນພັກລັດຖະການ|Rest day or public holiday;22:00 ถึง 06:00|22:00 ເຖິງ 06:00|22:00 to 06:00;350%
!อัตรานี้ตรงกับที่ตั้งในแอป HR และบัญชียืนยันกับกฎหมายก่อนใช้|ອັດຕານີ້ຕົງກັບທີ່ຕັ້ງໃນແອັບ HR ແລະ ບັນຊີຢືນຢັນກັບກົດໝາຍກ່ອນໃຊ້|These rates match the app. HR and accounts confirm them against the law before use

@hr25;FRM-HR-14;hr;all;sup;2;;;time
ใบลา|ໃບລາພັກ|Leave request
~ใช้เมื่อเข้าแอปไม่ได้ HR ใส่ในแอปภายหลัง|ໃຊ້ເມື່ອເຂົ້າແອັບບໍ່ໄດ້ HR ໃສ່ໃນແອັບພາຍຫຼັງ|For when the app cannot be used. HR enters it later
?ชื่อ แผนก และวันที่ขอ|ຊື່ ພະແນກ ແລະ ວັນທີຂໍ|Name, department and date
#ประเภท|ປະເພດ|Type
^ลาพักประจำปี|ພັກປະຈຳປີ|Annual leave
^ลาป่วย|ລາປ່ວຍ|Sick leave
^ลากิจ|ລາກິດ|Personal leave
^ลาคลอด|ລາເກີດລູກ|Maternity leave
^ลาไม่รับค่าจ้าง|ລາບໍ່ຮັບຄ່າແຮງ|Unpaid leave
#รายละเอียด|ລາຍລະອຽດ|Details
?ตั้งแต่วันที่ ถึงวันที่ และรวมกี่วัน|ແຕ່ວັນທີ ເຖິງວັນທີ ແລະ ລວມຈັກມື້|From, to and number of days
?2 เหตุผล|ເຫດຜົນ|Reason
?เบอร์ที่ติดต่อได้ และคนที่ทำงานแทน|ເບີທີ່ຕິດຕໍ່ໄດ້ ແລະ ຄົນທີ່ເຮັດວຽກແທນ|Phone during leave, and who covers
^แนบใบรับรองแพทย์|ຄັດຕິດໃບຢັ້ງຢືນແພດ|Medical certificate attached
#ผลอนุมัติ|ຜົນອະນຸມັດ|Decision
^ขั้นที่ 1 ผู้จัดการอนุมัติ|ຂັ້ນທີ 1 ຜູ້ຈັດການອະນຸມັດ|Step 1, approved by the manager
&ขั้นที่ 2 HR อนุมัติ วันลาคงเหลือ|ຂັ້ນທີ 2 HR ອະນຸມັດ ວັນລາຄົງເຫຼືອ|Step 2, approved by HR, days left
&ไม่อนุมัติ เพราะ|ບໍ່ອະນຸມັດ ເພາະ|Not approved, because
%ผู้ขอลา|ຜູ້ຂໍລາ|Requested by;ผู้จัดการ|ຜູ້ຈັດການ|Manager;HR

@hr26;FRM-HR-15;hr;all;sup;2;;;time
ใบขอทำโอที|ໃບຂໍເຮັດໂອທີ|Overtime request
~ใช้เมื่อเข้าแอปไม่ได้ ขออนุมัติก่อนทำ|ໃຊ້ເມື່ອເຂົ້າແອັບບໍ່ໄດ້ ຂໍອະນຸມັດກ່ອນເຮັດ|For when the app cannot be used. Get approval before the work
?แผนก วันที่ และงานที่ต้องทำ|ພະແນກ ວັນທີ ແລະ ວຽກທີ່ຕ້ອງເຮັດ|Department, date and work to be done
^วันทำงาน|ວັນເຮັດວຽກ|Working day
^วันหยุดหรือวันหยุดราชการ|ວັນພັກ ຫຼື ວັນພັກລັດຖະການ|Rest day or public holiday
=8;ชื่อ|ຊື່|Name;เริ่ม|ເລີ່ມ|Start;เลิก|ເລີກ|End;ชั่วโมง|ຊົ່ວໂມງ|Hours;โอทีสะสมเดือนนี้|ໂອທີສະສົມເດືອນນີ້|Total this month;ลายเซ็นพนักงาน|ລາຍເຊັນພະນັກງານ|Staff signature
*ไม่เกิน 3 ชั่วโมงต่อวัน และ 45 ชั่วโมงต่อเดือน ต้องลงเวลาเข้าออกจริง|ບໍ່ເກີນ 3 ຊົ່ວໂມງຕໍ່ມື້ ແລະ 45 ຊົ່ວໂມງຕໍ່ເດືອນ ຕ້ອງລົງເວລາເຂົ້າອອກຈິງ|At most 3 hours a day and 45 hours a month. Clock in and out
%ผู้ขอ|ຜູ້ຂໍ|Requested by;ผู้จัดการ ขั้นที่ 1|ຜູ້ຈັດການ ຂັ້ນທີ 1|Manager, step 1;HR ขั้นที่ 2|HR ຂັ້ນທີ 2|HR, step 2

@hr27;FRM-HR-16;hr;all;sup;2;;;time
ใบขอเปลี่ยนกะหรือแก้เวลา|ໃບຂໍປ່ຽນກະ ຫຼື ແກ້ເວລາ|Shift change or time correction
~ตารางและเวลาในแอปตรงกับความจริงเสมอ|ຕາຕະລາງ ແລະ ເວລາໃນແອັບຕົງກັບຄວາມຈິງສະເໝີ|The schedule and times in the app always match what happened
?ชื่อ แผนก และวันที่|ຊື່ ພະແນກ ແລະ ວັນທີ|Name, department and date
#เปลี่ยนกะหรือวันหยุด|ປ່ຽນກະ ຫຼື ວັນພັກ|Change a shift or day off
?กะเดิม: วันที่ และกะ|ກະເດີມ: ວັນທີ ແລະ ກະ|Current: date and shift
?ขอเปลี่ยนเป็น: วันที่ และกะ|ຂໍປ່ຽນເປັນ: ວັນທີ ແລະ ກະ|Change to: date and shift
?1 สลับกับ (ชื่อ) และเหตุผล|ສະຫຼັບກັບ (ຊື່) ແລະ ເຫດຜົນ|Swap with (name) and reason
.คนที่สลับต้องทำหน้าที่เดียวกันได้ และยังพักระหว่างกะ 8 ชั่วโมง|ຄົນທີ່ສະຫຼັບຕ້ອງເຮັດໜ້າທີ່ດຽວກັນໄດ້ ແລະ ຍັງພັກລະຫວ່າງກະ 8 ຊົ່ວໂມງ|The other person must be able to do the job, and both still rest 8 hours between shifts
#แก้เวลาเข้าออก|ແກ້ເວລາເຂົ້າອອກ|Correct clock times
?เวลาเข้าจริง และเวลาออกจริง|ເວລາເຂົ້າຈິງ ແລະ ເວລາອອກຈິງ|Real start and end times
^ลืมลงเวลา|ລືມລົງເວລາ|Forgot to clock
^เครื่องหรืออินเทอร์เน็ตเสีย|ເຄື່ອງ ຫຼື ອິນເຕີເນັດເປ່|Device or internet failed
^ทำงานนอกสถานที่|ເຮັດວຽກນອກສະຖານທີ່|Worked off site
?คนที่ยืนยันได้|ຄົນທີ່ຢືນຢັນໄດ້|Who can confirm it
%ผู้ขอ|ຜູ້ຂໍ|Requested by;คนที่สลับกะ|ຄົນທີ່ສະຫຼັບກະ|Swap partner;ผู้จัดการ|ຜູ້ຈັດການ|Manager;HR

@hr28;SOP-HR-04;hr;all;hr;2;;;pay
ขั้นตอนทำเงินเดือนประจำเดือน|ຂັ້ນຕອນເຮັດເງິນເດືອນປະຈຳເດືອນ|Monthly payroll
~จ่ายถูก ตรงเวลา และตรวจย้อนได้ทุกตัวเลข|ຈ່າຍຖືກ ຕົງເວລາ ແລະ ກວດຄືນໄດ້ທຸກຕົວເລກ|Pay correctly and on time, with every figure traceable
#ก่อนปิดเดือน|ກ່ອນປິດເດືອນ|Before closing the month
-แฟ้มในแอป: คนเข้าใหม่ คนออก ค่าจ้างที่เปลี่ยน พร้อมเอกสารที่อนุมัติ|ແຟ້ມໃນແອັບ: ຄົນເຂົ້າໃໝ່ ຄົນອອກ ຄ່າຈ້າງທີ່ປ່ຽນ ພ້ອມເອກະສານທີ່ອະນຸມັດ|Update files in the app: new staff, leavers and pay changes, each with its approval
-HR > เวลาทำงาน: แก้เวลาที่ขาด และใบลาโอทีที่ยังไม่ครบ 100%|HR > ເວລາເຮັດວຽກ: ແກ້ເວລາທີ່ຂາດ ແລະ ໃບລາໂອທີທີ່ຍັງບໍ່ຄົບ 100%|HR > Work times: fix missing times, and leave or overtime not yet at 100%
*ค่าจ้างคนทำงานเต็มเวลาต้องไม่ต่ำกว่าค่าแรงขั้นต่ำ มีรายงานว่าเป็น 3,400,000 กีบต่อเดือนตั้งแต่ 1 มกราคม 2027 ให้ตรวจกับประกาศทางการ|ຄ່າຈ້າງຄົນເຮັດວຽກເຕັມເວລາຕ້ອງບໍ່ຕ່ຳກວ່າຄ່າແຮງຂັ້ນຕ່ຳ ມີລາຍງານວ່າເປັນ 3,400,000 ກີບຕໍ່ເດືອນແຕ່ 1 ມັງກອນ 2027 ໃຫ້ກວດກັບແຈ້ງການທາງການ|Full-time pay is never below the minimum wage, reported as 3,400,000 kip a month from 1 January 2027. Check the official notice
#คิดและตรวจ|ຄິດໄລ່ ແລະ ກວດ|Calculate and check
-HR > เงินเดือน: แก้รายการที่แอปเตือนให้หมด แล้วใส่เงินเพิ่มและรายการหักของเดือน|HR > ເງິນເດືອນ: ແກ້ລາຍການທີ່ແອັບເຕືອນໃຫ້ໝົດ ແລ້ວໃສ່ເງິນເພີ່ມ ແລະ ລາຍການຫັກຂອງເດືອນ|HR > Pay: clear every warning, then add the month's extras and deductions
-เทียบกับเดือนก่อน ใครเปลี่ยนเกิน 10% ต้องบอกเหตุผลได้|ທຽບກັບເດືອນກ່ອນ ໃຜປ່ຽນເກີນ 10% ຕ້ອງບອກເຫດຜົນໄດ້|Compare with last month. Explain anyone who changed by more than 10%
*คนทำ คนตรวจ และคนโอนเงิน ต้องไม่ใช่คนเดียวกัน เจ้าของอนุมัติยอดรวม|ຄົນເຮັດ ຄົນກວດ ແລະ ຄົນໂອນເງິນ ຕ້ອງບໍ່ແມ່ນຄົນດຽວກັນ ເຈົ້າຂອງອະນຸມັດຍອດລວມ|Different people prepare, check and send the money. The owner approves the total
#จ่าย|ຈ່າຍ|Pay
-กดปิดเดือนและออกสลิป แล้วโอนเข้าบัญชี จ่ายเงินสดต้องเซ็นรับ|ກົດປິດເດືອນ ແລະ ອອກສະລິບ ແລ້ວໂອນເຂົ້າບັນຊີ ຈ່າຍເງິນສົດຕ້ອງເຊັນຮັບ|Close the month, issue payslips and transfer. Cash needs a signature
-พนักงานถามเรื่องสลิป ตอบภายใน 3 วัน ผิดให้แก้ในรอบถัดไปหรือเร็วกว่า|ພະນັກງານຖາມເລື່ອງສະລິບ ຕອບພາຍໃນ 3 ມື້ ຜິດໃຫ້ແກ້ໃນຮອບຕໍ່ໄປ ຫຼື ໄວກວ່າ|Answer payslip questions within 3 days. Correct errors by the next pay run or sooner
#หลังจ่าย|ຫຼັງຈ່າຍ|After paying
*ส่งประกันสังคมภายในวันที่ 15 ของเดือนถัดไป|ສົ່ງປະກັນສັງຄົມພາຍໃນວັນທີ 15 ຂອງເດືອນຖັດໄປ|Pay social security by the 15th of the next month
*ยื่นและจ่ายภาษีเงินได้ก่อนวันที่ 20 ของเดือนถัดไป|ຍື່ນ ແລະ ຈ່າຍອາກອນລາຍໄດ້ກ່ອນວັນທີ 20 ຂອງເດືອນຖັດໄປ|File and pay income tax before the 20th of the next month
-เก็บสรุป หลักฐานโอน และใบเสร็จในแฟ้มของเดือน|ເກັບສະຫຼຸບ ຫຼັກຖານໂອນ ແລະ ໃບຮັບເງິນໃນແຟ້ມຂອງເດືອນ|File the summary, transfer proof and receipts for the month
%ผู้ทำ|ຜູ້ເຮັດ|Prepared by;ผู้ตรวจ|ຜູ້ກວດ|Checked by;เจ้าของ|ເຈົ້າຂອງ|Owner

@hr29;POL-HR-04;hr;all;sup;2;;;pay
ค่าจ้าง สวัสดิการ และการหักเงิน|ຄ່າຈ້າງ ສະຫວັດດີການ ແລະ ການຫັກເງິນ|Pay, benefits and deductions
~ทุกคนรู้ว่าได้อะไร หักอะไร และถามใครได้|ທຸກຄົນຮູ້ວ່າໄດ້ຫຍັງ ຫັກຫຍັງ ແລະ ຖາມໃຜໄດ້|Everyone knows what they get, what is deducted and who to ask
#ค่าจ้าง|ຄ່າຈ້າງ|Pay
-จ่ายเดือนละครั้งตามวันที่โรงแรมประกาศ ถ้าตรงวันหยุดจ่ายก่อน|ຈ່າຍເດືອນລະຄັ້ງຕາມວັນທີ່ໂຮງແຮມປະກາດ ຖ້າຕົງວັນພັກຈ່າຍກ່ອນ|Paid once a month on the announced day, earlier if it falls on a holiday
-ดูสลิปในหน้าของฉัน สงสัยให้ถาม HR ภายใน 7 วัน|ເບິ່ງສະລິບໃນໜ້າຂອງຂ້ອຍ ສົງໄສໃຫ້ຖາມ HR ພາຍໃນ 7 ມື້|See your payslip on your own page. Ask HR within 7 days if something looks wrong
-ทำงานช่วง 22:00 ถึง 06:00 ในกะปกติ ได้เพิ่ม 15% ของค่าจ้างชั่วโมงนั้น|ເຮັດວຽກຊ່ວງ 22:00 ເຖິງ 06:00 ໃນກະປົກກະຕິ ໄດ້ເພີ່ມ 15% ຂອງຄ່າຈ້າງຊົ່ວໂມງນັ້ນ|Normal shift hours between 22:00 and 06:00 earn 15% more
-งานที่มีค่าเท่ากันได้ค่าจ้างเท่ากัน ไม่ว่าเพศใด|ວຽກທີ່ມີຄ່າເທົ່າກັນໄດ້ຄ່າຈ້າງເທົ່າກັນ ບໍ່ວ່າເພດໃດ|Equal pay for equal work, whatever the gender
-ค่าบริการและทิป ถ้ามี HR ติดประกาศวิธีแบ่งและยอดทุกเดือน|ຄ່າບໍລິການ ແລະ ທິບ ຖ້າມີ HR ຕິດປະກາດວິທີແບ່ງ ແລະ ຍອດທຸກເດືອນ|If there is a service charge or shared tips, HR posts the method and the total every month
#หักตามกฎหมาย|ຫັກຕາມກົດໝາຍ|Deducted by law
-ประกันสังคม 5.5% จากพนักงาน และโรงแรมจ่ายเพิ่ม 6% คิดจากไม่เกิน 4,500,000 กีบ|ປະກັນສັງຄົມ 5.5% ຈາກພະນັກງານ ແລະ ໂຮງແຮມຈ່າຍເພີ່ມ 6% ຄິດຈາກບໍ່ເກີນ 4,500,000 ກີບ|Social security: 5.5% from you and 6% more from the hotel, on pay up to 4,500,000 kip
-ภาษีเงินได้ตามขั้นที่กฎหมายกำหนด|ອາກອນລາຍໄດ້ຕາມຂັ້ນທີ່ກົດໝາຍກຳນົດ|Income tax at the legal steps
#หักอื่น|ຫັກອື່ນ|Other deductions
-วันที่ขาดงานหรือลาไม่รับค่าจ้าง และเงินที่เบิกล่วงหน้า|ວັນທີ່ຂາດວຽກ ຫຼື ລາບໍ່ຮັບຄ່າແຮງ ແລະ ເງິນທີ່ເບີກລ່ວງໜ້າ|Days absent or on unpaid leave, and salary advances
*ค่าเสียหายหักได้เมื่อพิสูจน์แล้วและพนักงานรับทราบเป็นหนังสือ ไม่เกิน 20% ของค่าจ้างต่อเดือน|ຄ່າເສຍຫາຍຫັກໄດ້ເມື່ອພິສູດແລ້ວ ແລະ ພະນັກງານຮັບຊາບເປັນໜັງສື ບໍ່ເກີນ 20% ຂອງຄ່າຈ້າງຕໍ່ເດືອນ|Damage is deducted only when proven and acknowledged in writing, at most 20% of monthly pay
*ไม่ปรับเงินเพื่อลงโทษ|ບໍ່ປັບໄໝເງິນເພື່ອລົງໂທດ|Money is never taken as a punishment
#สวัสดิการ|ສະຫວັດດີການ|Benefits
-เครื่องแบบ อุปกรณ์ป้องกัน และการอบรม โรงแรมออกให้|ເຄື່ອງແບບ ອຸປະກອນປ້ອງກັນ ແລະ ການອົບຮົມ ໂຮງແຮມອອກໃຫ້|The hotel pays for uniforms, protective gear and training
-อาหาร ที่พัก รถรับส่ง และโบนัส เป็นไปตามประกาศของโรงแรมและสัญญา|ອາຫານ ທີ່ພັກ ລົດຮັບສົ່ງ ແລະ ໂບນັດ ເປັນໄປຕາມປະກາດຂອງໂຮງແຮມ ແລະ ສັນຍາ|Meals, housing, transport and bonuses follow hotel notices and your contract

@hr30;FRM-HR-17;hr;all;sup;2;;;pay
ใบขอเบิกเงินล่วงหน้า|ໃບຂໍເບີກເງິນລ່ວງໜ້າ|Salary advance request
~ช่วยเมื่อจำเป็น โดยพนักงานยังมีเงินพอใช้ในเดือนถัดไป|ຊ່ວຍເມື່ອຈຳເປັນ ໂດຍພະນັກງານຍັງມີເງິນພໍໃຊ້ໃນເດືອນຕໍ່ໄປ|Help when it is needed, while the person still has enough to live on next month
?ชื่อ แผนก และวันที่ขอ|ຊື່ ພະແນກ ແລະ ວັນທີຂໍ|Name, department and date
?1 จำนวนที่ขอ (กีบ) และเหตุผล|ຈຳນວນທີ່ຂໍ (ກີບ) ແລະ ເຫດຜົນ|Amount (kip) and reason
#การคืน|ການສົ່ງຄືນ|Repayment
&หักครั้งเดียวจากเงินเดือนเดือน|ຫັກຄັ້ງດຽວຈາກເງິນເດືອນເດືອນ|In one deduction from the pay of
&หักเป็นงวด เดือนละ (กีบ) จำนวนเดือน|ຫັກເປັນງວດ ເດືອນລະ (ກີບ) ຈຳນວນເດືອນ|In parts: kip a month, for how many months
#HR ตรวจ|HR ກວດ|HR checks
^ไม่เกินค่าจ้างของวันที่ทำงานมาแล้วในเดือนนี้|ບໍ່ເກີນຄ່າຈ້າງຂອງວັນທີ່ເຮັດວຽກມາແລ້ວໃນເດືອນນີ້|Not more than the pay already earned this month
^ไม่มียอดเบิกเก่าค้าง|ບໍ່ມີຍອດເບີກເກົ່າຄ້າງ|No earlier advance outstanding
^ใส่รายการหักในแอปแล้ว|ໃສ່ລາຍການຫັກໃນແອັບແລ້ວ|Deduction entered in the app
.ฉันยินยอมให้หักตามข้างต้น ถ้าออกก่อนคืนครบ ให้หักจากเงินงวดสุดท้าย|ຂ້ອຍຍິນຍອມໃຫ້ຫັກຕາມຂ້າງເທິງ ຖ້າອອກກ່ອນສົ່ງຄືນຄົບ ໃຫ້ຫັກຈາກເງິນງວດສຸດທ້າຍ|I agree to these deductions. If I leave first, the rest comes from my final pay
%ผู้ขอ|ຜູ້ຂໍ|Requested by;HR;ผู้อนุมัติ|ຜູ້ອະນຸມັດ|Approved by;ผู้รับเงิน|ຜູ້ຮັບເງິນ|Money received by

@hr31;FRM-HR-18;hr;all;hr;2;;;pay
หนังสือแจ้งผลทดลองงาน ปรับตำแหน่ง หรือค่าจ้าง|ໜັງສືແຈ້ງຜົນທົດລອງວຽກ ປັບຕຳແໜ່ງ ຫຼື ຄ່າຈ້າງ|Probation, position or pay change letter
~พนักงานรู้ผลเป็นหนังสือ และแฟ้มในแอปตรงกัน|ພະນັກງານຮູ້ຜົນເປັນໜັງສື ແລະ ແຟ້ມໃນແອັບຕົງກັນ|The person has the decision in writing, and the file in the app matches
?วันที่ และเลขที่|ວັນທີ ແລະ ເລກທີ|Date and number
?เรียน คุณ ตำแหน่ง และแผนก|ຮຽນ ທ່ານ ຕຳແໜ່ງ ແລະ ພະແນກ|To, position and department
#เรื่อง|ເລື່ອງ|Subject
&ผ่านทดลองงาน เป็นพนักงานประจำตั้งแต่วันที่|ຜ່ານທົດລອງວຽກ ເປັນພະນັກງານປະຈຳແຕ່ວັນທີ|Passed probation, regular staff from
&ไม่ผ่านทดลองงาน วันสุดท้ายที่ทำงาน|ບໍ່ຜ່ານທົດລອງວຽກ ວັນສຸດທ້າຍທີ່ເຮັດວຽກ|Did not pass probation, last working day
&เลื่อนหรือย้ายตำแหน่ง ตั้งแต่วันที่|ເລື່ອນ ຫຼື ຍ້າຍຕຳແໜ່ງ ແຕ່ວັນທີ|Promotion or transfer from
&ปรับค่าจ้าง ตั้งแต่วันที่|ປັບຄ່າຈ້າງ ແຕ່ວັນທີ|Pay change from
=0;รายการ|ລາຍການ|Item;เดิม|ເດີມ|Before;ใหม่|ໃໝ່|After
+ตำแหน่ง และแผนก|ຕຳແໜ່ງ ແລະ ພະແນກ|Position and department;;
+ค่าจ้าง (กีบ)|ຄ່າຈ້າງ (ກີບ)|Pay (kip);;
+เงินเพิ่มประจำ (กีบ)|ເງິນເພີ່ມປະຈຳ (ກີບ)|Fixed allowance (kip);;
+ขึ้นตรงกับ|ຂຶ້ນກັບ|Reports to;;
?2 เหตุผลหรือหมายเหตุ|ເຫດຜົນ ຫຼື ໝາຍເຫດ|Reason or remarks
!แจ้งผลทดลองงานอย่างน้อย 7 วันก่อนครบกำหนด ลดค่าจ้างหรือตำแหน่งต้องให้พนักงานตกลงก่อน|ແຈ້ງຜົນທົດລອງວຽກຢ່າງໜ້ອຍ 7 ມື້ກ່ອນຄົບກຳນົດ ຫຼຸດຄ່າຈ້າງ ຫຼື ຕຳແໜ່ງຕ້ອງໃຫ້ພະນັກງານຕົກລົງກ່ອນ|Give probation results at least 7 days before it ends. Lower pay or position needs the person's agreement first
%ผู้แทนโรงแรม|ຜູ້ຕາງໜ້າໂຮງແຮມ|For the hotel;พนักงานรับทราบ|ພະນັກງານຮັບຊາບ|Acknowledged by staff member

@hr32;FRM-HR-19;hr;all;hr;2;;1;pay
หนังสือรับรองการทำงาน|ໜັງສືຢັ້ງຢືນການເຮັດວຽກ|Employment certificate
?เลขที่ และวันที่|ເລກທີ ແລະ ວັນທີ|Number and date
.โรงแรมขอรับรองว่าบุคคลต่อไปนี้ทำงานกับโรงแรมจริง|ໂຮງແຮມຂໍຢັ້ງຢືນວ່າບຸກຄົນຕໍ່ໄປນີ້ເຮັດວຽກກັບໂຮງແຮມຈິງ|We certify that the person named below works, or worked, for the hotel
?ชื่อ|ຊື່|Name
?เลขบัตรประจำตัวหรือหนังสือเดินทาง|ເລກບັດປະຈຳຕົວ ຫຼື ໜັງສືຜ່ານແດນ|ID or passport number
?ตำแหน่ง และแผนก|ຕຳແໜ່ງ ແລະ ພະແນກ|Position and department
?ตั้งแต่วันที่|ແຕ່ວັນທີ|From
^ยังทำงานอยู่ในปัจจุบัน|ຍັງເຮັດວຽກຢູ່ໃນປັດຈຸບັນ|Still employed
&ทำงานถึงวันที่|ເຮັດວຽກເຖິງວັນທີ|Employed until
?ค่าจ้างต่อเดือน (กีบ)|ຄ່າຈ້າງຕໍ່ເດືອນ (ກີບ)|Monthly pay (kip)
!ใส่ค่าจ้างเมื่อพนักงานขอเท่านั้น|ໃສ່ຄ່າຈ້າງເມື່ອພະນັກງານຂໍເທົ່ານັ້ນ|Fill in the pay only when the person asks for it
?ใช้เพื่อ|ໃຊ້ເພື່ອ|Purpose
.ออกหนังสือนี้ตามคำขอของพนักงาน สอบถามได้ที่ฝ่ายบุคคลของโรงแรม|ອອກໜັງສືນີ້ຕາມຄຳຂໍຂອງພະນັກງານ ສອບຖາມໄດ້ທີ່ຝ່າຍບຸກຄະລາກອນຂອງໂຮງແຮມ|Issued at the person's request. Please contact the hotel's HR office with any questions
%ผู้มีอำนาจลงนาม และตราประทับ|ຜູ້ມີສິດລົງນາມ ແລະ ຕາປະທັບ|Authorised signature and stamp
`);
