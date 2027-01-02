# ລາຍງານກະກາງຄືນ / รายงานกะดึก

สร้างรายงานแขกพักคืนนี้ แขกออกพรุ่งนี้ และจำนวนอาหารเช้า สองภาษา (ลาว อังกฤษ) เป็น Excel และ PDF

    tools/night-report/run.sh DATA.json OUT_DIR

ไฟล์ข้อมูล (ห้ามเก็บไว้ใน repository นี้ เพราะเป็นข้อมูลแขก และ repository นี้เปิดให้ทุกคนดูได้)

    { "date": "2027-01-31", "read": "23:12",
      "guests": [ { "name": "ຕົວຢ່າງ", "en": "Tuayang", "room": 1, "type": "STD", "adults": 2, "children": 0,
                    "in": "2027-01-31", "out": "2027-02-01", "via": "ລາວ\nEnglish" } ],
      "checks": [ { "lo": "ข้อความลาว", "en": "English text" } ],
      "arrivals": [ ... ], "arrival_notes": [ ... ] }

- `type`: STD, FAM หรือ TRB · `en`: ชื่อเขียนตามเสียง เว้นได้ถ้าชื่อเป็นอังกฤษอยู่แล้ว · `checks`: เรื่องที่กะดึกต้องตรวจ เว้นได้
- `arrivals`: แขกที่จะเข้าพรุ่งนี้ รูปแบบเดียวกับ `guests` ถ้าใส่มา (แม้ว่าง) จะมีหน้าที่ 3 · `arrival_notes`: หมายเหตุใต้หน้านั้น รูปแบบเดียวกับ `checks`
- ทุกคนที่พักคืนนี้นับอาหารเช้าคนละ 1 ที่ รวมเด็ก
- สูตรใน Excel คำนวณใหม่เองเมื่อแก้จำนวนคน
- ต้องมี Node.js, Playwright, LibreOffice, pdfinfo และ skill xlsx (ใช้ `recalc.py`)
