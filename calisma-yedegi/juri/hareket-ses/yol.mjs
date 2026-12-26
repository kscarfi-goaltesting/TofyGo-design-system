// Uzun yol giden parçanın her karedeki yeri (gerçek hız)
import { open, ready, story, DIR } from './ortak.mjs'
const { browser, context } = await open()
const page = await context.newPage()
await page.addInitScript(() => {
  window.__track = (pick, ms) => new Promise((res) => {
    const t0 = performance.now(); const log = []
    const f = (now) => { const e = pick(); if (e) { const r = e.getBoundingClientRect(); log.push([Math.round(performance.now() - t0), Math.round(r.left), Math.round(r.top)]) } else log.push([Math.round(performance.now() - t0), null, null]); if (performance.now() - t0 < ms) requestAnimationFrame(f); else res(log) }
    requestAnimationFrame(f)
  })
})
for (const kit of ['storybook', 'native']) {
  await ready(page, story('spell-row--default', 'theme:light', kit))
  const info = await page.evaluate(() => [...document.querySelectorAll('#storybook-root button')].map((b, i) => i + ':' + b.innerText.trim().slice(0, 6) + (b.getAttribute('aria-disabled') === 'true' || b.disabled ? '*' : '')).join(' '))
  console.log(kit, info)
  const n = await page.locator('#storybook-root button').count()
  // son buton "b"; yerleşince ilk boş yuvadaki harfi izle: metni b olan görünür öğe
  const p = page.evaluate(() => window.__track(() => [...document.querySelectorAll('#storybook-root button')].find((b) => b.innerText.trim() === 'b'), 520))
  await page.locator('#storybook-root button').nth(n - 1).click()
  const log = (await p).filter((x) => x[1] != null)
  const s = log.findIndex((x, i) => i && (x[1] !== log[i - 1][1] || x[2] !== log[i - 1][2]))
  console.log('  harf b:', JSON.stringify(log.slice(Math.max(0, s - 1), s + 16)))
  // sıralama
  await ready(page, story('process-frames--ordering', 'theme:light', kit))
  const p2 = page.evaluate(() => { const li = [...document.querySelectorAll('#storybook-root img')][0]; return window.__track(() => li, 520) })
  await page.getByRole('button', { name: /Move later/ }).first().click()
  const l2 = await p2; const s2 = l2.findIndex((x, i) => i && x[2] !== l2[i - 1][2])
  console.log('  kare 1:', JSON.stringify(l2.slice(Math.max(0, s2 - 1), s2 + 16).map((x) => [x[0], x[2]])))
}
// kelimeyi bitir (web)
await ready(page, story('spell-row--default'))
const n = await page.locator('#storybook-root button').count()
for (const i of [n - 1, n - 4, n - 2, n - 5, n - 3]) { await page.locator('#storybook-root button').nth(i).click(); await page.waitForTimeout(320) }
await page.waitForTimeout(900); await page.screenshot({ path: `${DIR}/harf-son.png`, clip: { x: 0, y: 0, width: 390, height: 420 } })
await browser.close()
