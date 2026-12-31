const {start,ok}=require('./lib');(async()=>{const pr=process.argv[2],p=await start();await p.login(pr,'3003');
const X='<img src=x onerror=window.__x=1>';
const keys=await p.evaluate(()=>FKEYS[ST.prop].map(k=>[k,FORMS[k].kind]));
for(const [k,kind] of keys){
 await p.evaluate(k=>{LS.set('dr_'+ST.prop+'_'+k+'_'+today()+'_');const D=db();D.subs=D.subs.filter(s=>!(s.f===k&&s.d===today()));D.alerts=D.alerts.filter(a=>a.f!==k);commit();A.form(k)},k);
 if(kind!=='rooms'){await p.act('formSave');ok(await p.locator('.wrong').count()>0,k+' empty form refused')}
 const items=await p.evaluate(()=>{const F=FORMS[FM.k];return{items:(F.items||[]).map(i=>[i.k,!!i.crit]),units:(F.units||[]).map(u=>[u.k,u.min,u.max]),n:(F.sets||[]).length,stock:F.kind==='stock'?stockOf(ST.prop).map(i=>[i.k,i.min]):[]}});
 let exp=0;
 if(kind==='check'||kind==='hourly'){if(kind==='hourly')await p.locator('#who').selectOption({index:1});const c=items.items.find(i=>i[1])||items.items[0];if(c[1])exp=1;await p.act('yn',c[0]+'|0');await p.act('allOk');await p.act('formSave');ok(await p.locator('#n_'+c[0]).count()&&await p.locator('.wrong').count()>0,k+' fail needs a reason');await p.fill('#n_'+c[0],X);}
 if(kind==='meas'){for(const [u,mn,mx] of items.units)await p.fill('#v_'+u,String(+((mn<-50?mx-1:(mn+Math.min(mx,mn+4))/2)).toFixed(1)));const [u,mn,mx]=items.units[0];await p.fill('#v_'+u,String(mx+3));await p.act('formSave');ok(await p.locator('.wrong #a_'+u).count()===1,k+' bad reading needs action');await p.selectOption('#a_'+u,{index:1});exp=1}
 if(kind==='oil'){for(const [u] of items.units){await p.fill('#v_'+u,'26');await p.selectOption('#a_'+u,'0')}await p.selectOption('#wit',{index:1});await p.act('formSave');ok(/wrong/.test(await p.locator('.fl:has(#fnote)').getAttribute('class')),k+' TPM 26 kept needs reason');await p.fill('#fnote',X)}
 if(kind==='duty'){for(let i=0;i<items.n;i++){await p.selectOption('#w_'+i,{index:1});await p.act('duty',i+'|done|1');await p.act('duty',i+'|head|'+(i?1:0))}await p.fill('#y_0',X)}
 if(kind==='rooms'){const b=p.locator('.rooms .rm').first();const a=await b.innerText();await b.click();ok(await p.locator('.rooms .rm').first().innerText()!==a,'room status changes')}
 if(kind==='stock'){for(const [s] of items.stock)await p.fill('#left_'+s,'0');await p.evaluate(()=>0)}
 if(kind!=='hourly'&&await p.locator('#wit').count())await p.selectOption('#wit',{index:1});
 const before=await p.evaluate(()=>db().subs.length);await p.act('formSave');
 const r=await p.evaluate(k=>({n:db().subs.length,al:openAlerts(ST.prop).filter(a=>a.f===k).length,wr:[...document.querySelectorAll('.wrong .em')].map(e=>e.parentElement.id+e.textContent)}),k);
 ok(r.n===before+1,k+' saved '+JSON.stringify(r.wr));if(exp)ok(r.al>=1,k+' opens alert, got '+r.al);
 if(kind==='meas'&&r.n>before){const id=await p.evaluate(k=>openAlerts(ST.prop).find(a=>a.f===k).id,k);const [u,mn,mx]=items.units[0];await p.evaluate(()=>{FM=null;A.go('checks')});await p.locator(`[data-a=alert][data-x="${id}"]`).first().click();await p.fill('#reV',String(mx+2));await p.act('alertRe',id);ok(await p.evaluate(id=>db().alerts.find(a=>a.id===id).st==='open',id),k+' bad recheck stays open');
  await p.locator(`[data-a=alert][data-x="${id}"]`).first().click();await p.fill('#reV',String(mn<-50?mx-1:(mn+Math.min(mx,mn+4))/2));await p.act('alertRe',id);ok(await p.evaluate(id=>db().alerts.find(a=>a.id===id).st==='closed',id),k+' good recheck closes');}
 await p.evaluate(k=>{FM=null;A.form(k)},k);ok(await p.evaluate(()=>!window.__x),k+' typed html stays text');await p.evaluate(()=>{FM=null;A.go('home')});
}
// draft kept across reload and property switch
await p.evaluate(()=>A.form('kit_am'));await p.fill('#v_'+await p.evaluate(()=>FORMS.kit_am.units[0].k),'3.3');await p.reload();await p.evaluate(()=>{if(!ST.user)signIn('3003');A.form('kit_am')});ok(await p.inputValue('#v_'+await p.evaluate(()=>FORMS.kit_am.units[0].k))==='3.3','draft survives reload');
await p.evaluate(()=>A.go('dash'));ok(await p.locator('h1').count()===1&&!await p.evaluate(()=>window.__x),'dash safe');
await p.done(pr+' forms')})()
