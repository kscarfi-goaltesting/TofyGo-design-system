// DENEME: "Open it" denince pasaport elden çıkar, büyür, kapağı açılır
import { open, DIR } from './ortak.mjs'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
const b64 = (f) => 'data:image/png;base64,' + fs.readFileSync(`${DIR}/${f}`).toString('base64')
const { browser, context } = await open({ viewport: { width: 390, height: 844 } })
const page = await context.newPage()
const paw = '<svg viewBox="0 0 480 384" style="width:170px;fill:#FFF4E0"><path d="M240 167c96 0 160 58 160 122 0 48-36 73-84 73-28 0-48-12-76-12s-48 12-76 12c-48 0-84-25-84-73 0-64 64-122 160-122z"/><g transform="rotate(-24 76 152)"><ellipse cx="76" cy="152" rx="46" ry="54"/></g><g transform="rotate(-6 182 78)"><ellipse cx="182" cy="78" rx="44" ry="58"/></g><g transform="rotate(6 298 78)"><ellipse cx="298" cy="78" rx="44" ry="58"/></g><g transform="rotate(24 404 152)"><ellipse cx="404" cy="152" rx="46" ry="54"/></g></svg>'
await page.setContent(`<style>*{margin:0}body{width:390px;height:844px;overflow:hidden;perspective:1400px;position:relative}img{position:absolute;inset:0;width:390px;height:844px}
#book{position:absolute;inset:0;transform-style:preserve-3d;transform-origin:0 0}#page{position:absolute;inset:0;overflow:hidden;border-radius:0 28px 28px 0;background:#F7F5FF}#cover{position:absolute;inset:0;background:#8350DA;border-radius:6px 28px 28px 6px;transform-origin:0 50%;display:grid;place-items:center;backface-visibility:hidden}</style>
<img src="${b64('_p-kars.png')}"><div id="book"><div id="page"><img src="${b64('_p-nereye.png')}"></div><div id="cover">${paw}</div></div>`)
await page.evaluate(() => {
  const flow = 'cubic-bezier(.45,0,.2,1)', lift = 'cubic-bezier(.3,0,.2,1)'
  const s = 0.262, sy = 0.133, cx = 257, cy = 594 // elindeki pasaport: 102 × 112, -8 derece
  const at = (x, y, w, h, r) => `translate(${x}px,${y}px) rotate(${r}deg) scale(${w / 390},${h / 844}) translate(-195px,-422px)`
  const book = document.querySelector('#book'), cover = document.querySelector('#cover')
  window.__an = [
    book.animate([{ opacity: 0, transform: at(cx, cy, 102, 112, -8), offset: 0 }, { opacity: 1, transform: at(cx, cy, 102, 112, -8), offset: 0.08, easing: lift }, { opacity: 1, transform: at(cx, cy - 10, 108, 119, -8), offset: 0.25, easing: flow }, { opacity: 1, transform: at(195, 422, 390, 844, 0), offset: 1 }], { duration: 480, fill: 'both' }),
    cover.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-100deg)' }], { duration: 400, delay: 360, easing: flow, fill: 'both' }),
  ]
  window.__an.forEach((a) => a.pause())
})
const at = [0, 60, 120, 200, 260, 320, 380, 440, 500, 560, 640, 760]; const fl = []
for (const t of at) { await page.evaluate((t) => window.__an.forEach((a) => { a.currentTime = t }), t); const f = `${DIR}/_dp-${t}.png`; await page.screenshot({ path: f }); fl.push(f) }
await browser.close()
execFileSync('python3', ['tabaka.py', 'deneme-pasaport.png', '12', '102', ...fl], { cwd: DIR, stdio: 'inherit' })
