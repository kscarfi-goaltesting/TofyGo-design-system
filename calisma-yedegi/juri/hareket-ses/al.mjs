// Denemeler için parçalar: pati yolu, sahneler (metin ve Tofy ayrı katman)
import { open, ready, story, DIR } from './ortak.mjs'
import fs from 'node:fs'
const { browser, context } = await open({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
const page = await context.newPage()
await ready(page, story('ekranlar-gun-sonu--default')); await page.waitForTimeout(500)
fs.writeFileSync(`${DIR}/_pati.svg.txt`, await page.evaluate(() => document.querySelector('.ds-surface__emblem svg').outerHTML))
await page.screenshot({ path: `${DIR}/_p-gun.png` })
await page.getByRole('button', { name: 'Finish the day' }).click(); await page.waitForTimeout(1000)
await page.screenshot({ path: `${DIR}/_p-gece.png` })
await page.addStyleTag({ content: '.ds-character-stage,.ds-heading,.ds-text,.ds-button{opacity:0!important}' }); await page.waitForTimeout(100); await page.screenshot({ path: `${DIR}/_p-gece-bos.png` })
// açılış ve ilk ekran
await ready(page, story('app-opening--waiting').replace('--waiting', '--default')); await page.waitForTimeout(1900); await page.screenshot({ path: `${DIR}/_p-acilis.png` })
fs.writeFileSync(`${DIR}/_acilis.html.txt`, await page.evaluate(() => { const e = document.querySelector('.ds-app-opening'); const l = [...e.querySelectorAll('*')].slice(0, 30).map((x) => { const r = x.getBoundingClientRect(); return `${(x.className?.baseVal ?? x.className ?? '').toString().slice(0, 40)} ${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)} ${getComputedStyle(x).fill}` }).join('\n'); return l }))
await browser.close()
console.log(fs.readFileSync(`${DIR}/_pati.svg.txt`, 'utf8').slice(0, 1800)); console.log(fs.readFileSync(`${DIR}/_acilis.html.txt`, 'utf8').slice(0, 1500))
