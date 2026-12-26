import { open, ready, story, over } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
import { execFileSync } from 'node:child_process'
const kit = process.argv[2]; const want = process.argv.slice(3)
const { browser, context } = await open({ viewport: { width: 390, height: 844 } })
const { page, speed } = await slowPage(context)
const names = []
const F = async (name, k, at, action, clip) => { const n = `${name}-${kit}`; const r = await film(page, speed, { k, name: n, cols: 8, w: 154, clip, at, action }); console.log(name, r.map((x) => x.t).join(',')); names.push(n) }
const B = (re) => page.getByRole('button', { name: re }).first()
const S = {
  match: async () => { await ready(page, story('match-pair--default', 'theme:light', kit)); await B(/^key/).click(); await page.waitForTimeout(400); await F('oyun-esles', 8, [0, 40, 80, 130, 190, 260, 380, 600], () => page.getByRole('button', { name: /key/ }).nth(1).click(), { x: 0, y: 0, width: 390, height: 520 }) },
  matchno: async () => { await ready(page, story('match-pair--default', 'theme:light', kit)); await B(/^key/).click(); await page.waitForTimeout(400); await F('oyun-eslesmez', 8, [0, 60, 130, 250, 450, 700, 1000, 1400], () => page.getByRole('button', { name: /bread/ }).nth(1).click(), { x: 0, y: 0, width: 390, height: 520 }) },
  spell: async () => { await ready(page, story('spell-row--default', 'theme:light', kit)); await F('oyun-harf', 8, [0, 40, 80, 130, 190, 260, 340, 460], () => page.getByRole('button', { name: /^b/i }).last().click(), { x: 0, y: 0, width: 390, height: 300 }) },
  hidden: async () => { await ready(page, story('hidden-object--default', 'theme:light', kit)); const b = await page.evaluate(() => [...document.querySelectorAll('#storybook-root button')].map((x) => (x.ariaLabel || x.innerText).slice(0, 30)).join('|')); console.log(b); await F('oyun-gizli', 6, [0, 80, 160, 300, 500, 800, 1200, 1700], () => page.locator('#storybook-root button').first().click(), { x: 0, y: 0, width: 390, height: 560 }) },
  memory: async () => { await ready(page, story('memory-tile--game', 'theme:light', kit)); await F('oyun-hafiza', 8, [0, 60, 120, 180, 240, 300, 380, 500], () => page.locator('#storybook-root button').first().click(), { x: 0, y: 0, width: 390, height: 520 }) },
  skill: async () => { await ready(page, story('skill-progress--filling', 'theme:light', kit)); await F('beceri-dolar', 8, [0, 60, 120, 180, 220, 280, 360, 520], () => page.locator('#storybook-root button').first().click(), { x: 0, y: 0, width: 390, height: 360 }) },
  ink: async () => { await ready(page, story('ink-counter--growing', 'theme:light', kit)); await F('murekkep', 8, [0, 60, 120, 180, 240, 300, 400, 600], () => page.locator('#storybook-root button').first().click(), { x: 0, y: 0, width: 390, height: 220 }) },
  stamp: async () => { await ready(page, story('passport-page--new-stamp', 'theme:light', kit)); console.log(await page.evaluate(() => [...document.querySelectorAll('#storybook-root button')].map((x) => (x.ariaLabel || x.innerText).slice(0, 30)).join('|'))) },
}
for (const s of want) { if (over()) { console.log('SURE', s); continue } try { await S[s]() } catch (e) { console.log(s, 'HATA', String(e).slice(0, 200)); await speed(1).catch(() => {}) } }
await browser.close()
if (names.length) execFileSync('python3', ['-c', `
from PIL import Image
D='/tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/'
ims=[Image.open(D+n+'.png') for n in ${JSON.stringify(names)}]
W=max(i.size[0] for i in ims); H=sum(i.size[1]+6 for i in ims)
S=Image.new('RGB',(W,H),(30,60,60)); y=0
for i in ims: S.paste(i,(0,y)); y+=i.size[1]+6
S.save(D+'oyun-${want[0]}-${kit}.png'); print(S.size)
`], { stdio: 'inherit' })
