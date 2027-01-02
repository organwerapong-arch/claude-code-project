"""Turns the recalculated workbook into a web page, which pdf.js prints. LibreOffice draws Lao text badly."""
import sys,html,datetime
from openpyxl import load_workbook
w=load_workbook(sys.argv[1],data_only=True); o=[]
for ws in w:
    W=[ws.column_dimensions[c].width for c in 'ABCDEFGHIJKL']; M={};skip=set()
    for m in ws.merged_cells.ranges:
        M[(m.min_row,m.min_col)]=(m.max_row-m.min_row+1,m.max_col-m.min_col+1)
        skip|={(r,c) for r in range(m.min_row,m.max_row+1) for c in range(m.min_col,m.max_col+1)}-{(m.min_row,m.min_col)}
    last=max(r for r in range(1,ws.max_row+1) if any(ws.cell(r,c).value not in(None,'') for c in range(1,13)))
    t='<section><table><colgroup>'+''.join(f'<col style="width:{x/sum(W)*100}%">' for x in W)+'</colgroup>'
    for r in range(1,last+1):
        t+=f'<tr style="height:{(ws.row_dimensions[r].height or 12)*.93}pt">'
        for c in range(1,13):
            if (r,c) in skip: continue
            x=ws.cell(r,c); v=x.value; rs,cs=M.get((r,c),(1,1))
            if isinstance(v,datetime.datetime): v=f'{v.day}/{v.month}/{v.year}'
            v='' if v is None else str(v); st=f'font-size:{(x.font.size or 11)*.9}pt;text-align:{x.alignment.horizontal or "left"};'
            if x.font.bold: st+='font-weight:700;'
            col=x.font.color.rgb if x.font.color and isinstance(x.font.color.rgb,str) else '00000000'
            if c==11 and ('Staying on' in v or 'Overdue' in v or 'Clean first' in v or 'still occupied' in v): col='00FF0000'; st+='font-weight:700;'
            st+=f'color:#{col[-6:]};'
            if x.fill.fill_type: st+=f'background:#{x.fill.fgColor.rgb[-6:]};'
            e=ws.cell(r+rs-1,c+cs-1)
            for n,cell in(('left',x),('top',x),('right',e),('bottom',e)):
                if getattr(getattr(cell.border,n),"style",None): st+=f'border-{n}:1px solid #000;'
            nw='' if c==1 and cs==12 or (c==1 and r>last-1) else 'white-space:pre;'
            big = r>18 and cs==1 and c==1 and not getattr(x.border.left,"style",None)
            if big: cs=12; 
            t+=f'<td rowspan={rs} colspan={cs} style="{st}white-space:pre-wrap">{html.escape(v)}</td>'
            if big: break
        t+='</tr>'
    o.append(t+'</table></section>')
F=sys.argv[3]
open(sys.argv[2],'w').write(f'''<meta charset=utf-8><style>@font-face{{font-family:L;src:url(file://{F}/400Regular/NotoSansLao_400Regular.ttf)}}@font-face{{font-family:L;font-weight:700;src:url(file://{F}/700Bold/NotoSansLao_700Bold.ttf)}}
@page{{size:A4 landscape;margin:7mm}}*{{-webkit-print-color-adjust:exact}}body{{margin:0;font-family:L;line-height:1.3}}section{{break-after:page;padding-right:2px}}section:last-child{{break-after:auto}}table{{border-collapse:collapse;width:100%;table-layout:fixed}}td{{padding:0 4px;vertical-align:middle}}</style>'''+''.join(o))
