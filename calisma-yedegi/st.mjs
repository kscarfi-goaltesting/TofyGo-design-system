import fs from 'node:fs';const r=JSON.parse(fs.readFileSync(process.argv[2]));const c={};for(const f of r)for(const w of f.warnings){(c[w.rule]??=[]).push(f.source.split('design-system/')[1]+':'+w.line+' '+w.text.slice(0,150))}
for(const [k,v] of Object.entries(c).sort((a,b)=>b[1].length-a[1].length)){console.log('##',k,v.length);v.slice(0,+process.argv[3]||6).forEach(x=>console.log('   ',x))}
