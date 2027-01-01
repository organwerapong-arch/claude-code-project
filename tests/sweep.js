const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=new Set();
const open=async(w,h,time)=>{const c=await b.newContext({viewport:{width:w,height:h},timezoneId:'Asia/Vientiane',locale:'th'});const p=await c.newPage();if(time)await p.clock.setFixedTime(new Date(time));p.on('pageerror',e=>errs.add('PE '+e.message.slice(0,200)+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error')errs.add('CE '+m.text().slice(0,200))});await p.goto('http://localhost:8765/index.html');await p.evaluate(()=>document.fonts.ready);return p};
const over=async(p,tag)=>{const o=await p.evaluate(()=>{const W=document.documentElement.clientWidth;const bad=[];if(document.documentElement.scrollWidth>W+1)bad.push('PAGE '+document.documentElement.scrollWidth);document.querySelectorAll('#root button,#root .pill,#root h1,#root h2,#root b,#dlg button').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||e.closest('.scroll,.tabs,.hs'))return;if(r.right>W+1||r.left<-1)bad.push(e.className+':'+e.textContent.slice(0,30));if(e.tagName==='BUTTON'&&!e.closest('.tiles')&&e.scrollWidth>e.clientWidth+2)bad.push('CLIP '+e.className+':'+e.textContent.slice(0,30))});return bad.slice(0,5)});if(o.length)console.log('OVER',tag,o)};
const T='2026-12-30T17:20:00+07:00';
const P=process.argv[2];for(const w of P==='odd'?[]:[+P]){const p=await open(w,w<700?780:900,T);
 for(const l of ['th','lo','en']){await p.click(`[data-a=lang][data-x=${l}]`);await over(p,w+l+'login');}
 await p.screenshot({path:__dirname+`/s_login_${w}.png`});
 for(const pr of ['davoni','namkhan'])for(const code of w===1280?['1001','3003','4004','5005']:['1001','5005']){
  await p.evaluate(([pr,c])=>{A.lpick(pr);signIn(c)},[pr,code]);
  for(const l of ['th','lo','en']){await p.evaluate(l=>A.lang(l),l);
   for(const t of await p.evaluate(()=>tabsFor().map(x=>x[0]))){await p.evaluate(t=>A.go(t),t);await over(p,[w,pr,code,l,t].join());
     if(t==='sop')for(const s of await p.evaluate(()=>auSubs())){await p.evaluate(s=>A.sopTab(s),s);await over(p,[w,pr,l,'sop',s].join())}}
   if(code==='1001'){for(const k of await p.evaluate(()=>FKEYS[ST.prop])){await p.evaluate(k=>A.form(k),k);await over(p,[w,pr,l,k].join())}
    await p.evaluate(()=>{A.go('sop');A.auNew('kit')});await over(p,[w,pr,l,'auform'].join());await p.evaluate(()=>{A.go('sop');A.auOpen(db().audits[0].id)});await over(p,[w,pr,l,'auview'].join());
    await p.evaluate(()=>A.go('home'));for(const k of ['handover','repair','purchase','issue','templog','notice']){await p.evaluate(k=>A.tool(k),k);await over(p,[w,pr,l,k].join())}await p.evaluate(()=>{A.chat();ask('oil')});await over(p,w+'chat');await p.evaluate(()=>{A.more();A.bell();closeDlg()});}
   if(code==='1001'&&l==='th'){await p.evaluate(()=>A.go('home'));await p.waitForTimeout(150);await p.screenshot({path:__dirname+`/s_home_${pr}_${w}.png`,fullPage:w!==720});}
  }
  await p.evaluate(()=>A.logout());}
 await p.context().close();}
// odd times
for(const t of P!=='odd'?[]:['2026-12-30T00:05:00+07:00','2026-12-31T23:58:00+07:00','2027-01-01T06:10:00+07:00','2027-03-01T12:00:00+07:00']){const p=await open(1000,800,t);await p.evaluate(()=>signIn('1001'));for(const x of ['checks','dash','sop','docs','staff','hr','fb','stats'])await p.evaluate(x=>A.go(x),x);for(const x of ['queue','month','stats'])await p.evaluate(x=>A.sopTab(x),x);await p.evaluate(()=>A.tool('templog'));await p.context().close()}
console.log('errors',[...errs]);await b.close()})()
