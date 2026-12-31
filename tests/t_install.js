/* The installer, with a stand-in for clasp that knows only the options the real 3.4.1 has. */
const fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process'); let n = 0, f = 0; const ok = (c, m) => { n++; if (!c) { f++; console.log('FAIL', m); } };
const T = fs.mkdtempSync(path.join(os.tmpdir(), 'inst-')), src = path.join(__dirname, '..', 'apps-script'), dir = path.join(T, 'apps-script'), S = path.join(T, 'state.json'), stub = path.join(T, 'clasp.js'); fs.mkdirSync(dir); ['install.js', 'Code.gs', 'appsscript.json'].forEach(x => fs.copyFileSync(path.join(src, x), path.join(dir, x)));
fs.writeFileSync(stub, `const fs=require('fs'),S=${JSON.stringify(S)},s=JSON.parse(fs.readFileSync(S)),a=process.argv.slice(2),save=()=>fs.writeFileSync(S,JSON.stringify(s));
if(a[0]!=='--user'||a[1]!=='hotel')process.exit(9);a.splice(0,2);const js=a[0]==='--json'&&a.shift(),c=a.shift();s.calls.push([c,...a].join(' '));save();
if(c==='show-authorized-user')console.log(JSON.stringify(s.in?{loggedIn:true,email:s.in}:{loggedIn:false}));
else if(c==='login'){s.in=s.next;save();}
else if(c==='create-script'){if(s.off){console.error('User has not enabled the Apps Script API. Enable it by visiting https://script.google.com/home/usersettings');process.exit(1);}fs.writeFileSync('.clasp.json',JSON.stringify({scriptId:'SCRIPT1',rootDir:'app'}));fs.writeFileSync('app/appsscript.json','{}');fs.writeFileSync('app/Code.js','old');}
else if(c==='push'){s.pushed=fs.readdirSync('app').sort().map(x=>x+':'+fs.statSync('app/'+x).size);save();}
else if(c==='create-deployment'){const i=a.indexOf('--deploymentId');console.log('- Deploying\\n'+JSON.stringify({deploymentId:i<0?'DEP1':a[i+1]}));}
else process.exit(8);`);
const st = o => fs.writeFileSync(S, JSON.stringify({ calls: [], ...o })), got = () => JSON.parse(fs.readFileSync(S)), run = (...a) => { const r = spawnSync(process.execPath, [path.join(dir, 'install.js'), ...a], { encoding: 'utf8', env: { ...process.env, CLASP: stub } }); return { ...r, all: r.stdout + r.stderr }; }, W = x => fs.existsSync(path.join(dir, '.install', x));
st({}); ok(run().status === 1 && !got().calls.length, 'asks for the account'); ok(run('a@b.com;rm').status === 1, 'odd account refused');
st({ next: 'other@x.com' }); let r = run('hotel@x.com'); ok(r.status === 1 && /other@x\.com/.test(r.all) && !W('.clasp.json') && !got().calls.some(x => /create|push/.test(x)), 'wrong account: nothing is made');
st({ in: 'hotel@x.com', off: 1 }); r = run('hotel@x.com'); ok(r.status === 1 && /usersettings/.test(r.all) && !W('.clasp.json'), 'explains the API switch');
st({ in: 'other@x.com', next: 'Hotel@x.com' }); r = run('hotel@x.com'); ok(r.status === 0 && /SCRIPT1\/edit/.test(r.all) && /macros\/s\/DEP1\/exec/.test(r.all) && /setup/.test(r.all), 'first install ' + r.all); ok(got().pushed.map(x => x.split(':')[0]).join() === 'Code.gs,appsscript.json' && +got().pushed[0].split(':')[1] > 4e5, 'only our two files are sent ' + got().pushed);
st({ in: 'hotel@x.com' }); r = run('hotel@x.com'); ok(r.status === 0 && !got().calls.some(x => /create-script|login/.test(x)) && got().calls.some(x => /--deploymentId DEP1/.test(x)) && !/setup/.test(r.all), 'second run updates the same app'); st({ in: 'new@x.com' }); ok(run('new@x.com').status === 1 && !got().calls.some(x => /push/.test(x)), 'another account does not take over the first');
fs.rmSync(T, { recursive: true }); console.log('install', n + ' checks, ' + f + ' failed');
