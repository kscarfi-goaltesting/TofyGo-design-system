import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs'
export const TABAN='http://127.0.0.1:6052/TofyGo-design-system'
export const D='/tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin'
export async function ac(){ return chromium.launch({ executablePath:'/opt/pw-browsers/chromium', args:['--no-sandbox'] }) }
export function url(id, g={}){ const gl=Object.entries(g).map(([k,v])=>`${k}:${v}`).join(';'); return `${TABAN}/storybook/iframe.html?id=${id}&viewMode=story${gl?`&globals=${gl}`:''}` }
export async function git(p, id, g={}){ await p.goto(url(id,g),{waitUntil:'load'}); await p.waitForFunction(()=>{const r=document.querySelector('#storybook-root'); return r && r.children.length>0 && !document.body.classList.contains('sb-show-preparing-story')},null,{timeout:20000}).catch(()=>{}); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(500) }
export async function sayfa(b,w,h,o={}){ const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,locale:'tr-TR',...o}); return c.newPage() }
export async function tik(p, loc, o={}){ if(typeof loc==='string') loc=p.getByText(loc,{exact:o.exact??false}).first(); await loc.scrollIntoViewIfNeeded({timeout:4000}); const r=await loc.boundingBox(); if(!r) throw new Error('kutu yok'); await p.mouse.move(r.x+r.width/2,r.y+r.height/2); await p.mouse.down(); await p.waitForTimeout(o.bas??40); await p.mouse.up(); return r }
export const metin=async(p,s='#storybook-root',n=1500)=>(await p.locator(s).innerText()).replace(/\n+/g,' | ').slice(0,n)
import fs from 'node:fs'
export async function kayit(p){ const c=await p.context().newCDPSession(p); const k=[]; c.on('Page.screencastFrame',async f=>{ k.push({t:f.metadata.timestamp,d:f.data}); await c.send('Page.screencastFrameAck',{sessionId:f.sessionId}).catch(()=>{}) }); await c.send('Page.startScreencast',{format:'png',everyNthFrame:1}); return { async dur(){ await c.send('Page.stopScreencast').catch(()=>{}); return k } } }
export function kareYaz(k,on,sec){ const t0=k[0]?.t??0; const o=[]; for(const [i,x] of k.entries()){ const ms=Math.round((x.t-t0)*1000); o.push(ms); if(!sec||sec.includes(i)) fs.writeFileSync(`${D}/${on}-${String(i).padStart(3,'0')}.png`,Buffer.from(x.d,'base64')) } return o }
export async function args(p,id,u){ await p.evaluate(([id,u])=>window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs',{storyId:id,updatedArgs:u}),[id,u]); await p.waitForTimeout(700) }
