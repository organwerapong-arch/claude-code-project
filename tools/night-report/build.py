"""Bilingual (Lao, English) night shift report for the front desk. See README.md. Guest data stays outside the repository."""
import json, sys, datetime as dt
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.formatting.rule import FormulaRule
data, out = sys.argv[1], sys.argv[2]
FN = 'Phetsarath OT'
J = json.load(open(data, encoding='utf-8'))
D = dt.date
TYPE = {'STD': 'ສະແຕນດາດ\nStandard', 'FAM': 'ຫ້ອງຄອບຄົວ\nFamily room', 'TRB': 'ຫ້ອງ 3 ຕຽງ\nTriple room'}
DAY = D.fromisoformat(J['date']); NEXT = DAY + dt.timedelta(days=1); dmy = lambda d: f'{d.day}/{d.month}/{d.year}'
def load(key, ok):
    rows = []
    for g in sorted(J.get(key, []), key=lambda g: int(g['room'])):
        ci, co = D.fromisoformat(g['in']), D.fromisoformat(g['out'])
        assert ok(ci) and g['type'] in TYPE and g['adults'] >= 0 and g['children'] >= 0, g
        rows.append((g['name'] + ('\n' + g['en'] if g.get('en') else ''), int(g['room']), TYPE[g['type']], g['adults'], g['children'], ci, co, g['via']))
    assert len({g[1] for g in rows}) == len(rows), 'one room twice'
    return rows
G = load('guests', lambda ci: ci <= DAY); ARR = load('arrivals', lambda ci: ci == NEXT)
N = max(13, len(G), len(ARR)); F0 = 6; L0 = F0 + N - 1
fill = lambda c: PatternFill('solid', fgColor=c)
thin = Side(style='thin', color='000000'); box = Border(left=thin, right=thin, top=thin, bottom=thin)
C = Alignment(horizontal='center', vertical='center', wrap_text=True); LFT = Alignment(horizontal='left', vertical='center', wrap_text=True)
f = lambda **k: Font(name=FN, **{'size': 11, **k})
H = ['ລດ\nNo.', 'ຊື່\nName', 'ເບີຫ້ອງ\nRoom', 'ປະເພດຫ້ອງ\nRoom type', 'ຜູ້ໃຫຍ່\nAdults', 'ເດັກ\nChildren', 'ມື້ເຂົ້າພັກ\nCheck-in', 'ມື້ອອກ\nCheck-out', 'ຈຳນວນຄົນ\nGuests', 'ຈອງຜ່ານ\nBooked via', 'ໝາຍເຫດ\nRemark', 'ອາຫານເຊົ້າ\nBreakfast']
wb = Workbook()
def base(ws, title, sub, datecell):
    for c, w in zip('ABCDEFGHIJKL', [6, 24, 10, 17, 10, 10, 13, 13, 12, 19, 24, 25]): ws.column_dimensions[c].width = w
    ws.merge_cells('A1:L1'); ws['A1'] = 'DAVONI HOTEL · ລາຍງານກະກາງຄືນ / Night Shift Report'; ws['A1'].font = f(size=15, bold=True); ws['A1'].alignment = C
    ws.merge_cells('A2:G2'); ws['A2'] = title; ws['A2'].font = f(size=13, bold=True); ws['A2'].alignment = Alignment(horizontal='right', vertical='center')
    ws.merge_cells('H2:I2'); ws['H2'] = datecell; ws['H2'].number_format = 'd/m/yyyy'; ws['H2'].font = f(size=13, bold=True); ws['H2'].alignment = Alignment(horizontal='left', vertical='center')
    ws.merge_cells('A3:L3'); ws['A3'] = sub; ws['A3'].font = f(size=10, color='595959'); ws['A3'].alignment = C
    for r, h in ((1, 30), (2, 26), (3, 20), (4, 6), (5, 42)): ws.row_dimensions[r].height = h
    for i, h in enumerate(H, 1):
        x = ws.cell(5, i, h); x.font = f(bold=True); x.alignment = C; x.border = box
        x.fill = fill({7: 'C6E0B4', 8: 'FFE699'}.get(i, 'B4C6E7'))
    for r in range(F0, L0 + 1):
        ws.row_dimensions[r].height = 36 if r < F0 + len(G) else 20
        for c in range(1, 13):
            x = ws.cell(r, c); x.border = box; x.alignment = C; x.font = f(bold=c in (1, 3, 5, 9), color='0000FF' if c == 3 else '000000')
            if c in (7, 8): x.number_format = 'd/m/yyyy'
        ws.cell(r, 1, r - F0 + 1)
    T = L0 + 1; ws.row_dimensions[T].height = 36; ws.merge_cells(start_row=T, start_column=1, end_row=T, end_column=2)
    for c in range(1, 13): x = ws.cell(T, c); x.fill = fill('B4C6E7'); x.border = box; x.font = f(bold=True); x.alignment = C
    ws.cell(T, 1, 'ລວມ\nTotal'); ws.cell(T, 3, f'=COUNT(C{F0}:C{L0})&" ຫ້ອງ"&CHAR(10)&COUNT(C{F0}:C{L0})&" rooms"')
    for c in 'EFI': ws[f'{c}{T}'] = f'=SUM({c}{F0}:{c}{L0})'
    ws[f'L{T}'] = f'=I{T}&" ທີ່"&CHAR(10)&I{T}&" breakfasts"'
    ws.page_setup.orientation = 'landscape'; ws.page_setup.paperSize = 9; ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 1; ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.print_options.horizontalCentered = True; ws.page_margins.left = ws.page_margins.right = .3; ws.page_margins.top = ws.page_margins.bottom = .35
    ws.sheet_view.showGridLines = False; ws.freeze_panes = 'A6'
    return T
