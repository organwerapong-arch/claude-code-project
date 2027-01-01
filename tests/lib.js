const {chromium}=require('playwright');let n=0,f=0;
exports.ok=(c,m)=>{n++;if(!c){f++;console.log('FAIL',m)}};
exports.start=async(o={})=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:o.w||1100,height:o.h||850},timezoneId:'Asia/Vientiane'});const p=await c.newPage();p.setDefaultTimeout(6000);await p.clock.setFixedTime(new Date(o.t||'2026-12-30T17:20:00+07:00'));p.on('pageerror',e=>{f++;console.log('PAGEERROR',e.message,(e.stack||'').split('\n')[1])});await p.goto('http://localhost:8765/index.html');
 p.act=(a,x)=>p.locator(`[data-a="${a}"]${x===undefined?'':`[data-x="${x}"]`}`).first().click();
 p.toast=()=>p.locator('#toast').innerText();
 p.login=async(pr,code)=>{await p.act('lpick',pr);await p.locator('.lcard input').first().fill(code);await p.keyboard.press('Enter');await p.waitForSelector('header.top')};
 p.done=async nm=>{console.log(nm,n+' checks, '+f+' failed');await b.close()};return p};
