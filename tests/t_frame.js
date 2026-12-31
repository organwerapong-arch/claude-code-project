const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();p.setDefaultTimeout(6000);const er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{window.S=[];window.claude={use:async n=>n==='downloads'?{save:async o=>{S.push([o.filename,typeof o.data==='string'?o.data:await o.data.text()])}}:async(i,o)=>{o?.onText?.({text:'AI <b id=zz>'});return{text:'AI <b id=zz>',truncated:false}}}});
await p.goto('http://localhost:8765/index.html');await p.evaluate(()=>{signIn('1001');A.go('staff')});
await p.locator('.outb').first().click();await p.waitForTimeout(200);
await p.evaluate(()=>A.go('stats'));await p.locator('[data-a=stCsv]').click();
await p.evaluate(()=>{A.go('sop');A.auOpen(db().audits[0].id)});await p.locator('[data-a=auPrint]').click();
await p.evaluate(()=>A.tool('templog'));await p.locator('#dlg .outb').first().click();await p.waitForTimeout(200);
await p.evaluate(()=>{closeDlg();A.chat();ask('oil')});await p.locator('.aib').first().click();await p.waitForTimeout(300);
console.log('AI shown as text:',(await p.locator('#msgs').innerText()).includes('AI <b id=zz>'),await p.locator('#zz').count());
const S=await p.evaluate(()=>S.map(([n,d])=>[n,d.length]));console.log(S,'errors',er);
const html=await p.evaluate(()=>S.filter(x=>/html/.test(x[0])).map(x=>x[1]));const q=await b.newPage({viewport:{width:1000,height:700}});await q.setContent(html[0]);await q.screenshot({path:__dirname+'/print.png'});await b.close()})()
