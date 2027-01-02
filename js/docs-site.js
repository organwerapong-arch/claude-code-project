/* Documents: engineering, public areas, pool, garden, spa, boats. */
docs(`
@eng01;PLN-ENG-01;sop;eng;sup;2
ตารางบำรุงรักษาเครื่องจักร|ຕາຕະລາງບຳລຸງຮັກສາເຄື່ອງຈັກ|Equipment maintenance plan
~ตรวจก่อนเสีย และมีบันทึกว่าใครทำเมื่อไร|ກວດກ່ອນເສຍ ແລະ ມີບັນທຶກວ່າໃຜເຮັດເມື່ອໃດ|Check before it breaks, with a record of who did it and when
.ถ้าคู่มือของผู้ผลิตกำหนดถี่กว่านี้ ให้ทำตามคู่มือ|ຖ້າຄູ່ມືຂອງຜູ້ຜະລິດກຳນົດຖີ່ກວ່ານີ້ ໃຫ້ເຮັດຕາມຄູ່ມື|If the maker's manual asks for more frequent work, follow the manual
=0;เครื่อง|ເຄື່ອງ|Equipment;ทำอะไร|ເຮັດຫຍັງ|Work;ความถี่|ຄວາມຖີ່|How often;วันที่และลายเซ็น|ວັນທີ ແລະ ລາຍເຊັນ|Date and signature
+ระบบน้ำ ไฟ และห้องเครื่อง|ລະບົບນ້ຳ ໄຟ ແລະ ຫ້ອງເຄື່ອງ|Water, power and plant room;จดค่าในแอป ดูน้ำรั่ว เสียง และกลิ่น|ຈົດຄ່າໃນແອັບ ເບິ່ງນ້ຳຮົ່ວ ສຽງ ແລະ ກິ່ນ|Enter readings in the app, look for leaks, noise and smells;ทุกวัน|ທຸກມື້|Daily;
+เครื่องปั่นไฟ|ເຄື່ອງປັ່ນໄຟ|Generator;ตรวจน้ำมัน น้ำหล่อเย็น แบตเตอรี่ แล้วเดินเครื่อง 15 นาที|ກວດນ້ຳມັນ ນ້ຳຫຼໍ່ເຢັນ ໝໍ້ໄຟ ແລ້ວເປີດເຄື່ອງ 15 ນາທີ|Check fuel, oil, coolant and battery, then run for 15 minutes;ทุกสัปดาห์|ທຸກອາທິດ|Weekly;
+ก๊อกและฝักบัวห้องว่าง|ກັອກ ແລະ ຝັກບົວຫ້ອງວ່າງ|Taps and showers in empty rooms;เปิดน้ำร้อนและเย็นทิ้ง 5 นาที|ເປີດນ້ຳຮ້ອນ ແລະ ເຢັນຖິ້ມ 5 ນາທີ|Run hot and cold for 5 minutes;ทุกสัปดาห์|ທຸກອາທິດ|Weekly;
+ถังดับเพลิง ไฟฉุกเฉิน สัญญาณเตือน|ຖັງດັບເພີງ ໄຟສຸກເສີນ ສັນຍານເຕືອນ|Extinguishers, emergency lights, alarm;ดูแรงดัน สลัก ทดสอบไฟและเสียง|ເບິ່ງແຮງດັນ ສະຫຼັກ ທົດສອບໄຟ ແລະ ສຽງ|Check gauge and pin, test lights and sound;ทุกเดือน|ທຸກເດືອນ|Monthly;
+ปุ่มทดสอบเครื่องตัดไฟรั่ว|ປຸ່ມທົດສອບເຄື່ອງຕັດໄຟຮົ່ວ|Earth-leakage breaker test button;กดทดสอบ ไฟต้องตัด|ກົດທົດສອບ ໄຟຕ້ອງຕັດ|Press it, power must cut;ทุกเดือน|ທຸກເດືອນ|Monthly;
+ตู้เย็นและห้องเย็น|ຕູ້ເຢັນ ແລະ ຫ້ອງເຢັນ|Fridges and cold rooms;ล้างแผงร้อน ตรวจขอบยางและเทอร์โมมิเตอร์|ລ້າງແຜງຮ້ອນ ກວດຂອບຢາງ ແລະ ເຄື່ອງວັດອຸນຫະພູມ|Clean the condenser, check seals and thermometer;ทุก 3 เดือน|ທຸກ 3 ເດືອນ|Every 3 months;
+แอร์|ແອ|Air conditioners;ล้างแผ่นกรอง แผงเย็น ถาดและท่อน้ำทิ้ง|ລ້າງແຜ່ນກອງ ແຜງເຢັນ ຖາດ ແລະ ທໍ່ນ້ຳຖິ້ມ|Clean filter, coil, tray and drain;ทุก 3 เดือน|ທຸກ 3 ເດືອນ|Every 3 months;
+ปั๊มน้ำและเครื่องทำน้ำร้อน|ປໍ້ານ້ຳ ແລະ ເຄື່ອງເຮັດນ້ຳຮ້ອນ|Pumps and water heaters;ตรวจรั่ว เสียง วาล์วนิรภัย และสายดิน|ກວດຮົ່ວ ສຽງ ວາວນິລະໄພ ແລະ ສາຍດິນ|Check leaks, noise, safety valve and earth wire;ทุก 3 เดือน|ທຸກ 3 ເດືອນ|Every 3 months;
+ถังเก็บน้ำ|ຖັງເກັບນ້ຳ|Water tanks;ระบายน้ำ ล้าง ฆ่าเชื้อ ตรวจฝาปิด|ລະບາຍນ້ຳ ລ້າງ ຂ້າເຊື້ອ ກວດຝາປິດ|Drain, clean, disinfect and check the lid;ทุก 6 เดือน|ທຸກ 6 ເດືອນ|Every 6 months;
+หลังคา รางน้ำ และต้นไม้ใหญ่|ຫຼັງຄາ ຮາງນ້ຳ ແລະ ຕົ້ນໄມ້ໃຫຍ່|Roof, gutters and large trees;ตรวจและทำความสะอาดก่อนหน้าฝน|ກວດ ແລະ ທຳຄວາມສະອາດກ່ອນລະດູຝົນ|Inspect and clean before the rainy season;ทุก 6 เดือน|ທຸກ 6 ເດືອນ|Every 6 months;
+ถังดับเพลิง ระบบแก๊ส ระบบไฟฟ้า ลิฟต์|ຖັງດັບເພີງ ລະບົບແກັສ ລະບົບໄຟຟ້າ ລິຟ|Extinguishers, gas, electrical system, lift;ให้บริษัทที่มีใบอนุญาตตรวจ ลิฟต์ตามสัญญาบริการ|ໃຫ້ບໍລິສັດທີ່ມີໃບອະນຸຍາດກວດ ລິຟຕາມສັນຍາບໍລິການ|Inspection by a licensed company, lift as in its service contract;ทุกปี|ທຸກປີ|Yearly;
%ช่าง|ຊ່າງ|Engineer;ผู้จัดการ|ຜູ້ຈັດການ|Manager

@eng02;SOP-ENG-01;safe;eng;sup;2
การรับแจ้งซ่อมและตัดไฟก่อนทำงาน|ການຮັບແຈ້ງສ້ອມ ແລະ ຕັດໄຟກ່ອນເຮັດວຽກ|Repair requests and lock-out before work
~ซ่อมเร็ว แขกรู้เวลา และช่างไม่ถูกไฟดูด|ສ້ອມໄວ ແຂກຮູ້ເວລາ ແລະ ຊ່າງບໍ່ຖືກໄຟຊັອດ|Fast repairs, guests know when, and nobody gets an electric shock
#รับแจ้ง|ຮັບແຈ້ງ|Receiving a request
-ตอบรับในแอปภายใน 30 นาที บอกเวลาที่จะไป|ຕອບຮັບໃນແອັບພາຍໃນ 30 ນາທີ ບອກເວລາທີ່ຈະໄປ|Answer in the app within 30 minutes with a time
*ทำก่อน: อันตราย น้ำท่วม ไฟฟ้า แก๊ส และห้องที่มีแขกพัก|ເຮັດກ່ອນ: ອັນຕະລາຍ ນ້ຳຖ້ວມ ໄຟຟ້າ ແກັສ ແລະ ຫ້ອງທີ່ມີແຂກພັກ|First: danger, flooding, electricity, gas and occupied rooms
-เข้าห้องแขก: เคาะ 3 ครั้ง แนะนำตัว ปูผ้ารอง เก็บให้สะอาด และบอกผล|ເຂົ້າຫ້ອງແຂກ: ເຄາະ 3 ຄັ້ງ ແນະນຳໂຕ ປູຜ້າຮອງ ເກັບໃຫ້ສະອາດ ແລະ ບອກຜົນ|In a guest room: knock 3 times, introduce yourself, lay a dust sheet, clean up and explain the result
-ซ่อมไม่เสร็จใน 1 ชั่วโมง แจ้งฟรอนต์ให้เสนอย้ายห้อง|ສ້ອມບໍ່ແລ້ວໃນ 1 ຊົ່ວໂມງ ແຈ້ງພະແນກຕ້ອນຮັບໃຫ້ສະເໜີຍ້າຍຫ້ອງ|Not fixed in 1 hour: tell the front desk so they can offer another room
-ปิดงานในแอปพร้อมรูปหลังซ่อม และอะไหล่ที่ใช้|ປິດວຽກໃນແອັບພ້ອມຮູບຫຼັງສ້ອມ ແລະ ອາໄຫຼ່ທີ່ໃຊ້|Close the job in the app with a photo and the parts used
#ก่อนแตะเครื่องไฟฟ้าหรือเครื่องจักร|ກ່ອນແຕະເຄື່ອງໄຟຟ້າ ຫຼື ເຄື່ອງຈັກ|Before touching electrical equipment or machines
*บอกคนที่ใช้เครื่อง แล้วปิดเครื่อง|ບອກຄົນທີ່ໃຊ້ເຄື່ອງ ແລ້ວປິດເຄື່ອງ|Tell the people who use it, then switch off
*ตัดเบรกเกอร์ ล็อก และแขวนป้าย "ห้ามเปิด" พร้อมชื่อ|ຕັດເບຣກເກີ ລັອກ ແລະ ແຂວນປ້າຍ "ຫ້າມເປີດ" ພ້ອມຊື່|Switch off the breaker, lock it, and hang a "Do not switch on" tag with your name
*ใช้เครื่องวัดว่าไม่มีไฟจริง ลองเครื่องวัดกับจุดที่มีไฟก่อนและหลัง|ໃຊ້ເຄື່ອງວັດວ່າບໍ່ມີໄຟແທ້ ລອງເຄື່ອງວັດກັບຈຸດທີ່ມີໄຟກ່ອນ ແລະ ຫຼັງ|Test that it is dead. Check the tester on a live point before and after
-ปล่อยแรงดัน ความร้อน และน้ำที่ค้างอยู่|ປ່ອຍແຮງດັນ ຄວາມຮ້ອນ ແລະ ນ້ຳທີ່ຄ້າງຢູ່|Release stored pressure, heat and water
*คนที่แขวนป้ายเท่านั้นที่ปลดป้าย ตรวจว่าไม่มีคนอยู่ใกล้ก่อนเปิดไฟ|ຄົນທີ່ແຂວນປ້າຍເທົ່ານັ້ນທີ່ປົດປ້າຍ ກວດວ່າບໍ່ມີຄົນຢູ່ໃກ້ກ່ອນເປີດໄຟ|Only the person who hung the tag removes it, after checking everyone is clear
#งานเสี่ยงสูง|ວຽກສ່ຽງສູງ|High-risk work
*งานเชื่อม งานบนที่สูงเกิน 2 เมตร และงานในถังหรือบ่อ ต้องมีผู้จัดการอนุญาตและมีคนเฝ้า|ວຽກຈອດເຫຼັກ ວຽກເທິງບ່ອນສູງເກີນ 2 ແມັດ ແລະ ວຽກໃນຖັງ ຫຼື ບໍ່ ຕ້ອງມີຜູ້ຈັດການອະນຸຍາດ ແລະ ມີຄົນເຝົ້າ|Welding, work above 2 metres, and work inside tanks or pits need the manager's permission and a second person watching
-งานเชื่อม: เอาของติดไฟออก มีถังดับเพลิง และเฝ้าต่ออีก 60 นาทีหลังเสร็จ|ວຽກຈອດເຫຼັກ: ເອົາຂອງຕິດໄຟອອກ ມີຖັງດັບເພີງ ແລະ ເຝົ້າຕໍ່ອີກ 60 ນາທີຫຼັງແລ້ວ|Welding: remove anything that burns, keep an extinguisher, and watch for 60 minutes afterwards

@eng03;SOP-ENG-02;safe;eng;sup;2
น้ำร้อน น้ำใช้ และการป้องกันเชื้อลีจิโอเนลลา|ນ້ຳຮ້ອນ ນ້ຳໃຊ້ ແລະ ການປ້ອງກັນເຊື້ອລີຈີໂອເນລາ|Hot water, water supply and Legionella
~เชื้อนี้โตในน้ำอุ่นที่นิ่ง และทำให้ปอดอักเสบจากละอองน้ำฝักบัว|ເຊື້ອນີ້ເຕີບໃຫຍ່ໃນນ້ຳອຸ່ນທີ່ນິ້ງ ແລະ ເຮັດໃຫ້ປອດອັກເສບຈາກລະອອງນ້ຳຝັກບົວ|These bacteria grow in still, warm water and cause pneumonia through shower spray
*เก็บน้ำร้อนในถังที่ 60°C ขึ้นไป|ເກັບນ້ຳຮ້ອນໃນຖັງທີ່ 60°C ຂຶ້ນໄປ|Store hot water at 60°C or above
-ที่ก๊อกต้องได้อย่างน้อย 50°C ภายใน 1 นาที ติดวาล์วผสมที่ฝักบัวเพื่อไม่ให้ลวกแขก|ທີ່ກັອກຕ້ອງໄດ້ຢ່າງໜ້ອຍ 50°C ພາຍໃນ 1 ນາທີ ຕິດວາວປະສົມທີ່ຝັກບົວເພື່ອບໍ່ໃຫ້ລວກແຂກ|At least 50°C at the tap within 1 minute. Fit mixing valves at showers to prevent scalding
-น้ำเย็นให้เย็นกว่า 20°C เท่าที่ทำได้ ถังอยู่ในร่ม ปิดฝา และกันแมลง|ນ້ຳເຢັນໃຫ້ເຢັນກວ່າ 20°C ເທົ່າທີ່ເຮັດໄດ້ ຖັງຢູ່ໃນຮົ່ມ ປິດຝາ ແລະ ກັນແມງໄມ້|Keep cold water below 20°C where possible. Tanks in the shade, covered and insect-proof
*ห้องที่ไม่มีแขก 7 วัน: เปิดทุกก๊อกและฝักบัว 5 นาทีก่อนขาย เปิดเบาๆ ให้มีละอองน้อย แล้วออกจากห้องน้ำ|ຫ້ອງທີ່ບໍ່ມີແຂກ 7 ມື້: ເປີດທຸກກັອກ ແລະ ຝັກບົວ 5 ນາທີກ່ອນຂາຍ ເປີດຄ່ອຍໆ ໃຫ້ມີລະອອງໜ້ອຍ ແລ້ວອອກຈາກຫ້ອງນ້ຳ|Room empty for 7 days: run every tap and shower for 5 minutes before selling it. Open gently to limit spray and step out
-ล้างหัวฝักบัวและขจัดตะกรันทุก 3 เดือน|ລ້າງຫົວຝັກບົວ ແລະ ຂຈັດຕະກັນທຸກ 3 ເດືອນ|Clean and descale shower heads every 3 months
-วัดและจดน้ำร้อนในถังทุกวันในแอป และที่ก๊อกไกลสุดเดือนละครั้ง|ວັດ ແລະ ຈົດນ້ຳຮ້ອນໃນຖັງທຸກມື້ໃນແອັບ ແລະ ທີ່ກັອກໄກສຸດເດືອນລະຄັ້ງ|Record the tank temperature daily in the app and the farthest tap once a month
-เก็บน้ำส่งตรวจที่ห้องแล็บอย่างน้อยปีละครั้ง|ເກັບນ້ຳສົ່ງກວດທີ່ຫ້ອງແລັບຢ່າງໜ້ອຍປີລະຄັ້ງ|Send water samples to a laboratory at least once a year

@pub01;SOP-PUB-01;sop;pub;sup;2
การดูแลห้องน้ำและพื้นที่ส่วนกลาง|ການເບິ່ງແຍງຫ້ອງນ້ຳ ແລະ ພື້ນທີ່ສ່ວນກາງ|Public restrooms and public areas
~สะอาดตลอดวัน ไม่ใช่เฉพาะตอนเช้า|ສະອາດຕະຫຼອດມື້ ບໍ່ແມ່ນສະເພາະຕອນເຊົ້າ|Clean all day, not only in the morning
#ห้องน้ำ ทุก 2 ชั่วโมง|ຫ້ອງນ້ຳ ທຸກ 2 ຊົ່ວໂມງ|Restrooms, every 2 hours
*วางป้ายพื้นเปียกก่อนเริ่ม เก็บเมื่อพื้นแห้งแล้ว|ວາງປ້າຍພື້ນປຽກກ່ອນເລີ່ມ ເກັບເມື່ອພື້ນແຫ້ງແລ້ວ|Put out the wet-floor sign first. Remove it when the floor is dry
-เคาะและถามก่อนเข้า เก็บขยะ เติมกระดาษ สบู่ และกระดาษเช็ดมือ|ເຄາະ ແລະ ຖາມກ່ອນເຂົ້າ ເກັບຂີ້ເຫຍື້ອ ຕື່ມເຈ້ຍ ສະບູ ແລະ ເຈ້ຍເຊັດມື|Knock and ask before entering. Empty bins, refill paper, soap and hand towels
-ล้างอ่างและกระจกก่อน แล้วโถปัสสาวะ โถส้วม และพื้นเป็นลำดับสุดท้าย|ລ້າງອ່າງ ແລະ ແວ່ນກ່ອນ ແລ້ວໂຖປັດສະວະ ໂຖສ້ວມ ແລະ ພື້ນເປັນລຳດັບສຸດທ້າຍ|Clean basins and mirrors first, then urinals, toilets, and the floor last
-เช็ดลูกบิด ก๊อก ปุ่มกดน้ำ และสวิตช์ด้วยน้ำยาฆ่าเชื้อ|ເຊັດລູກບິດ ກັອກ ປຸ່ມກົດນ້ຳ ແລະ ສະວິດດ້ວຍນ້ຳຢາຂ້າເຊື້ອ|Disinfect handles, taps, flush buttons and switches
-ทำแบบตรวจตามรอบในแอป แจ้งซ่อมทันทีถ้ารั่วหรือชำรุด|ເຮັດແບບກວດຕາມຮອບໃນແອັບ ແຈ້ງສ້ອມທັນທີຖ້າຮົ່ວ ຫຼື ເປ່ເພ|Complete the round in the app and report leaks or damage at once
#ล็อบบี้และทางเดิน|ລັອບບີ້ ແລະ ທາງຍ່າງ|Lobby and corridors
-เช็ดโต๊ะ เคาน์เตอร์ กระจกประตู ปุ่มลิฟต์ และราวจับ อย่างน้อยวันละ 2 ครั้ง|ເຊັດໂຕະ ເຄົາເຕີ ແວ່ນປະຕູ ປຸ່ມລິຟ ແລະ ຮາວຈັບ ຢ່າງໜ້ອຍມື້ລະ 2 ຄັ້ງ|Wipe tables, counters, door glass, lift buttons and handrails at least twice a day
-ถูพื้นเมื่อแขกน้อย ทำทีละครึ่ง ให้มีทางเดินแห้งเสมอ|ຖູພື້ນເມື່ອແຂກໜ້ອຍ ເຮັດເທື່ອລະເຄິ່ງ ໃຫ້ມີທາງຍ່າງແຫ້ງສະເໝີ|Mop when it is quiet, half at a time, so a dry path is always left

@pub02;SOP-PUB-02;safe;pub;sup;2
การเดินตรวจและกล้องวงจรปิด|ການຍ່າງກວດ ແລະ ກ້ອງວົງຈອນປິດ|Security patrol and CCTV
~พบปัญหาก่อนแขกพบ และมีหลักฐานเมื่อเกิดเหตุ|ພົບບັນຫາກ່ອນແຂກພົບ ແລະ ມີຫຼັກຖານເມື່ອເກີດເຫດ|Find problems before guests do, with evidence when something happens
#เดินตรวจ|ຍ່າງກວດ|Patrol
-กะกลางคืนเดินตรวจอย่างน้อยทุก 2 ชั่วโมง สลับเวลาและเส้นทาง|ກະກາງຄືນຍ່າງກວດຢ່າງໜ້ອຍທຸກ 2 ຊົ່ວໂມງ ສະຫຼັບເວລາ ແລະ ເສັ້ນທາງ|At night patrol at least every 2 hours, varying time and route
*ตรวจประตู รั้ว ทางหนีไฟ ห้องครัว (แก๊สปิด) ห้องเครื่อง ลานจอด และริมน้ำ|ກວດປະຕູ ຮົ້ວ ທາງໜີໄຟ ຫ້ອງຄົວ (ແກັສປິດ) ຫ້ອງເຄື່ອງ ບ່ອນຈອດ ແລະ ແຄມນ້ຳ|Check doors, gates, fire exits, kitchen (gas off), plant room, parking and riverside
-พกไฟฉาย วิทยุหรือโทรศัพท์ และแจ้งฟรอนต์ก่อนออกเดินกับเมื่อกลับ|ພົກໄຟສາຍ ວິທະຍຸ ຫຼື ໂທລະສັບ ແລະ ແຈ້ງພະແນກຕ້ອນຮັບກ່ອນອອກຍ່າງກັບເມື່ອກັບ|Carry a torch and a radio or phone. Tell the front desk when you leave and return
*พบคนแปลกหน้าหรือประตูถูกงัด: ไม่เข้าไปคนเดียว แจ้งฟรอนต์และโทร 1191|ພົບຄົນແປກໜ້າ ຫຼື ປະຕູຖືກງັດ: ບໍ່ເຂົ້າໄປຄົນດຽວ ແຈ້ງພະແນກຕ້ອນຮັບ ແລະ ໂທ 1191|Intruder or forced door: never go in alone. Tell the front desk and call 1191
#กล้อง|ກ້ອງ|CCTV
-ทุกวัน ตรวจว่ากล้องเห็นชัด เวลาถูกต้อง และบันทึกอยู่|ທຸກມື້ ກວດວ່າກ້ອງເຫັນຊັດ ເວລາຖືກຕ້ອງ ແລະ ບັນທຶກຢູ່|Every day check that pictures are clear, the clock is right and it is recording
*ไม่ติดกล้องในห้องพัก ห้องน้ำ ห้องเปลี่ยนเสื้อผ้า หรือห้องสปา ติดป้ายบอกว่ามีกล้อง|ບໍ່ຕິດກ້ອງໃນຫ້ອງພັກ ຫ້ອງນ້ຳ ຫ້ອງປ່ຽນເຄື່ອງ ຫຼື ຫ້ອງສະປາ ຕິດປ້າຍບອກວ່າມີກ້ອງ|No cameras in guest rooms, toilets, changing rooms or spa rooms. Post signs that CCTV is in use
*ให้ดูหรือให้ภาพได้เมื่อผู้จัดการอนุญาต หรือเจ้าหน้าที่มีหนังสือ ห้ามถ่ายจากจอ|ໃຫ້ເບິ່ງ ຫຼື ໃຫ້ພາບໄດ້ເມື່ອຜູ້ຈັດການອະນຸຍາດ ຫຼື ເຈົ້າໜ້າທີ່ມີໜັງສື ຫ້າມຖ່າຍຈາກຈໍ|Show or hand over pictures only with the manager's permission or an official letter. Never film the screen
-เกิดเหตุ ให้สำรองภาพทันทีก่อนถูกบันทึกทับ|ເກີດເຫດ ໃຫ້ສຳຮອງພາບທັນທີກ່ອນຖືກບັນທຶກທັບ|After an incident save the recording at once before it is overwritten

@pub03;FRM-PUB-01;ops;pub;sup;2;;1
สมุดผู้มาติดต่อและผู้รับเหมา|ປຶ້ມຜູ້ມາຕິດຕໍ່ ແລະ ຜູ້ຮັບເໝົາ|Visitor and contractor log
~รู้ว่าใครอยู่ในอาคารเมื่อเกิดเหตุ ใช้นับคนที่จุดรวมพลด้วย|ຮູ້ວ່າໃຜຢູ່ໃນອາຄານເມື່ອເກີດເຫດ ໃຊ້ນັບຄົນທີ່ຈຸດລວມພົນນຳ|Know who is in the building. Also used for the count at the assembly point
=16;วันที่|ວັນທີ|Date;ชื่อและบริษัท|ຊື່ ແລະ ບໍລິສັດ|Name and company;มาพบใคร เรื่องอะไร|ມາພົບໃຜ ເລື່ອງຫຍັງ|To see, purpose;ทะเบียนรถ|ທະບຽນລົດ|Vehicle;เลขบัตรผู้มาติดต่อ|ເລກບັດຜູ້ມາຕິດຕໍ່|Badge;เข้า|ເຂົ້າ|In;ออก|ອອກ|Out;ลายเซ็น|ລາຍເຊັນ|Signature

@pool01;SOP-POOL-01;safe;pool;sup;2;namkhan
มาตรฐานน้ำสระและสารเคมี|ມາດຕະຖານນ້ຳສະລອຍ ແລະ ສານເຄມີ|Pool water and chemicals
~น้ำใส ไม่ระคายตา และไม่มีเชื้อโรค|ນ້ຳໃສ ບໍ່ລະຄາຍຕາ ແລະ ບໍ່ມີເຊື້ອພະຍາດ|Water is clear, gentle on the eyes and free of germs
#วัดทุกวัน ก่อนเปิดและช่วงบ่าย|ວັດທຸກມື້ ກ່ອນເປີດ ແລະ ຊ່ວງບ່າຍ|Test daily, before opening and in the afternoon
=0;ค่า|ຄ່າ|Reading;ช่วงที่ใช้ได้|ຊ່ວງທີ່ໃຊ້ໄດ້|Range;ถ้าต่ำ|ຖ້າຕ່ຳ|If low;ถ้าสูง|ຖ້າສູງ|If high
+pH;7.2-7.6;เติมโซดาแอช|ຕື່ມໂຊດາແອັຊ|Add soda ash;เติมกรดลด pH|ຕື່ມກົດຫຼຸດ pH|Add pH reducer
+คลอรีนอิสระ|ຄລໍຣີນອິດສະຫຼະ|Free chlorine;1-3 ppm;เติมคลอรีน|ຕື່ມຄລໍຣີນ|Add chlorine;หยุดเติม รอให้ลด|ຢຸດຕື່ມ ລໍໃຫ້ຫຼຸດ|Stop dosing and wait
+อุณหภูมิน้ำ|ອຸນຫະພູມນ້ຳ|Water temperature;26-31°C;แจ้งแขก|ແຈ້ງແຂກ|Tell guests;ตรวจคลอรีนถี่ขึ้น|ກວດຄລໍຣີນຖີ່ຂຶ້ນ|Test chlorine more often
*ค่าอยู่นอกช่วง หรือมองไม่เห็นก้นสระ ให้ปิดสระ แก้ไข และวัดซ้ำก่อนเปิด|ຄ່າຢູ່ນອກຊ່ວງ ຫຼື ເບິ່ງບໍ່ເຫັນພື້ນສະ ໃຫ້ປິດສະ ແກ້ໄຂ ແລະ ວັດຊ້ຳກ່ອນເປີດ|Out of range, or the bottom cannot be seen: close the pool, correct and test again before opening
-ปรับ pH ก่อน แล้วจึงปรับคลอรีน คลอรีนทำงานไม่ดีเมื่อ pH สูง|ປັບ pH ກ່ອນ ແລ້ວຈຶ່ງປັບຄລໍຣີນ ຄລໍຣີນເຮັດວຽກບໍ່ດີເມື່ອ pH ສູງ|Correct pH first, then chlorine, which works poorly at high pH
-ช้อนใบไม้ทุกเช้า ดูดก้นสระและขัดขอบทุกสัปดาห์ ล้างย้อนเครื่องกรองตามคู่มือ|ຊ້ອນໃບໄມ້ທຸກເຊົ້າ ດູດພື້ນສະ ແລະ ຂັດຂອບທຸກອາທິດ ລ້າງຍ້ອນເຄື່ອງກອງຕາມຄູ່ມື|Skim every morning, vacuum and brush weekly, backwash the filter as its manual says
#ใช้สารเคมี|ໃຊ້ສານເຄມີ|Handling chemicals
*ห้ามผสมคลอรีนกับกรดหรือสารอื่น ใช้ที่ตักแยก เติมทีละอย่าง|ຫ້າມປະສົມຄລໍຣີນກັບກົດ ຫຼື ສານອື່ນ ໃຊ້ທີ່ຕັກແຍກ ຕື່ມເທື່ອລະຢ່າງ|Never mix chlorine with acid or anything else. Separate scoops, one product at a time
*ละลายสารลงในน้ำ ไม่เทน้ำลงบนสาร ใส่ถุงมือ แว่น และหน้ากาก|ລະລາຍສານລົງໃນນ້ຳ ບໍ່ຖອກນ້ຳໃສ່ສານ ໃສ່ຖົງມື ແວ່ນຕາ ແລະ ໜ້າກາກ|Add the chemical to water, never water to the chemical. Wear gloves, goggles and a mask
-เติมตอนไม่มีคนในสระ เปิดปั๊ม รอตามฉลาก และวัดซ้ำก่อนให้ลง|ຕື່ມຕອນບໍ່ມີຄົນໃນສະ ເປີດປໍ້າ ລໍຕາມປ້າຍ ແລະ ວັດຊ້ຳກ່ອນໃຫ້ລົງ|Dose with nobody in the pool and the pump on. Wait as the label says and test before anyone goes in
-เก็บในห้องล็อก แห้ง อากาศถ่ายเท คลอรีนกับกรดอยู่คนละชั้นคนละมุม|ເກັບໃນຫ້ອງລັອກ ແຫ້ງ ອາກາດຖ່າຍເທ ຄລໍຣີນກັບກົດຢູ່ຄົນລະຊັ້ນຄົນລະມຸມ|Store locked, dry and ventilated, with chlorine and acid well apart
#มีสิ่งสกปรกในสระ|ມີສິ່ງເປື້ອນໃນສະ|Contamination
*อุจจาระเป็นก้อนหรืออาเจียน: ให้ทุกคนขึ้น ปิดสระ ตักออก ให้คลอรีน 2 ppm ขึ้นไป pH ไม่เกิน 7.5 นาน 30 นาที|ອາຈົມເປັນກ້ອນ ຫຼື ຮາກ: ໃຫ້ທຸກຄົນຂຶ້ນ ປິດສະ ຕັກອອກ ໃຫ້ຄລໍຣີນ 2 ppm ຂຶ້ນໄປ pH ບໍ່ເກີນ 7.5 ດົນ 30 ນາທີ|Solid stool or vomit: everyone out, close, scoop it out, hold chlorine at 2 ppm or more and pH at 7.5 or less for 30 minutes
*ท้องเสียในสระ: ปิดสระ ต้องใช้คลอรีนสูงมากหลายชั่วโมง ให้ผู้จัดการเรียกผู้เชี่ยวชาญ|ຖອກທ້ອງໃນສະ: ປິດສະ ຕ້ອງໃຊ້ຄລໍຣີນສູງຫຼາຍໆຊົ່ວໂມງ ໃຫ້ຜູ້ຈັດການເອີ້ນຜູ້ຊ່ຽວຊານ|Diarrhoea in the pool: close it. Very high chlorine is needed for many hours, so the manager calls a specialist

@pool02;SOP-POOL-02;safe;pool;sup;2;namkhan
กติกาสระและการช่วยคนจมน้ำ|ກົດລະບຽບສະ ແລະ ການຊ່ວຍຄົນຈົມນ້ຳ|Pool rules and water rescue
~ไม่มีใครจมน้ำ และทุกคนรู้ว่าต้องทำอะไร|ບໍ່ມີໃຜຈົມນ້ຳ ແລະ ທຸກຄົນຮູ້ວ່າຕ້ອງເຮັດຫຍັງ|Nobody drowns and everyone knows what to do
#กติกาที่ต้องติดป้าย|ກົດລະບຽບທີ່ຕ້ອງຕິດປ້າຍ|Rules to post
*เด็กอายุต่ำกว่า 12 ปี ต้องมีผู้ใหญ่ดูแลในระยะเอื้อมถึง|ເດັກອາຍຸຕ່ຳກວ່າ 12 ປີ ຕ້ອງມີຜູ້ໃຫຍ່ເບິ່ງແຍງໃນໄລຍະເອື້ອມເຖິງ|Children under 12 need an adult within arm's reach
-บอกความลึกทุกด้าน ห้ามพุ่งหลาว ห้ามวิ่ง อาบน้ำก่อนลง|ບອກຄວາມເລິກທຸກດ້ານ ຫ້າມໂດດຫົວລົງ ຫ້າມແລ່ນ ອາບນ້ຳກ່ອນລົງ|Show the depth on every side. No diving, no running, shower first
*ห้ามลงเมื่อเมา ท้องเสียภายใน 2 สัปดาห์ หรือมีแผลเปิด ห้ามนำแก้วเข้าบริเวณสระ|ຫ້າມລົງເມື່ອເມົາ ຖອກທ້ອງພາຍໃນ 2 ອາທິດ ຫຼື ມີບາດແຜເປີດ ຫ້າມນຳແກ້ວເຂົ້າບໍລິເວນສະ|No swimming when drunk, within 2 weeks of diarrhoea, or with open wounds. No glass near the pool
-บอกชัดเจนว่ามีหรือไม่มีเจ้าหน้าที่ช่วยชีวิต พร้อมเบอร์ฉุกเฉินและเวลาเปิดปิด|ບອກຊັດເຈນວ່າມີ ຫຼື ບໍ່ມີເຈົ້າໜ້າທີ່ຊ່ວຍຊີວິດ ພ້ອມເບີສຸກເສີນ ແລະ ເວລາເປີດປິດ|State clearly whether a lifeguard is on duty, with emergency number and opening hours
#เฝ้าสระ|ເຝົ້າສະ|Watching the pool
-กวาดตามองทั้งสระทุก 10 วินาที ไม่ใช้โทรศัพท์ เปลี่ยนคนทุก 30-60 นาที|ກວາດຕາເບິ່ງທັງສະທຸກ 10 ວິນາທີ ບໍ່ໃຊ້ໂທລະສັບ ປ່ຽນຄົນທຸກ 30-60 ນາທີ|Scan the whole pool every 10 seconds, no phone, change over every 30-60 minutes
*คนจมน้ำมักเงียบ: ศีรษะเอียงไปหลัง ปากอยู่ระดับน้ำ ตัวตั้งตรง ไม่ร้องเรียก|ຄົນຈົມນ້ຳມັກງຽບ: ຫົວເນີ້ງໄປຫຼັງ ປາກຢູ່ລະດັບນ້ຳ ໂຕຕັ້ງຊື່ ບໍ່ຮ້ອງເອີ້ນ|Drowning is usually silent: head back, mouth at water level, body upright, no shouting
#ช่วยคนจมน้ำ|ຊ່ວຍຄົນຈົມນ້ຳ|Rescue
*ตะโกนขอความช่วยเหลือ ยื่นไม้หรือโยนห่วงชูชีพ ลงน้ำเฉพาะคนที่ฝึกแล้ว|ຮ້ອງຂໍຄວາມຊ່ວຍເຫຼືອ ຍື່ນໄມ້ ຫຼື ໂຍນຫ່ວງຊູຊີບ ລົງນ້ຳສະເພາະຄົນທີ່ຝຶກແລ້ວ|Shout for help, reach with the pole or throw the ring. Only trained people enter the water
*นำขึ้น ดูการหายใจ ไม่หายใจ: เป่าปาก 2 ครั้ง แล้วกดหน้าอก 30 ครั้ง สลับกัน ให้คนอื่นโทร 1195|ນຳຂຶ້ນ ເບິ່ງການຫາຍໃຈ ບໍ່ຫາຍໃຈ: ເປົ່າປາກ 2 ຄັ້ງ ແລ້ວກົດໜ້າເອິກ 30 ຄັ້ງ ສະຫຼັບກັນ ໃຫ້ຄົນອື່ນໂທ 1195|Get them out and check breathing. Not breathing: 2 breaths, then 30 chest presses, and repeat. Someone else calls 1195
-ทุกคนที่สำลักน้ำต้องไปพบแพทย์ แม้รู้สึกดีแล้ว แล้วเขียน FRM-GEN-02|ທຸກຄົນທີ່ສຳລັກນ້ຳຕ້ອງໄປພົບແພດ ເຖິງຮູ້ສຶກດີແລ້ວ ແລ້ວຂຽນ FRM-GEN-02|Anyone who inhaled water sees a doctor, even if they feel fine. Then fill in FRM-GEN-02

@gar01;SOP-GAR-01;safe;gar;sup;2;namkhan
ความปลอดภัยสวนและริมน้ำ|ຄວາມປອດໄພສວນ ແລະ ແຄມນ້ຳ|Garden and riverside safety
~ทางเดินปลอดภัย และสารเคมีไม่ถึงแขกหรือแม่น้ำ|ທາງຍ່າງປອດໄພ ແລະ ສານເຄມີບໍ່ເຖິງແຂກ ຫຼື ແມ່ນ້ຳ|Safe paths, and no chemicals reach guests or the river
#ทุกเช้า|ທຸກເຊົ້າ|Every morning
*เดินดูทางเดิน ราวกันตก บันไดลงน้ำ และไฟ จุดที่ชำรุดให้กั้นไว้ก่อนแล้วแจ้งซ่อม|ຍ່າງເບິ່ງທາງຍ່າງ ຮາວກັນຕົກ ຂັ້ນໄດລົງນ້ຳ ແລະ ໄຟ ຈຸດທີ່ເປ່ເພໃຫ້ກັ້ນໄວ້ກ່ອນແລ້ວແຈ້ງສ້ອມ|Walk the paths, railings, river steps and lights. Block off anything damaged, then report it
*จดระดับน้ำในแอป น้ำขึ้นเร็วหรือเกินเส้นที่กำหนด ให้ปิดทางลงน้ำและแจ้งผู้จัดการ|ຈົດລະດັບນ້ຳໃນແອັບ ນ້ຳຂຶ້ນໄວ ຫຼື ເກີນເສັ້ນທີ່ກຳນົດ ໃຫ້ປິດທາງລົງນ້ຳ ແລະ ແຈ້ງຜູ້ຈັດການ|Enter the river level in the app. If it rises fast or passes the mark, close the river steps and tell the manager
-กวาดใบไม้และตะไคร่บนทางเดินก่อน 07:00 ทำให้เสียงเบา|ກວາດໃບໄມ້ ແລະ ຂີ້ໄຄເທິງທາງຍ່າງກ່ອນ 07:00 ເຮັດໃຫ້ສຽງຄ່ອຍ|Clear leaves and moss from paths before 07:00, quietly
-เทน้ำขังในกระถาง ถาดรอง และยาง ทุกสัปดาห์ เพื่อกันยุงลาย|ຖອກນ້ຳຂັງໃນກະຖາງ ຖາດຮອງ ແລະ ຢາງ ທຸກອາທິດ ເພື່ອກັນຍຸງລາຍ|Empty standing water from pots, saucers and tyres weekly to stop dengue mosquitoes
#เครื่องมือและสารเคมี|ເຄື່ອງມື ແລະ ສານເຄມີ|Tools and chemicals
*ตัดหญ้าหลัง 09:00 เก็บหินก่อน กันแขกและเด็กห่างอย่างน้อย 15 เมตร|ຕັດຫຍ້າຫຼັງ 09:00 ເກັບຫີນກ່ອນ ກັນແຂກ ແລະ ເດັກຫ່າງຢ່າງໜ້ອຍ 15 ແມັດ|Mow after 09:00, remove stones first, keep guests and children at least 15 metres away
-ใส่แว่น รองเท้าบูต ถุงมือ และที่ครอบหู ดับเครื่องก่อนแกะหญ้าติด|ໃສ່ແວ່ນຕາ ເກີບບູດ ຖົງມື ແລະ ທີ່ຄອບຫູ ດັບເຄື່ອງກ່ອນແກະຫຍ້າຕິດ|Wear goggles, boots, gloves and ear protection. Stop the engine before clearing a jam
*พ่นยาเมื่อไม่มีลมและไม่มีแขก ติดป้ายจนพ้นเวลาบนฉลาก ไม่พ่นใกล้แม่น้ำ|ພົ່ນຢາເມື່ອບໍ່ມີລົມ ແລະ ບໍ່ມີແຂກ ຕິດປ້າຍຈົນພົ້ນເວລາໃນປ້າຍຢາ ບໍ່ພົ່ນໃກ້ແມ່ນ້ຳ|Spray only without wind or guests, leave signs up for the time on the label, and never near the river
-เก็บยาและน้ำมันในตู้ล็อก ในขวดเดิมที่มีฉลาก|ເກັບຢາ ແລະ ນ້ຳມັນໃນຕູ້ລັອກ ໃນຂວດເດີມທີ່ມີປ້າຍ|Lock up chemicals and fuel in their original labelled containers
-พบงูหรือรังแตน กันแขกออก ไม่จับเอง แจ้งผู้จัดการ|ພົບງູ ຫຼື ຮັງແຕນ ກັນແຂກອອກ ບໍ່ຈັບເອງ ແຈ້ງຜູ້ຈັດການ|Snake or wasp nest: keep guests away, do not handle it, tell the manager

@spa01;SOP-SPA-01;sop;spa;sup;2;namkhan
ขั้นตอนต้อนรับและนวด|ຂັ້ນຕອນຕ້ອນຮັບ ແລະ ນວດ|Spa welcome and treatment
~แขกผ่อนคลาย ปลอดภัย และรู้สึกได้รับความเคารพ|ແຂກຜ່ອນຄາຍ ປອດໄພ ແລະ ຮູ້ສຶກໄດ້ຮັບຄວາມເຄົາລົບ|Guests feel relaxed, safe and respected
#ต้อนรับ|ຕ້ອນຮັບ|Welcome
-ทักทาย เชิญนั่ง เสิร์ฟน้ำสมุนไพร ทวนเวลาและบริการที่จอง|ທັກທາຍ ເຊີນນັ່ງ ເສີບນ້ຳສະໝຸນໄພ ທວນເວລາ ແລະ ບໍລິການທີ່ຈອງ|Greet, offer a seat and herbal drink, confirm time and treatment
*ให้กรอกแบบสอบถามสุขภาพ FRM-SPA-01 และอ่านก่อนเริ่มทุกครั้ง|ໃຫ້ຕື່ມແບບສອບຖາມສຸຂະພາບ FRM-SPA-01 ແລະ ອ່ານກ່ອນເລີ່ມທຸກຄັ້ງ|Have the guest complete health form FRM-SPA-01 and read it before every treatment
*ไม่นวดเมื่อมีไข้ เมา แผลเปิด โรคผิวหนังติดต่อ ลิ่มเลือด หรือเพิ่งผ่าตัด ให้ขอความเห็นแพทย์ก่อน|ບໍ່ນວດເມື່ອມີໄຂ້ ເມົາ ບາດແຜເປີດ ພະຍາດຜິວໜັງຕິດຕໍ່ ເລືອດກ້າມ ຫຼື ຫາກໍ່ຜ່າຕັດ ໃຫ້ຂໍຄວາມເຫັນແພດກ່ອນ|No massage with fever, alcohol, open wounds, contagious skin disease, blood clots or recent surgery. Ask for a doctor's advice first
-คนท้อง: ไม่นวดใน 3 เดือนแรก หลังจากนั้นเฉพาะผู้นวดที่อบรมมา|ຄົນຖືພາ: ບໍ່ນວດໃນ 3 ເດືອນທຳອິດ ຫຼັງຈາກນັ້ນສະເພາະຜູ້ນວດທີ່ອົບຮົມມາ|Pregnancy: no massage in the first 3 months, then only by a trained therapist
#ให้บริการ|ໃຫ້ບໍລິການ|Treatment
-ล้างมือ เปลี่ยนผ้าทุกชิ้น ให้แขกเลือกน้ำมัน ทดสอบที่ข้อมือถ้าผิวแพ้ง่าย|ລ້າງມື ປ່ຽນຜ້າທຸກຊິ້ນ ໃຫ້ແຂກເລືອກນ້ຳມັນ ທົດສອບທີ່ຂໍ້ມືຖ້າຜິວແພ້ງ່າຍ|Wash hands, change all linen, let the guest choose the oil and patch-test sensitive skin on the wrist
-ล้างเท้าแขก อธิบายขั้นตอน ออกจากห้องให้แขกเปลี่ยนเสื้อผ้า เคาะก่อนกลับเข้า|ລ້າງຕີນແຂກ ອະທິບາຍຂັ້ນຕອນ ອອກຈາກຫ້ອງໃຫ້ແຂກປ່ຽນເຄື່ອງ ເຄາະກ່ອນກັບເຂົ້າ|Wash the guest's feet, explain the treatment, leave while they change and knock before returning
*คลุมผ้าตลอดเวลา เปิดเฉพาะส่วนที่นวด แขกหยุดได้ทุกเมื่อ|ຄຸມຜ້າຕະຫຼອດເວລາ ເປີດສະເພາະສ່ວນທີ່ນວດ ແຂກຢຸດໄດ້ທຸກເມື່ອ|Keep the guest covered, uncovering only the part being massaged. They may stop at any time
-ถามแรงกดใน 5 นาทีแรกและกลางทาง ไม่กดกระดูกสันหลัง ข้อพับ หรือเส้นเลือดขอด|ຖາມແຮງກົດໃນ 5 ນາທີທຳອິດ ແລະ ກາງທາງ ບໍ່ກົດກະດູກສັນຫຼັງ ຂໍ້ພັບ ຫຼື ເສັ້ນເລືອດຂອດ|Ask about pressure in the first 5 minutes and halfway. Never press the spine, joint creases or varicose veins
*ลูกประคบและหินร้อน: ทดสอบกับแขนตัวเองก่อนทุกครั้ง|ລູກປະຄົບ ແລະ ຫີນຮ້ອນ: ທົດສອບກັບແຂນຕົນເອງກ່ອນທຸກຄັ້ງ|Herbal compress and hot stones: always test on your own arm first
#จบบริการ|ຈົບບໍລິການ|Finishing
-ให้แขกลุกช้าๆ เสิร์ฟน้ำ ถามความรู้สึก จดไว้สำหรับครั้งหน้า|ໃຫ້ແຂກລຸກຊ້າໆ ເສີບນ້ຳ ຖາມຄວາມຮູ້ສຶກ ຈົດໄວ້ສຳລັບຄັ້ງໜ້າ|Let the guest get up slowly, serve water, ask how they feel and note it for next time
-เปลี่ยนผ้า เช็ดเตียงและอุปกรณ์ด้วยน้ำยาฆ่าเชื้อ เปิดระบายอากาศ|ປ່ຽນຜ້າ ເຊັດຕຽງ ແລະ ອຸປະກອນດ້ວຍນ້ຳຢາຂ້າເຊື້ອ ເປີດລະບາຍອາກາດ|Change linen, disinfect bed and tools, and air the room
#ความปลอดภัยของทุกคน|ຄວາມປອດໄພຂອງທຸກຄົນ|Everyone's safety
*พฤติกรรมไม่เหมาะสมจากแขก: หยุด ออกจากห้อง แจ้งผู้จัดการ พนักงานไม่ผิด|ພຶດຕິກຳບໍ່ເໝາະສົມຈາກແຂກ: ຢຸດ ອອກຈາກຫ້ອງ ແຈ້ງຜູ້ຈັດການ ພະນັກງານບໍ່ຜິດ|Improper behaviour by a guest: stop, leave the room, tell the manager. The staff member is not at fault
-แขกอายุต่ำกว่า 18 ปี ต้องมีผู้ปกครองยินยอมและอยู่ด้วย|ແຂກອາຍຸຕ່ຳກວ່າ 18 ປີ ຕ້ອງມີຜູ້ປົກຄອງຍິນຍອມ ແລະ ຢູ່ນຳ|Guests under 18 need a parent's consent and presence

@spa02;FRM-SPA-01;ops;spa;sup;2;namkhan;1
แบบสอบถามสุขภาพก่อนใช้บริการสปา|ແບບສອບຖາມສຸຂະພາບກ່ອນໃຊ້ບໍລິການສະປາ|Spa health form
~ข้อมูลนี้ใช้เพื่อความปลอดภัยของคุณ และเก็บเป็นความลับ|ຂໍ້ມູນນີ້ໃຊ້ເພື່ອຄວາມປອດໄພຂອງທ່ານ ແລະ ເກັບເປັນຄວາມລັບ|We use these details only for your safety and keep them confidential
?ชื่อ และเลขห้อง|ຊື່ ແລະ ເລກຫ້ອງ|Name and room
?วันที่ และบริการที่เลือก|ວັນທີ ແລະ ບໍລິການທີ່ເລືອກ|Date and treatment
#มีอาการเหล่านี้หรือไม่|ມີອາການເຫຼົ່ານີ້ບໍ່|Do any of these apply to you?
^ความดันโลหิตสูงหรือต่ำ โรคหัวใจ|ຄວາມດັນເລືອດສູງ ຫຼື ຕ່ຳ ພະຍາດຫົວໃຈ|High or low blood pressure, heart condition
^ลิ่มเลือด หรือเส้นเลือดขอด|ເລືອດກ້າມ ຫຼື ເສັ້ນເລືອດຂອດ|Blood clots or varicose veins
^เบาหวาน ลมชัก หรือหอบหืด|ເບົາຫວານ ບ້າໝູ ຫຼື ຫືດ|Diabetes, epilepsy or asthma
^ผ่าตัดหรือบาดเจ็บใน 6 เดือน|ຜ່າຕັດ ຫຼື ບາດເຈັບໃນ 6 ເດືອນ|Surgery or injury in the last 6 months
^ตั้งครรภ์|ຖືພາ|Pregnant
^โรคผิวหนัง แผลเปิด หรือผิวไหม้แดด|ພະຍາດຜິວໜັງ ບາດແຜເປີດ ຫຼື ຜິວໄໝ້ແດດ|Skin disease, open wounds or sunburn
^มีไข้ หรือไม่สบายวันนี้|ມີໄຂ້ ຫຼື ບໍ່ສະບາຍມື້ນີ້|Fever or unwell today
^แพ้น้ำมัน สมุนไพร ถั่ว หรือน้ำหอม|ແພ້ນ້ຳມັນ ສະໝຸນໄພ ຖົ່ວ ຫຼື ນ້ຳຫອມ|Allergy to oils, herbs, nuts or perfume
?รายละเอียด และยาที่ใช้อยู่|ລາຍລະອຽດ ແລະ ຢາທີ່ໃຊ້ຢູ່|Details and current medicines
?จุดที่อยากให้เน้น และจุดที่ไม่ให้นวด|ຈຸດທີ່ຢາກໃຫ້ເນັ້ນ ແລະ ຈຸດທີ່ບໍ່ໃຫ້ນວດ|Areas to focus on and areas to avoid
#แรงกดที่ชอบ|ແຮງກົດທີ່ມັກ|Preferred pressure
^เบา|ເບົາ|Light
^กลาง|ກາງ|Medium
^หนัก|ໜັກ|Firm
.ข้อมูลข้างต้นเป็นความจริง และฉันจะบอกผู้นวดทันทีถ้าไม่สบายตัว|ຂໍ້ມູນຂ້າງເທິງເປັນຄວາມຈິງ ແລະ ຂ້ອຍຈະບອກຜູ້ນວດທັນທີຖ້າບໍ່ສະບາຍໂຕ|The details above are true, and I will tell my therapist at once if I feel uncomfortable
%แขก|ແຂກ|Guest;ผู้นวด|ຜູ້ນວດ|Therapist

@act01;SOP-ACT-01;safe;act;sup;2;namkhan
ความปลอดภัยเรือและคายัก|ຄວາມປອດໄພເຮືອ ແລະ ຄາຢັກ|Boat and kayak safety
~ออกไปกี่คน กลับมาครบทุกคน|ອອກໄປຈັກຄົນ ກັບມາຄົບທຸກຄົນ|Everyone who goes out comes back
#ก่อนออก|ກ່ອນອອກ|Before departure
*ตรวจอากาศ ระดับน้ำ และความแรงของน้ำ ไม่ออกเมื่อฝนฟ้าคะนอง น้ำหลาก หรือมืด|ກວດອາກາດ ລະດັບນ້ຳ ແລະ ຄວາມແຮງຂອງນ້ຳ ບໍ່ອອກເມື່ອຝົນຟ້າຄະນອງ ນ້ຳຫຼາກ ຫຼື ມືດ|Check weather, river level and current. Never go in storms, floods or the dark
*ทำแบบตรวจเรือในแอปให้ผ่านทุกข้อ ตัวเรือ เครื่อง น้ำมัน เชือก ไม้พาย|ເຮັດແບບກວດເຮືອໃນແອັບໃຫ້ຜ່ານທຸກຂໍ້ ໂຕເຮືອ ເຄື່ອງ ນ້ຳມັນ ເຊືອກ ໄມ້ພາຍ|Pass every point of the boat check in the app: hull, engine, fuel, ropes, paddles
-นำไปด้วย: เสื้อชูชีพสำรอง ห่วงชูชีพ เชือกโยน กล่องปฐมพยาบาล วิทยุหรือโทรศัพท์ในถุงกันน้ำ น้ำดื่ม|ນຳໄປນຳ: ເສື້ອຊູຊີບສຳຮອງ ຫ່ວງຊູຊີບ ເຊືອກໂຍນ ກ່ອງປະຖົມພະຍາບານ ວິທະຍຸ ຫຼື ໂທລະສັບໃນຖົງກັນນ້ຳ ນ້ຳດື່ມ|Bring spare life jackets, a life ring, throw line, first-aid kit, radio or phone in a dry bag, and water
*ไม่เกินจำนวนคนที่เรือกำหนด กระจายน้ำหนักซ้ายขวาเท่ากัน|ບໍ່ເກີນຈຳນວນຄົນທີ່ເຮືອກຳນົດ ກະຈາຍນ້ຳໜັກຊ້າຍຂວາເທົ່າກັນ|Never exceed the boat's limit. Balance the weight left and right
-แขกทุกคนลงชื่อใน FRM-ACT-01 ถามว่าว่ายน้ำเป็นไหมและมีโรคประจำตัวไหม|ແຂກທຸກຄົນລົງຊື່ໃນ FRM-ACT-01 ຖາມວ່າລອຍນ້ຳເປັນບໍ່ ແລະ ມີພະຍາດປະຈຳໂຕບໍ່|Every guest signs FRM-ACT-01. Ask whether they can swim and about health conditions
#บอกแขกก่อนขึ้นเรือ|ບອກແຂກກ່ອນຂຶ້ນເຮືອ|Briefing
*ใส่เสื้อชูชีพพอดีตัวทุกคน รัดสายครบ ดึงไหล่แล้วไม่หลุด ใส่ตลอดเวลา รวมพนักงานด้วย|ໃສ່ເສື້ອຊູຊີບພໍດີໂຕທຸກຄົນ ຮັດສາຍຄົບ ດຶງບ່າແລ້ວບໍ່ຫຼຸດ ໃສ່ຕະຫຼອດເວລາ ລວມພະນັກງານນຳ|Everyone wears a fitted life jacket, all straps closed, that stays on when pulled at the shoulders, at all times, staff included
-นั่งขณะเรือวิ่ง มือและเท้าอยู่ในเรือ ไม่ดื่มแอลกอฮอล์|ນັ່ງຂະນະເຮືອແລ່ນ ມື ແລະ ຕີນຢູ່ໃນເຮືອ ບໍ່ດື່ມແອນກໍຮໍ|Stay seated while moving, hands and feet inside, no alcohol
-คายักคว่ำ: จับเรือไว้ ลอยหงาย เท้าชี้ตามน้ำ รอคนช่วย|ຄາຢັກຂວ້ຳ: ຈັບເຮືອໄວ້ ລອຍຫງາຍ ຕີນຊີ້ຕາມນ້ຳ ລໍຄົນຊ່ວຍ|If a kayak capsizes: hold on to it, float on your back, feet downstream, and wait for help
#ระหว่างทาง|ລະຫວ່າງທາງ|On the water
*เด็กอยู่กับผู้ใหญ่ คายักไปเป็นกลุ่ม มีพนักงานนำหน้าและปิดท้าย|ເດັກຢູ່ກັບຜູ້ໃຫຍ່ ຄາຢັກໄປເປັນກຸ່ມ ມີພະນັກງານນຳໜ້າ ແລະ ປິດທ້າຍ|Children stay with an adult. Kayaks stay together with staff in front and behind
*ได้ยินฟ้าร้อง ให้ขึ้นฝั่งที่ใกล้ที่สุดทันที|ໄດ້ຍິນຟ້າຮ້ອງ ໃຫ້ຂຶ້ນຝັ່ງທີ່ໃກ້ທີ່ສຸດທັນທີ|At the first thunder, land at the nearest bank
*คนตกน้ำ: ตะโกน ชี้ไม่ละสายตา ดับหรือปลดเครื่อง โยนห่วง เข้าหาช้าๆ จากท้ายน้ำ|ຄົນຕົກນ້ຳ: ຮ້ອງ ຊີ້ບໍ່ລະສາຍຕາ ດັບ ຫຼື ປົດເຄື່ອງ ໂຍນຫ່ວງ ເຂົ້າຫາຊ້າໆ ຈາກທ້າຍນ້ຳ|Person overboard: shout, keep pointing at them, engine off or in neutral, throw the ring, approach slowly from downstream
#กลับ|ກັບ|Return
*นับแขกให้ตรงกับใบลงชื่อ แจ้งฟรอนต์ว่ากลับครบ ช้าเกิน 30 นาทีฟรอนต์ต้องโทรตาม|ນັບແຂກໃຫ້ກົງກັບໃບລົງຊື່ ແຈ້ງພະແນກຕ້ອນຮັບວ່າກັບຄົບ ຊ້າເກີນ 30 ນາທີພະແນກຕ້ອນຮັບຕ້ອງໂທຕາມ|Count guests against the sign-in sheet and tell the front desk. If 30 minutes late, the front desk calls
-ล้างและตากเสื้อชูชีพในที่ร่ม ล็อกเรือ เก็บน้ำมันในที่ล็อก|ລ້າງ ແລະ ຕາກເສື້ອຊູຊີບໃນຮົ່ມ ລັອກເຮືອ ເກັບນ້ຳມັນໃນບ່ອນລັອກ|Rinse life jackets and dry them in the shade, lock the boats, lock up the fuel

@act02;FRM-ACT-01;ops;act;sup;2;namkhan;1
ใบลงชื่อร่วมกิจกรรมทางน้ำ|ໃບລົງຊື່ເຂົ້າຮ່ວມກິດຈະກຳທາງນ້ຳ|River activity sign-in
?กิจกรรม วันที่ เวลาออก และเวลาที่จะกลับ|ກິດຈະກຳ ວັນທີ ເວລາອອກ ແລະ ເວລາທີ່ຈະກັບ|Activity, date, departure and expected return
?เรือ และพนักงานที่ไปด้วย|ເຮືອ ແລະ ພະນັກງານທີ່ໄປນຳ|Boat and staff on board
#อ่านก่อนลงชื่อ|ອ່ານກ່ອນລົງຊື່|Please read before signing
.ฉันจะใส่เสื้อชูชีพตลอดเวลา และทำตามที่พนักงานบอก|ຂ້ອຍຈະໃສ່ເສື້ອຊູຊີບຕະຫຼອດເວລາ ແລະ ເຮັດຕາມທີ່ພະນັກງານບອກ|I will wear my life jacket at all times and follow staff instructions
.ฉันไม่ได้ดื่มแอลกอฮอล์ และแจ้งโรคประจำตัวหรือการตั้งครรภ์แล้ว|ຂ້ອຍບໍ່ໄດ້ດື່ມແອນກໍຮໍ ແລະ ແຈ້ງພະຍາດປະຈຳໂຕ ຫຼື ການຖືພາແລ້ວ|I have not been drinking and have told staff about any health condition or pregnancy
.ผู้ใหญ่ลงชื่อแทนเด็กอายุต่ำกว่า 18 ปี|ຜູ້ໃຫຍ່ລົງຊື່ແທນເດັກອາຍຸຕ່ຳກວ່າ 18 ປີ|An adult signs for anyone under 18
=12;ชื่อ|ຊື່|Name;ห้อง|ຫ້ອງ|Room;อายุ (เด็ก)|ອາຍຸ (ເດັກ)|Age (children);ว่ายน้ำเป็น|ລອຍນ້ຳເປັນ|Can swim;ผู้ติดต่อฉุกเฉิน|ຜູ້ຕິດຕໍ່ສຸກເສີນ|Emergency contact;ลายเซ็น|ລາຍເຊັນ|Signature;กลับแล้ว|ກັບແລ້ວ|Back
%ผู้นำกิจกรรม|ຜູ້ນຳກິດຈະກຳ|Activity leader
`);
