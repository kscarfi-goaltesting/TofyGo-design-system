// Hikâyelerin etkileşimli öğelerini ve görüntüsünü tek tabakada topla
import { open, ready, story, DIR, over } from './ortak.mjs'
import { execFileSync } from 'node:child_process'
const [,, kit, name, w, h, cols, thumb, ...ids] = process.argv
const { browser, context } = await open({ viewport: { width: +w, height: +h } })
const page = await context.newPage()
const files = []
for (const raw of ids) {
  if (over()) { console.log('SURE', raw); continue }
  const [id, g = 'theme:light'] = raw.split('@@')
  try {
    await ready(page, story(id, g, kit)); await page.waitForTimeout(500)
    const f = `${DIR}/_n-${files.length}.png`
    await page.screenshot({ path: f }); files.push(f)
    console.log('#', files.length, id, await page.evaluate(() => [...document.querySelectorAll('#storybook-root button, #storybook-root a, #storybook-root input, #storybook-root textarea, #storybook-root [role=button]')].slice(0, 14).map((b) => b.tagName.toLowerCase() + ':' + (b.innerText || b.getAttribute('aria-label') || b.placeholder || b.value || '').replace(/\n/g, ' ').slice(0, 24) + (b.disabled || b.getAttribute('aria-disabled') === 'true' ? '*' : '')).join(' | ')))
  } catch (e) { console.log('HATA', id, String(e).slice(0, 120)) }
}
execFileSync('python3', [`${DIR}/tabaka.py`, `${DIR}/${name}.png`, cols, thumb, ...files]); execFileSync('rm', files)
await browser.close()