def calc(ws, r, day):
    ws[f'I{r}'] = f'=IF(C{r}="","",SUM(E{r}:F{r}))'
    ws[f'K{r}'] = f'=IF(C{r}="","",IF(H{r}<{day},"ກຳນົດອອກແລ້ວ ຍັງບໍ່ເຊັກເອົ້າ"&CHAR(10)&"Overdue check-out",IF(H{r}={day},"ເຊັກເອົ້າມື້ອື່ນ"&CHAR(10)&"Checks out tomorrow","ຢູ່ຕໍ່"&CHAR(10)&"Staying on")))'
    ws[f'L{r}'] = f'=IF(C{r}="","","ຮັບອາຫານເຊົ້າ "&I{r}&" ທີ່"&CHAR(10)&"Breakfast x "&I{r})'
SRC = f'ຂໍ້ມູນຈາກລະບົບ PMS ເວລາ {J["read"]} ວັນທີ {dmy(DAY)} / Source: hotel PMS, read at {J["read"]} on {dmy(DAY)}'
a = wb.active; a.title = IN = f'In-house {DAY.day}-{DAY.month}'
T = base(a, 'ແຂກພັກຄືນນີ້ / In-house guests :', SRC, DAY)
for i, g in enumerate(G):
    r = F0 + i
    for c, v in zip((2, 3, 4, 5, 6, 7, 8, 10), g): a.cell(r, c, v)
for r in range(F0, L0 + 1): calc(a, r, '$H$2+1')
a.conditional_formatting.add(f'K{F0}:K{L0}', FormulaRule(formula=[f'AND($C{F0}<>"",$H{F0}>$H$2+1)'], font=Font(color='FF0000', bold=True)))
# summary
s = T + 2; a.merge_cells(f'A{s}:F{s}'); a[f'A{s}'] = f'ສະຫຼຸບອາຫານເຊົ້າ ວັນທີ {dmy(NEXT)} / Breakfast summary, {dmy(NEXT)}'
R = f'{F0}:'; rg = lambda c: f'{c}{F0}:{c}{L0}'
for i, t in ((7, 'ຫ້ອງ\nRooms'), (8, 'ຜູ້ໃຫຍ່\nAdults'), (9, 'ເດັກ\nChildren'), (10, 'ອາຫານເຊົ້າ (ທີ່)\nBreakfasts')): a.cell(s, i, t)
late = any(g[6] <= DAY for g in G)
rows = [('ເຊັກເອົ້າມື້ອື່ນ ແລະ ອອກຊ້າ / Checks out tomorrow, or overdue' if late else 'ເຊັກເອົ້າມື້ອື່ນ / Checks out tomorrow', '"<="&($H$2+1)', ''), ('ຢູ່ຕໍ່ / Staying on', '">"&($H$2+1)', '')]
for k, (lab, crit, _) in enumerate(rows, 1):
    r = s + k; a.merge_cells(f'A{r}:F{r}'); a[f'A{r}'] = lab
    a[f'G{r}'] = f'=COUNTIFS({rg("H")},{crit})'
    for src, dst in (('E', 'H'), ('F', 'I')): a[f'{dst}{r}'] = f'=SUMIFS({rg(src)},{rg("H")},{crit})'
    a[f'J{r}'] = f'=H{r}+I{r}'
r = s + 3; a.merge_cells(f'A{r}:F{r}'); a[f'A{r}'] = 'ລວມອາຫານເຊົ້າທັງໝົດ / Total breakfasts'
for c in 'GHIJ': a[f'{c}{r}'] = f'=SUM({c}{s+1}:{c}{s+2})'
for rr in range(s, s + 4):
    a.row_dimensions[rr].height = 36 if rr == s else 24
    for c in range(1, 11):
        x = a.cell(rr, c); x.border = box; x.alignment = LFT if c < 7 else C; x.font = f(bold=rr in (s, s + 3), size=13 if rr == s + 3 else 11); 
        if rr == s: x.fill = fill('B4C6E7')
        if rr == s + 3: x.fill = fill('FFE699')
