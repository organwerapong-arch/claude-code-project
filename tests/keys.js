const vm=require('vm'),fs=require('fs');const R=__dirname+'/../js/';const c=vm.createContext({console});
vm.runInContext(['brand-art','brand','data','i18n','i18n-hr'].map(f=>fs.readFileSync(R+f+'.js','utf8')).join('\n')+';globalThis.T=T',c);
const T=c.T,src=['app','checks','audit','docs-view','more','store','sync','hr','hr-self','hr-demo'].map(f=>fs.readFileSync(R+f+'.js','utf8')).join('\n');
for(const[k,v]of Object.entries(T)){if(v.length!==3||v.some(x=>!x)||/[ก-๛]/.test(v[1])||/[ກ-ໝ]/.test(v[0])||/[ก-๛ກ-ໝ]/.test(v[2]))console.log('BAD',k,v);const n=v.map(x=>(x.match(/\{\d\}/g)||[]).sort().join());if(new Set(n).size>1)console.log('ARGS',k,n)}
const u=new Set([...src.matchAll(/\btr?\('([A-Za-z0-9_]+)'/g)].map(m=>m[1]).filter(k=>!k.endsWith('_')));[...src.matchAll(/'(h?e[A-Z][A-Za-z0-9]+)'/g)].forEach(m=>u.add(m[1]));
console.log('missing',[...u].filter(k=>!T[k]&&!/^(ePh|ePv|eCode)$/.test(k)));console.log(Object.keys(T).length)
