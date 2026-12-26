// DENEME: "Open Tokyo" denince noktalı damga yeri şehir resmine büyür
import { open, ready, story, DIR } from './ortak.mjs'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
const { browser, context } = await open({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
const page = await context.newPage()
await ready(page, story('ekranlar-pasaport--default')); await page.waitForTimeout(900); await page.screenshot({ path: `${DIR}/_t-once.png` })
await page.getByRole('button', { name: /Open Tokyo/ }).click(); await page.waitForTimeout(1200); await page.screenshot({ path: `${DIR}/_t-sonra.png` })
await page.locator('.ds-picture__art').first().screenshot({ path: `${DIR}/_t-resim.png` })
await page.addStyleTag({ content: '.ds-picture__art{opacity:0!important}' }); await page.waitForTimeout(80); await page.screenshot({ path: `${DIR}/_t-sonra-bos.png` })
const b64 = (f) => 'data:image/png;base64,' + fs.readFileSync(`${DIR}/${f}`).toString('base64')
await page.setContent(`<style>*{margin:0}body{width:390px;height:844px;overflow:hidden;position:relative}img{position:absolute}.f{inset:0;width:390px;height:844px}</style><img class="f" src="${b64('_t-once.png')}"><div id="o" style="position:absolute;left:0;top:0;width:390px;height:748px;background:#F7F5FF"></div><img class="f" id="n" src="${b64('_t-sonra-bos.png')}"><img id="p" src="${b64('_t-resim.png')}" style="left:24px;top:88px;width:342px;height:192px;border-radius:24px">`)
await page.evaluate(() => {
  const flow = 'cubic-bezier(.45,0,.2,1)', lift = 'cubic-bezier(.3,0,.2,1)'
  const dx = 289.5 - 195, dy = 497.5 - 184
  window.__an = [document.querySelector('#o').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 80, easing: lift, fill: 'both' }), document.querySelector('#n').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, delay: 180, easing: lift, fill: 'both' }),
    document.querySelector('#p').animate([{ transform: `translate(${dx}px,${dy}px) scale(.42)` }, { transform: 'none' }], { duration: 360, delay: 60, easing: flow, fill: 'both' }),
    document.querySelector('#p').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 80, easing: lift, fill: 'both' })]
  window.__an.forEach((a) => a.pause())
})
const fl = []; for (const t of [0, 40, 80, 130, 180, 230, 290, 350, 430]) { await page.evaluate((t) => window.__an.forEach((a) => { a.currentTime = t }), t); const f = `${DIR}/_dt-${t}.png`; await page.screenshot({ path: f }); fl.push(f) }
await browser.close(); execFileSync('python3', ['tabaka.py', 'deneme-tokyo.png', '9', '136', ...fl], { cwd: DIR, stdio: 'inherit' })
