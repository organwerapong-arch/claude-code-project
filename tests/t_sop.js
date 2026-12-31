const {start,ok}=require('./lib');(async()=>{const p=await start();const X='<b id=zz>x</b>';
await p.login('davoni','4004');await p.act('go','sop');ok(await p.locator('[data-a=sopTab]').count()===1,'sup sees only review');
await p.act('auNew','kit');await p.act('auSend');ok(await p.locator('.wrong').count()>5,'empty review refused');
await p.selectOption('#austaff',{index:1});await p.act('auSc','a0|4');await p.act('auAll1');await p.fill('#aun_a0',X);
const pl=await p.evaluate(()=>auNeedPlan());if(pl){await p.fill('#auplan','แผน');await p.fill('#aufo','2027-01-10')}
await p.locator('#sig').scrollIntoViewIfNeeded();let b=await p.locator('#sig').boundingBox();await p.mouse.move(b.x+30,b.y+40);await p.mouse.down();await p.mouse.move(b.x+200,b.y+90,{steps:6});await p.mouse.up();
await p.act('auSend');const id=await p.evaluate(()=>AU.view);ok(id,'review sent');ok(await p.evaluate(id=>db().audits.find(a=>a.id===id).st,id)==='submitted','submitted');ok(await p.locator('#zz').count()===0,'html as text');ok(await p.locator('[data-a=auYes]').count()===0,'sup cannot accept');
const as=async c=>{await p.evaluate(()=>A.logout());await p.login('davoni',c);await p.act('go','sop')};const st=()=>p.evaluate(id=>db().audits.find(a=>a.id===id).st,id);
await as('3003');await p.act('sopTab','queue');await p.act('auOpen',id);await p.act('auNo',id);ok(await st()==='submitted','needs comment');await p.fill('#auop','ดูข้อ 1 ใหม่');await p.act('auNo',id);ok(await st()==='returned','returned');
await as('4004');await p.act('auOpen',id);await p.act('auEdit',id);ok(await p.locator('.tip.bad').count()===1,'shows why returned');await p.act('auSc','a0|1');await p.act('auSend');ok(await st()==='submitted','resent');
await as('3003');await p.act('sopTab','queue');await p.act('auOpen',id);await p.act('auYes',id);ok(await st()==='approved','mgr accepted');
await as('2002');await p.act('sopTab','month');await p.act('auAccept');await p.act('auAccept');ok(await st()==='hq','area accepted');
// form open then switch property
await p.act('sopTab','eval');await p.act('auNew','kit');await p.evaluate(()=>A.prop('namkhan'));ok(await p.evaluate(()=>ST.prop)==='namkhan','switch');ok(await p.evaluate(()=>!AU.form&&!FM),'open form cleared on switch');ok(await p.evaluate(()=>document.body.dataset.p)==='namkhan','theme');
// tools
await p.evaluate(()=>A.go('home'));await p.act('tool','handover');await p.act('hoSave');ok(await p.locator('#dlg .wrong').count()===1,'handover needs text');await p.fill('#hoT',X);await p.act('hoSave');ok(await p.locator('#zz').count()===0&&(await p.locator('.notes').innerText()).includes('<b id=zz>'),'handover text');
await p.act('hideHand');await p.act('undo');ok((await p.locator('.notes').innerText()).includes('<b id=zz>'),'undo');
await p.act('tool','repair');await p.act('rpNew');await p.selectOption('#rpD',{index:1});await p.fill('#rpN',X);await p.fill('#rpP','x');await p.act('rpSave');ok(await p.evaluate(()=>db().repairs.some(r=>L(r.n).startsWith('<b'))),'repair saved');await p.evaluate(()=>closeDlg());
await p.act('tool','issue');await p.selectOption('#isD',{index:1});await p.selectOption('#isW',{index:1});const q=p.locator('#dlg [id^=is_]').first(),iid=(await q.getAttribute('id')).slice(3);const s0=await p.evaluate(i=>db().stock[i],iid);await q.fill('99999');await p.act('isSave');ok(await p.locator('#dlg .wrong').count()===1,'over issue refused');await q.fill('1');await p.act('isSave');ok(await p.evaluate(i=>db().stock[i],iid)===s0-1,'stock reduced');
await p.act('tool','purchase');await p.act('puOrder');ok(await p.evaluate(()=>Object.keys(db().ordered).length>0),'ordered');await p.evaluate(()=>closeDlg());
await p.act('tool','notice');await p.fill('#ntN',X);await p.act('ntSave');ok(await p.evaluate(()=>db().notices.some(r=>L(r.n).startsWith('<b'))),'notice');
await p.act('go','staff');const cell=p.locator('[data-a=sch]').first(),x=await cell.getAttribute('data-x'),[d,sid]=x.split('|');const v0=await p.evaluate(([d,s])=>db().sched[d][s],[d,sid]);await cell.click();ok(await p.evaluate(([d,s])=>db().sched[d][s],[d,sid])!==v0,'shift changed');if(await p.locator('[data-a=pub]').count())await p.act('pub');ok(await p.locator('[data-a=pub]').count()===0,'published');
await p.act('go','docs');for(const w of ['น้ำมัน','ນ້ຳມັນ','oil']){await p.fill('#docq',w);ok(await p.locator('.doc').count()>0,'doc search '+w)}await p.fill('#docq','zzzqqq');ok(await p.locator('.doc').count()===0,'nohit');await p.act('docClr');await p.locator('.doc').first().click();ok(await p.locator('#dlg[open]').count()===1,'doc opens');await p.keyboard.press('Escape');
await p.act('go','fb');await p.fill('#fbT',X);await p.act('fbSend');ok(await p.locator('#zz').count()===0,'fb text');
// permissions
await p.evaluate(()=>{A.logout()});await p.login('namkhan','4004');ok(await p.evaluate(()=>{A.go('stats');return ST.tab})!=='stats','sup no stats');ok(await p.evaluate(()=>{A.sopTab('month');return AU.sub})==='eval','sup no month');
// wrong codes lock
await p.evaluate(()=>A.logout());for(let i=0;i<6;i++){await p.locator('.lcard input').first().fill('9999');await p.keyboard.press('Enter')}await p.locator('.lcard input').first().fill('1001');await p.keyboard.press('Enter');console.log('lock:',await p.locator('.lcard .em').innerText().catch(()=>'none'));
await p.done('sop+tools')})()
