// genis.mjs ad kit w h cols thumb id@@globals ...  (bekleme 1800 ms)
import { open, ready, story, DIR, over } from './ortak.mjs'
import { execFileSync } from 'node:child_process'
const [,, name, kit, w, h, cols, thumb, ...ids] = process.argv
const { browser, context } = await open({ viewport: { width: +w, height: +h } }); const page = await context.newPage(); const fs = []
for (const s of ids) { if (over()) { console.log('SURE', s); break } const [id, g = 'theme:light'] = s.split('@@'); try { await ready(page, story(id, g, kit)); await page.waitForTimeout(2600); const f = `${DIR}/_g-${fs.length}.png`; await page.screenshot({ path: f }); fs.push(f); const o = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (o > 0) console.log(id, g, 'yatay taşma', o) } catch (e) { console.log(id, String(e).slice(0, 90)) } }
await browser.close(); execFileSync('python3', ['tabaka.py', `${name}.png`, cols, thumb, ...fs], { cwd: DIR, stdio: 'inherit' })
