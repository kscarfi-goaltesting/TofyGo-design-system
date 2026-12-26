// Bir eylemden sonra her karede yerleri okur; kaç px, kaç ms, en büyük tek kare adımı
import { open, ready, story, DIR, over } from './ortak.mjs'
export const recorder = () => {
  window.__rec = async (ms = 1100) => {
    const root = document.body
    const pick = () => [...root.querySelectorAll('button, input, textarea, label, p, h1, h2, h3, h4, li, tr, a, [role=button], [role=alert], [role=status], legend, img, svg')].filter((e) => !e.closest('[aria-hidden=true]') && e.getClientRects().length)
    const base = new Map(pick().map((e) => [e, e.getBoundingClientRect()]))
    const tr = new Map(); const t0 = performance.now(); let frames = 0
    window.__recStarted = true
    return await new Promise((res) => {
      const f = () => {
        frames++
        for (const [e, b] of base) { if (!e.isConnected) continue; const r = e.getBoundingClientRect(); if (!r.width && !r.height) continue; const a = tr.get(e) || []; a.push([performance.now() - t0, r.top, r.left]); tr.set(e, a) }
        if (performance.now() - t0 < ms) return requestAnimationFrame(f)
        const out = []
        for (const [e, a] of tr) {
          const y0 = base.get(e).top, x0 = base.get(e).left
          let maxStep = 0, prev = y0, start = null, end = null, over = 0, maxX = 0
          for (const [t, y, x] of a) { const s = Math.abs(y - prev); if (s > 0.3) { start ??= t; end = t } maxStep = Math.max(maxStep, s); prev = y; maxX = Math.max(maxX, Math.abs(x - x0)); over = Math.max(over, Math.abs(y - y0)) }
          const total = a.at(-1)[1] - y0
          if (over > 1.5 || maxX > 1.5) out.push({ el: e.tagName.toLowerCase() + ':' + (e.innerText || e.getAttribute('aria-label') || e.name || e.className?.baseVal || e.className || '').replace(/\n/g, ' ').slice(0, 26), toplam: +total.toFixed(1), enAdim: +maxStep.toFixed(1), tepe: +over.toFixed(1), yatay: +maxX.toFixed(1), ms: start == null ? '-' : Math.round(start) + '..' + Math.round(end) })
        }
        res({ frames, out })
      }
      requestAnimationFrame(f)
    })
  }
}
export async function step(page, label, act, ms = 1100) {
  const p = page.evaluate((ms) => window.__rec(ms), ms)
  await page.waitForFunction(() => window.__recStarted); await page.evaluate(() => { window.__recStarted = false })
  await act()
  const r = await p
  console.log('  >', label, `(${r.frames} kare)`)
  for (const o of r.out.slice(0, 9)) console.log('     ', JSON.stringify(o))
  if (!r.out.length) console.log('      yer değiştiren yok')
  return r
}
if (process.argv[1].endsWith('zipla.mjs')) {
  const kit = process.argv[2] || 'storybook'
  const only = process.argv.slice(3)
  const { browser, context } = await open()
  const page = await context.newPage(); await page.addInitScript(recorder)
  const B = (n) => page.getByRole('button', { name: n, exact: true }).first()
  const S = {
    'text-field--checking': async () => {
      await step(page, 'hata gelir', () => B('Check').click())
      await step(page, 'düzelir', async () => { await page.locator('#storybook-root input').first().fill('ada@example.com'); await B('Check').click() })
    },
    'textarea--checking': async () => {
      await step(page, 'hata gelir', () => B('Check').click())
      await step(page, 'düzelir', async () => { await page.locator('#storybook-root textarea').first().fill('I saw a tower. It was red.'); await B('Check').click() })
    },
    'fieldset--checking': async () => {
      await step(page, 'hata gelir', () => B('Continue').click())
      await step(page, 'düzelir', async () => { await page.locator('#storybook-root input').first().fill('ada@example.com'); await B('Continue').click() })
    },
    'field-message--checking': async () => {
      await step(page, 'hata gelir', () => B('Save').click())
      await step(page, 'düzelir', async () => { await page.getByText('Rocket').first().click() })
    },
    'error-summary--fixing': async () => {
      await step(page, 'hata gelir', () => B('Save').click())
      await step(page, 'biri düzelir', async () => { await page.locator('#storybook-root input').first().fill('Blue Whales'); await page.keyboard.press('Tab') })
      await step(page, 'ikisi düzelir', async () => { await page.locator('#storybook-root input').nth(1).fill('Mr Kaya'); await page.keyboard.press('Tab') })
    },
    'form--default': async () => {
      await step(page, 'hata gelir', () => B('Save the class').click())
      await step(page, 'ad düzelir', async () => { await page.locator('#storybook-root input').first().fill('Blue Whales'); await page.keyboard.press('Tab') })
    },
  }
  for (const id of (only.length ? only : Object.keys(S))) {
    if (over()) { console.log('SURE', id); continue }
    console.log('##', kit, id)
    try { await ready(page, story(id, 'theme:light', kit)); await S[id]() } catch (e) { console.log('   HATA', String(e).slice(0, 200)) }
  }
  await browser.close()
}
