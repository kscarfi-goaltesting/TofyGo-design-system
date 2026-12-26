import { open, ready, story, over } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
import { execFileSync } from 'node:child_process'
const kit = process.argv[2] || 'storybook'
const { browser, context } = await open({ viewport: { width: 820, height: 700 } })
const { page, speed } = await slowPage(context)
const at = [0, 30, 60, 100, 150, 210, 300]
const S = [
  ['popover--default', { x: 0, y: 0, width: 480, height: 260 }],
  ['dropdown-menu--default', { x: 0, y: 0, width: 480, height: 340 }],
  ['date-picker--default', { x: 0, y: 0, width: 480, height: 520 }, '#storybook-root button'],
]
const names = []
for (const [id, clip, sel] of S) {
  if (over()) { console.log('SURE', id); continue }
  await ready(page, story(id, 'theme:light', kit))
  const t = page.locator(sel || '#storybook-root button').first()
  const n = `k2-${id.split('--')[0]}-${kit}`
  const r = await film(page, speed, { k: 9, name: n, cols: 7, w: 176, clip, at, action: () => t.click(), extra: () => [...document.getAnimations()].map((a) => (a.transitionProperty || a.animationName || 'waapi') + ':' + Math.round(a.effect.getTiming().duration)).slice(0, 8).join(' ') })
  console.log(id, r[1].x); names.push(n)
}
await browser.close()
execFileSync('python3', ['-c', `
from PIL import Image
D='/tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/'
ims=[Image.open(D+n+'.png') for n in ${JSON.stringify(names)}]
W=max(i.size[0] for i in ims); H=sum(i.size[1]+6 for i in ims)
S=Image.new('RGB',(W,H),(30,60,60)); y=0
for i in ims: S.paste(i,(0,y)); y+=i.size[1]+6
S.save(D+'katman2-${kit}.png'); print(S.size)
`], { stdio: 'inherit' })
