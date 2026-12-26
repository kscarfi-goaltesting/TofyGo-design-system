import {ac,OUT,T} from './film.mjs';
import { writeFileSync } from 'node:fs';
const b=await ac();
try{
  const ctx=await b.newContext({viewport:{width:1280,height:1000}}); const p=await ctx.newPage(); p.setDefaultTimeout(4000);
  await p.goto(`${T}/storybook/iframe.html?id=temel-character--belge&viewMode=docs&globals=theme:light`,{waitUntil:'load'}); await p.waitForTimeout(2200);
  for(const m of ['listen','hello','breathe','speak']){
    await p.getByRole('button',{name:m,exact:true}).first().click(); await p.waitForTimeout(400);
    const L=await p.evaluate(()=>[...document.querySelectorAll('a')].filter(a=>/SVG/.test(a.innerText)).slice(0,2).map(a=>[a.innerText.replace(/\n/g,' '),a.href]));
    for(const [n,h] of L){ const t=await p.evaluate(async h=>await (await fetch(h)).text(),h); writeFileSync(`${OUT}_art/tofy-${m}-${/Duran/.test(n)?'duran':'canli'}.svg`,t); console.log(m,n,h.split('/').slice(-3).join('/'),t.length); }
  }
  // pozlar
  const P=await p.evaluate(()=>[...document.querySelectorAll('.ds-character-stage__still svg, .ds-art svg')].map(s=>s.outerHTML.length)); console.log('svg sayisi',P.length,P.slice(0,40).join(','));
} finally { await b.close(); }
