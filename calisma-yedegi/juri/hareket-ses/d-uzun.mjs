// Uzun yol: bugünkü `place` (240 settle) ve denenen `slide` eğrisi (320 flow), aynı karelerde
import { open, ready, story, DIR } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
import { execFileSync } from 'node:child_process'
const { browser, context } = await open()
const { page, speed } = await slowPage(context)
const at = [0, 30, 60, 90, 120, 160, 200, 250, 320, 400]
const out = []
for (const [tag, css] of [['bugun', ''], ['oneri', '.ds-root, .ds-scope{--ds-motion-place:320ms cubic-bezier(.45,0,.2,1)!important}']]) {
  await ready(page, story('spell-row--default')); if (css) await page.addStyleTag({ content: css }); await page.waitForTimeout(300)
  const n = await page.locator('#storybook-root button').count()
  let r = await film(page, speed, { k: 12, name: `uzun-harf-${tag}`, cols: 10, w: 124, clip: { x: 40, y: 110, width: 310, height: 170 }, at, action: () => page.locator('#storybook-root button').nth(n - 1).click() }); out.push(`uzun-harf-${tag}.png`)
  await ready(page, story('process-frames--ordering')); if (css) await page.addStyleTag({ content: css }); await page.waitForTimeout(300)
  r = await film(page, speed, { k: 12, name: `uzun-kare-${tag}`, cols: 10, w: 124, clip: { x: 0, y: 0, width: 390, height: 360 }, at, action: () => page.getByRole('button', { name: /Move later/ }).first().click() }); out.push(`uzun-kare-${tag}.png`)
}
await browser.close()
execFileSync('python3', ['tabaka.py', 'deneme-uzun-yol.png', '1', '1270', out[0], out[2], out[1], out[3]], { cwd: DIR, stdio: 'inherit' })
