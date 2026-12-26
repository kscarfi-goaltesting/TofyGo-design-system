import { open, ready, story, over } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const kit = process.argv[2] || 'storybook'
const { browser, context } = await open({ viewport: { width: 390, height: 844 } })
const { page, speed } = await slowPage(context)
const at = [0, 40, 80, 120, 170, 230, 300, 400]
const S = [
  ['popover--default', { x: 0, y: 0, width: 390, height: 260 }],
  ['dropdown-menu--default', { x: 0, y: 0, width: 390, height: 844 }],
  ['coach-mark--default', { x: 0, y: 0, width: 390, height: 500 }],
  ['toast--live', { x: 0, y: 0, width: 390, height: 844 }],
]
const names = []
for (const [id, clip] of S) {
  if (over()) { console.log('SURE', id); continue }
  await ready(page, story(id, 'theme:light', kit))
  const t = page.locator('#storybook-root button').first()
  const n = `k-${id.split('--')[0]}-${kit}`
  const r = await film(page, speed, { k: 9, name: n, cols: 8, w: 154, clip, at, action: () => t.click(), extra: () => document.getAnimations().map((a) => (a.transitionProperty || a.animationName || 'waapi') + ':' + Math.round(a.effect.getTiming().duration)).slice(0, 8).join(' ') })
  console.log(id, r[1].x); names.push(n)
}
await browser.close()
import { execFileSync } from 'node:child_process'
execFileSync('python3', ['-c', `
from PIL import Image
D='/tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/'
ims=[Image.open(D+n+'.png') for n in ${JSON.stringify(names)}]
W=max(i.size[0] for i in ims); H=sum(i.size[1]+6 for i in ims)
S=Image.new('RGB',(W,H),(30,60,60)); y=0
for i in ims: S.paste(i,(0,y)); y+=i.size[1]+6
S.save(D+'katman-${kit}.png'); print(S.size)
`], { stdio: 'inherit' })
