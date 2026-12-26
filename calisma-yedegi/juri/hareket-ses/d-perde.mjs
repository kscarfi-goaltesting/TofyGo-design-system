// DENEME: gece, ekrandaki patiden iner (yalnız benim tarayıcımda, depo değişmez)
import { open, ready, story, DIR } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const S = +process.argv[2] || 7, D = +process.argv[3] || 360
const { browser, context } = await open()
const { page, speed } = await slowPage(context)
await ready(page, story('ekranlar-gun-sonu--default')); await page.waitForTimeout(500)
await page.evaluate(([S, D]) => {
  window.__play = () => {
    const src = document.querySelector('.ds-surface__emblem'); const box = src.getBoundingClientRect()
    const o = src.cloneNode(true); const svg = src.querySelector('svg'); const cs = getComputedStyle(svg)
    Object.assign(o.style, { position: 'fixed', inset: '0', zIndex: 9999, pointerEvents: 'none', overflow: 'hidden' })
    const k = o.querySelector('svg'); k.style.fill = 'rgb(58,36,98)'; k.querySelectorAll('*').forEach((e) => { e.style.fill = 'rgb(58,36,98)' })
    const host = document.createElement('div'); Object.assign(host.style, { position: 'fixed', inset: '0', zIndex: 9999, pointerEvents: 'none' }); host.append(o); document.querySelector('.ds-root').append(host)
    host.style.transformOrigin = '308px 170px'
    host.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 100, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'both' })
    const a = host.animate([{ transform: 'scale(1)' }, { transform: `scale(${S})` }], { duration: D, delay: 60, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'both' })
    a.onfinish = () => { [...document.querySelectorAll('button')].find((b) => b.innerText.trim() === 'Finish the day').click(); requestAnimationFrame(() => requestAnimationFrame(() => host.remove())) }
  }
}, [S, D])
const r = await film(page, speed, { k: 6, name: 'deneme-gece', cols: 8, w: 154, at: [0, 60, 120, 180, 220, 260, 300, 340, 380, 430, 480, 540, 600, 700, 850, 1000], action: () => page.evaluate(() => window.__play()) })
console.log(r.map((x) => x.t).join(','))
await browser.close()
