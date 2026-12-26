// Açılan katman: ilk kare ile son kare arasında nereden geldi; ortasında Escape: konum/opaklık sıçraması
import { open, ready, story, over } from './ortak.mjs'
import { slowPage } from './film.mjs'
const kit = process.argv[2] || 'storybook'
const list = process.argv.slice(3)
const { browser, context } = await open({ viewport: { width: 820, height: 1000 } })
const { page, speed } = await slowPage(context)
const watch = () => {
  window.__w = (ms, K) => new Promise((res) => {
    const t0 = window.__vnow(); const log = []
    const f = () => {
      const t = window.__vnow() - t0
      // yeni gelen en büyük katman: role ya da sabit konumlu
      const c = [...document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu],[role=listbox],[role=tooltip],[data-overlay]')].filter((e) => e.getClientRects().length && !e.closest('#storybook-docs'))
      const e = c.at(-1)
      if (e) {
        let n = e, chain = []
        while (n && n !== document.body) { const s = getComputedStyle(n); chain.push([s.transform, s.opacity, s.scale, s.translate, s.transformOrigin]); n = n.parentElement }
        const r = e.getBoundingClientRect()
        const op = chain.reduce((a, x) => a * +x[1], 1)
        log.push([Math.round(t), +r.left.toFixed(1), +r.top.toFixed(1), +r.width.toFixed(1), +r.height.toFixed(1), +op.toFixed(3)])
      } else log.push([Math.round(t), null])
      if (t < ms) requestAnimationFrame(f); else res(log)
    }
    requestAnimationFrame(f)
  })
}
await page.addInitScript(watch)
for (const raw of list) {
  if (over()) { console.log('SURE', raw); continue }
  const [id, sel, how] = raw.split('@@')
  try {
    await ready(page, story(id, 'theme:light', kit))
    const t = sel ? page.locator(sel).first() : page.locator('#storybook-root button').first()
    const b = await t.boundingBox()
    const act = async () => { if (how === 'hover') await t.hover(); else if (how === 'right') await t.click({ button: 'right' }); else if (how === 'focus') await t.focus(); else await t.click() }
    const off = async () => { if (how === 'hover') await page.mouse.move(2, 2); else await page.keyboard.press('Escape') }
    // 1) tam açılış
    await speed(4)
    let p = page.evaluate(() => window.__w(520)); await act(); let log = await p
    const seen = log.filter((x) => x[1] != null)
    const a = seen[0], z = seen.at(-1)
    console.log('##', kit, id, 'tetik', b && [b.x, b.y, b.width, b.height].map(Math.round).join(','))
    if (!a) { console.log('   katman görülmedi'); await speed(1); continue }
    console.log('   açılış ilk', JSON.stringify(a), 'son', JSON.stringify(z), 'bitiş ms', seen.findLast((x, i) => i && (Math.abs(x[1] - seen[i - 1][1]) + Math.abs(x[2] - seen[i - 1][2]) + Math.abs(x[3] - seen[i - 1][3]) + Math.abs(x[5] - seen[i - 1][5])) > 0.01)?.[0])
    // 2) tam kapanış
    p = page.evaluate(() => window.__w(420)); await off(); log = await p
    const s2 = log.filter((x) => x[1] != null)
    console.log('   kapanış son görülen', JSON.stringify(s2.at(-1)), 'kaybolma', log.find((x) => x[1] == null)?.[0])
    await speed(1); await page.waitForTimeout(300)
    // 3) yarıda ters çevir: açılışın ~90. ms'sinde kapat
    await speed(10)
    p = page.evaluate(() => window.__w(420)); await act()
    await page.waitForFunction(() => { const c = [...document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu],[role=listbox],[role=tooltip]')].filter((e) => e.getClientRects().length); return c.length > 0 })
    await page.waitForTimeout(700); await off(); log = await p
    const s3 = log.filter((x) => x[1] != null)
    let worst = 0, at = 0, wo = 0
    for (let i = 1; i < s3.length; i++) { const dt = Math.max(1, s3[i][0] - s3[i - 1][0]); const d = Math.abs(s3[i][2] - s3[i - 1][2]) + Math.abs(s3[i][1] - s3[i - 1][1]); const o = Math.abs(s3[i][5] - s3[i - 1][5]); if (d / dt > worst) { worst = d / dt; at = s3[i][0] } if (o / dt > wo) wo = o / dt }
    const peak = Math.max(...s3.map((x) => x[5]))
    console.log('   yarıda: tepe opaklık', peak, 'en hızlı', worst.toFixed(2), 'px/ms @', at, 'opaklık hızı', wo.toFixed(4), '/ms; son', JSON.stringify(s3.at(-1)), 'kaybolma', log.filter((x) => x[1] == null && x[0] > s3[0][0])[0]?.[0])
    await speed(1)
  } catch (e) { console.log(id, 'HATA', String(e).slice(0, 160)); await speed(1).catch(() => {}) }
}
await browser.close()