# to check
def notes(ws, q, title, items):
    chk = [title] + [f'{i}) {x["lo"]}\n    {x["en"]}' for i, x in enumerate(items, 1)] if items else []
    for k, t in enumerate(chk):
        rr = q + k; ws.merge_cells(f'A{rr}:L{rr}'); x = ws[f'A{rr}']; x.value = t; x.alignment = LFT; x.font = f(bold=k == 0, color='C00000' if k == 0 else '000000'); ws.row_dimensions[rr].height = 36 if k else 22
        for c in range(1, 13): ws.cell(rr, c).fill = fill('FDECEA'); ws.cell(rr, c).border = Border(left=thin if c == 1 else None, right=thin if c == 12 else None, top=thin if k == 0 else None, bottom=thin if k == len(chk) - 1 else None)
    return len(chk)
q = s + 5
chk = notes(a, q, 'ໝາຍເຫດ ແລະ ສິ່ງທີ່ຕ້ອງກວດຄືນ / Notes and points to check', J.get('checks', []))
z = q + chk + (1 if chk else 0)
a[f'A{z}'] = 'ຊື່ພາສາອັງກິດພາຍໃຕ້ຊື່ລາວ ຂຽນຕາມສຽງ / English spellings under Lao names are by sound. ແກ້ຊື່ ຫ້ອງ ຈຳນວນຄົນ ຫຼື ວັນທີ ແລ້ວຍອດລວມຈະປ່ຽນເອງ / Totals update when names, rooms, guests or dates are edited.'
a[f'A{z}'].font = f(size=9, color='595959')
a.print_area = f'A1:L{z}'
b = wb.create_sheet(f'Check-out {NEXT.day}-{NEXT.month}')
T2 = base(b, 'ແຂກອອກ / Departures :', SRC, f"='{IN}'!H2+1")
dep = [i for i, g in enumerate(G) if g[6] == NEXT]
for k, i in enumerate(dep):
    for c in 'BCDEFGHJ': b[f'{c}{F0+k}'] = f"='{IN}'!{c}{F0+i}"
for r in range(F0, L0 + 1):
    calc(b, r, '$H$2'); b[f'K{r}'] = f'=IF(C{r}="","","ເຊັກເອົ້າ"&CHAR(10)&"Check-out")'
    b.row_dimensions[r].height = 36 if r < F0 + len(dep) else 20
b.print_area = f'A1:L{T2}'
if 'arrivals' in J:
    c3 = wb.create_sheet(f'Arrivals {NEXT.day}-{NEXT.month}')
    T3 = base(c3, 'ແຂກເຂົ້າ / Arrivals :', SRC, f"='{IN}'!H2+1")
    first = NEXT + dt.timedelta(days=1)
    c3['L5'] = f'ອາຫານເຊົ້າ ເລີ່ມ {first.day}/{first.month}\nBreakfast from {first.day}/{first.month}'
    for i, g in enumerate(ARR):
        for c, v in zip((2, 3, 4, 5, 6, 7, 8, 10), g): c3.cell(F0 + i, c, v)
    inh = lambda test: f"COUNTIFS('{IN}'!$C${F0}:$C${L0},C{{r}},'{IN}'!$H${F0}:$H${L0},{test})"
    for r in range(F0, L0 + 1):
        calc(c3, r, '$H$2')
        c3[f'K{r}'] = ('=IF(C{r}="","",IF(' + inh('">"&$H$2') + '>0,"ຫ້ອງຍັງມີແຂກຢູ່ຕໍ່"&CHAR(10)&"Room still occupied",IF(' + inh('"<="&$H$2') + '>0,"ມີແຂກອອກມື້ດຽວກັນ"&CHAR(10)&"Clean first","ເຂົ້າພັກ"&CHAR(10)&"Arrival")))').format(r=r)
        c3.row_dimensions[r].height = 36 if r < F0 + len(ARR) else 20
    c3.conditional_formatting.add(f'K{F0}:K{L0}', FormulaRule(formula=[f'OR(ISNUMBER(SEARCH("Clean",$K{F0})),ISNUMBER(SEARCH("occupied",$K{F0})))'], font=Font(color='FF0000', bold=True)))
    k = notes(c3, T3 + 2, 'ໝາຍເຫດສຳລັບພະແນກຕ້ອນຮັບ / Notes for the front desk', J.get('arrival_notes', []))
    c3.print_area = f'A1:L{T3 + 1 + k if k else T3}'
wb.save(out)
print(json.dumps({'rooms': len(G), 'guests': sum(g[3] + g[4] for g in G), 'departures': len(dep), 'arrivals': len(ARR)}))
