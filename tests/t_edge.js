const {start,ok}=require('./lib');(async()=>{const p=await start({w:390,h:800,t:'2026-12-30T23:50:00+07:00'});await p.login('namkhan','1001');
// day change
await p.evaluate(()=>A.form('kit_am'));await p.clock.setFixedTime(new Date('2026-12-31T06:30:00+07:00'));await p.evaluate(()=>{FM=null;A.go('home')});ok((await p.locator('.hd').innerText()).includes('31'),'new day shown');ok(await p.evaluate(()=>db().subs.filter(s=>s.d===today()).length)===0,'new day starts empty');
// corrupt storage
await p.evaluate(()=>{Object.keys(localStorage).forEach(k=>{if(/hrw1_/.test(k))localStorage.setItem(k,'{bad')})});await p.reload();ok(await p.locator('.lcard,.hero').count()===1,'corrupt storage recovers');if(await p.locator('.lcard').count())await p.login('namkhan','1001');
// full storage
const r=await p.evaluate(()=>{const o=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw new DOMException('x','QuotaExceededError')};try{db().hand.push({id:'q',d:'',at:stamp(),by:ST.user.id,tx:'a'});commit();redraw();return document.getElementById('toast').innerText}finally{Storage.prototype.setItem=o}});ok(r.length>0,'full storage says so: '+r);
// no storage at all
// offline
await p.context().setOffline(true);await p.evaluate(()=>dispatchEvent(new Event('offline')));await p.evaluate(()=>{A.form('kit_am');FORMS.kit_am.units.forEach(u=>{FM.data.u[u.k].v=String(u.min<-50?u.max-1:(u.min+Math.min(u.max,u.min+4))/2)});FM.wit=STAFF[ST.prop][0].id});await p.evaluate(()=>A.formSave());console.log('offline toast:',await p.toast(),'| bar:',await p.locator('.off').innerText().catch(()=>'-'));await p.context().setOffline(false);await p.evaluate(()=>dispatchEvent(new Event('online')));console.log('online toast:',await p.toast());ok(await p.evaluate(()=>!db().subs.some(s=>s.q)),'queue cleared');
// targets
for(const t of ['home','checks','sop','docs','staff','fb'])	{await p.evaluate(t=>A.go(t),t);const s=await p.evaluate(()=>[...document.querySelectorAll('#root button')].map(e=>[e.className+':'+e.dataset.a,e.getBoundingClientRect()]).filter(([c,r])=>r.width&&(r.height<36||r.width<30)).map(([c,r])=>c+' '+Math.round(r.width)+'x'+Math.round(r.height)));if(s.length)console.log('small',t,[...new Set(s)].slice(0,6))}
// languages persist
await p.act('lang','lo');await p.reload();ok(await p.evaluate(()=>document.documentElement.lang)==='lo','language kept');
const left=await p.evaluate(()=>{A.go('home');return document.getElementById('root').innerText.match(/[ก-๛]{4,}/g)});console.log('thai left on lao home:',[...new Set(left||[])]);
await p.done('edge')})()
