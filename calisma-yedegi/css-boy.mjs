import { createRequire } from 'node:module'; import { readFileSync, readdirSync, statSync } from 'node:fs'; import { gzipSync } from 'node:zlib'; import path from 'node:path';
const R='/home/user/tofygo-design-system/packages/react/'; const req=createRequire(R+'package.json');
const { transform }=req('lightningcss'); const postcss=(await import(req.resolve('postcss'))).default; const tg=(await import(R+'../tokens/build/postcss.js')).default;
const files=[]; const walk=d=>{for(const f of readdirSync(d)){const p=path.join(d,f); if(statSync(p).isDirectory())walk(p); else if(p.endsWith('.css')&&!p.endsWith('styles.css'))files.push(p);}}; walk(R+'src');
const rows=[]; let all='';
for(const f of files){const r=await postcss([tg()]).process(readFileSync(f,'utf8'),{from:f}); const {code}=transform({filename:f,code:Buffer.from(r.css),minify:true}); all+=code; rows.push([code.length,gzipSync(code,{level:9}).length,f.replace(R+'src/','')]);}
rows.sort((a,b)=>b[0]-a[0]); console.log('toplam ham',all.length,'gzip',gzipSync(all,{level:9}).length,'dosya',rows.length); for(const r of rows.slice(0,28)) console.log(r.join('  '));
const count=(re)=>(all.match(re)||[]).length; 
console.log('@container',count(/@container/g),'forced-colors',count(/forced-colors/g),'hover',count(/hover:hover/g),'keyframes',count(/@keyframes/g),'var(',count(/var\(/g),'data-uri',count(/url\(/g));
const v={}; for(const m of all.matchAll(/var\((--[\w-]+)/g)) v[m[1]]=(v[m[1]]||0)+1; const vs=Object.entries(v).sort((a,b)=>b[1]*b[0].length-a[1]*a[0].length); console.log('var adları toplam karakter',vs.reduce((s,[k,n])=>s+k.length*n,0),'ayrı ad',vs.length); console.log(vs.slice(0,14).map(([k,n])=>k+'×'+n).join('  '));
