// Ekran değişimi tek karede mi? Gerçek hızda CDP screencast kareleri: her karenin ortalama rengi
import { open, story, DIR, ready } from './ortak.mjs'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
const { browser, context } = await open()
const page = await context.newPage()
const cdp = await context.newCDPSession(page)
let frames = []
cdp.on('Page.screencastFrame', async (f) => { frames.push([f.metadata.timestamp * 1000, f.data]); await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}) })
const run = async (name, prep, act, ms) => {
  await prep(); frames = []
  await cdp.send('Page.startScreencast', { format: 'png', everyNthFrame: 1 })
  const t0 = Date.now(); await act(); await page.waitForTimeout(ms); await cdp.send('Page.stopScreencast')
  const dir = `${DIR}/_c-${name}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir)
  frames.forEach(([t, d], i) => fs.writeFileSync(`${dir}/${String(i).padStart(3, '0')}_${Math.round(t - t0)}.png`, Buffer.from(d, 'base64')))
  console.log(name, frames.length, 'kare'); console.log(execFileSync('python3', [`${DIR}/ortalama.py`, dir]).toString())
}
const which = process.argv.slice(2)
if (which.includes('acilis')) await run('acilis', async () => { await page.goto('about:blank') }, () => page.goto(story('app-opening--ended')), 2600)
if (which.includes('gunsonu')) await run('gunsonu', async () => { await ready(page, story('ekranlar-gun-sonu--default')); await page.waitForTimeout(600) }, () => page.getByRole('button', { name: 'Finish the day' }).click(), 900)
if (which.includes('sehir')) await run('sehir', async () => { await ready(page, story('ekranlar-pasaport--default')); await page.waitForTimeout(600) }, () => page.getByRole('button', { name: /Open Tokyo/ }).click(), 900)
if (which.includes('karsilama')) await run('karsilama', async () => { await ready(page, story('ekranlar-karsilama--default')); await page.waitForTimeout(600) }, () => page.getByRole('button', { name: 'Open it' }).click(), 900)
await browser.close()
