import { drawAll } from '/home/user/tofygo-design-system/apps/kitap/src/sema.ts';
import { writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const f=drawAll(); let t=0; for(const [,v] of f) t+=v.length; console.log(f.size,t);
const dark=process.argv[2]==='koyu';
const names=[...f.keys()].filter(k=>!k.includes('ikon/'));
const dar=names.filter(k=>k.includes('-dar')), gen=names.filter(k=>!k.includes('-dar'));
const css=`<link rel=stylesheet href="file:///home/user/tofygo-design-system/packages/tokens/dist/tokens.css"><link rel=stylesheet href="file:///home/user/tofygo-design-system/packages/art/assets/font/fonts.css"><style>body{margin:20px;background:var(--tg-surface-canvas);display:grid;gap:28px;align-items:start}small{color:var(--tg-text-default)}</style>`;
const page=(l,c)=>`<html data-theme=${dark?'dark':'light'}><meta charset=utf8>${css}<body style="grid-template-columns:repeat(${c},max-content)">`+l.map(k=>`<div><small>${k}</small><br>${f.get(k).replaceAll('id="k',`id="${k.replace(/\W/g,'')}k`).replaceAll('url(#k',`url(#${k.replace(/\W/g,'')}k`)}</div>`).join('');
const d='/tmp/claude-0/s/845220281294/scratchpad/';
const pages=[['s1',page(gen.slice(0,12),2)],['s2',page(gen.slice(12,36),3)],['s3',page(dar.slice(0,16),6)],['s4',page(dar.slice(16),7)]];
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--no-sandbox']}); const p=await b.newPage({viewport:{width:1600,height:900}});
for(const [n,h] of pages){writeFileSync(d+n+'.html',h);await p.goto('file://'+d+n+'.html');await p.waitForTimeout(3000);const w=await p.evaluate(()=>document.documentElement.scrollWidth);await p.setViewportSize({width:w,height:900});await p.screenshot({path:d+'kitap/'+n+(dark?'-koyu':'')+'.png',fullPage:true});}
await b.close();
