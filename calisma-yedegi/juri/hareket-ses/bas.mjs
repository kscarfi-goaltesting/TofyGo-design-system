// Basma ve bırakma: her karede ölçek/öteleme/zemin, ayrıca getAnimations süresi ve eğrisi
import { open, ready, story, DIR, over } from './ortak.mjs'
import fs from 'node:fs'
const kit = process.argv[2] || 'storybook'
const list = process.argv.slice(3)
const { browser, context } = await open()
const page = await context.newPage()
const out = []
for (const item of list) {
  if (over()) { console.log('SURE BITTI, kalan:', item); continue }
  const [id, sel] = item.split('@@')
  try {
    await ready(page, story(id, 'theme:light', kit))
    const root = page.locator('#storybook-root')
    const target = sel ? page.locator(sel).first() : root.locator('button, [role=button], a[href], [role=radio], [role=checkbox], [role=switch], input, label').first()
    const box = await target.boundingBox()
    if (!box) { console.log(id, 'KUTU YOK'); continue }
    await page.evaluate(([x, y]) => {
      const el0 = document.elementFromPoint(x, y)
      // dokunulan öğe ve atalarını (kökten önce) ve torunlarını izle
      const set = []
      let n = el0
      while (n && n.id !== 'storybook-root' && n !== document.body) { set.push(n); n = n.parentElement }
      const outer = set.length ? set[Math.min(set.length - 1, 6)] : el0
      for (const d of el0.querySelectorAll('*')) set.push(d)
      window.__set = set.slice(0, 60)
      window.__log = []
      window.__run = true
      window.__marks = {}
      const read = (t) => {
        const row = []
        window.__set.forEach((e, i) => {
          const c = getComputedStyle(e)
          row.push([c.transform, c.scale, c.translate, c.rotate, c.opacity, c.backgroundColor, c.color].join('|'))
        })
        window.__log.push([t, row])
        if (window.__run) requestAnimationFrame(read)
      }
      requestAnimationFrame(read)
    }, [box.x + box.width / 2, box.y + box.height / 2])
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await page.waitForTimeout(350)
    const grab = () => page.evaluate(() => document.getAnimations().map((a) => {
      const t = a.effect.getTiming(); const k = a.effect.getKeyframes(); const e = a.effect.target
      return { kind: a.constructor.name, prop: a.transitionProperty || a.animationName || Object.keys(k[0] || {}).filter((x) => !['offset', 'computedOffset', 'easing', 'composite'].includes(x)).join(','), dur: t.duration, delay: t.delay, ease: t.easing === 'linear' && k[0] ? k[0].easing : t.easing, from: k[0] && k[0][a.transitionProperty], to: k.at(-1) && k.at(-1)[a.transitionProperty], el: e ? (e.tagName + '.' + String(e.className.baseVal ?? e.className).split(' ').slice(0, 1)) : '' }
    }))
    await page.evaluate(() => { window.__marks.down = performance.now() })
    await page.mouse.down()
    const aDown = await grab()
    await page.waitForTimeout(260)
    await page.evaluate(() => { window.__marks.up = performance.now() })
    await page.mouse.up()
    const aUp = await grab()
    await page.waitForTimeout(700)
    const res = await page.evaluate(() => { window.__run = false; return { log: window.__log, marks: window.__marks, tags: window.__set.map((e) => e.tagName.toLowerCase() + '.' + String(e.className.baseVal ?? e.className).split(' ')[0]) } })
    out.push({ id, aDown, aUp, res })
    // özet
    const ch = []
    res.tags.forEach((tag, i) => {
      const series = res.log.map(([t, r]) => [t, r[i]])
      const props = ['transform', 'scale', 'translate', 'rotate', 'opacity', 'background', 'color']
      const firstVal = series[0][1].split('|')
      props.forEach((p, pi) => {
        const vals = series.map(([t, v]) => [t, v.split('|')[pi]])
        const uniq = new Set(vals.map((v) => v[1]))
        if (uniq.size > 1) {
          const dn = vals.filter(([t]) => t >= res.marks.down && t < res.marks.up)
          const up = vals.filter(([t]) => t >= res.marks.up)
          const chg = (arr, t0) => { let last = null, first = null; for (let k = 1; k < arr.length; k++) if (arr[k][1] !== arr[k - 1][1]) { first ??= arr[k][0] - t0; last = arr[k][0] - t0 } return first == null ? '-' : `${Math.round(first)}..${Math.round(last)}` }
          ch.push(`   ${tag} ${p}: ${firstVal[pi]} > [bas ${chg(dn, res.marks.down)}ms] ${dn.at(-1)?.[1]} > [bırak ${chg(up, res.marks.up)}ms] ${up.at(-1)?.[1]}`)
        }
      })
    })
    console.log('##', id)
    for (const c of ch.slice(0, 8)) console.log(c)
    const f = (a) => [...new Set(a.map((x) => `${x.prop}:${Math.round(x.dur)}ms${x.delay ? '+' + x.delay : ''} ${x.ease}`))].join(' ; ')
    console.log('   BAS  ', f(aDown).slice(0, 420)); console.log('   BIRAK', f(aUp).slice(0, 420))
  } catch (e) { console.log(id, 'HATA', String(e).slice(0, 160)) }
}
fs.writeFileSync(`${DIR}/bas-${kit}-${Date.now()}.json`, JSON.stringify(out))
await browser.close()
