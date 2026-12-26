// DENEME: açılışın patisi ilk ekranı açar
import { open, story, DIR } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const S = +process.argv[2] || 3.4, D = 360, K = 6
const { browser, context } = await open()
const { page, cdp, speed } = await slowPage(context)
await page.goto(story('app-opening--default')); await page.waitForSelector('.ds-app-opening'); await page.waitForTimeout(2300)
await page.evaluate(([S, D]) => {
  window.__play = () => {
    const print = document.querySelector('.ds-app-opening__print'); const b = document.querySelector('.ds-app-opening__print .ds-emblem__base').getBoundingClientRect()
    const word = [...document.querySelectorAll('.ds-app-opening__stage > *')].filter((e) => !e.matches('.ds-app-opening__print'))
    document.querySelectorAll('.ds-app-opening__emblem').forEach((e) => { e.style.visibility = 'hidden' }); word.forEach((e) => e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'forwards' }))
    const host = document.createElement('div'); Object.assign(host.style, { position: 'fixed', inset: '0', zIndex: 9999, pointerEvents: 'none' })
    const c = print.cloneNode(true); const r = print.getBoundingClientRect(); Object.assign(c.style, { position: 'fixed' }); host.append(c); print.parentElement.append(host)
    host.querySelectorAll('*').forEach((e) => { e.style.fill = 'rgb(247,245,255)'; e.style.animation = 'none' })
    host.style.transformOrigin = `${b.left + b.width / 2}px ${b.top + b.height / 2}px`
    host.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 100, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'both' })
    host.animate([{ transform: 'scale(1)' }, { transform: `scale(${S})` }], { duration: D, delay: 60, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'both' })
    const next = document.createElement('div'); next.innerHTML = '<div style="position:fixed;inset:0;display:grid;place-content:center;justify-items:center;gap:16px;z-index:10000;color:#3A2462;font:700 32px \'Baloo 2\'">Where to today?<span style="background:#8350DA;color:#fff;border-radius:20px;padding:16px 28px;font:700 18px \'Atkinson Hyperlegible Next\'">Start</span></div>'
    document.body.append(next); next.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, delay: 380, fill: 'both' })
  }
}, [S, D])
const r = await film(page, speed, { k: K, name: 'deneme-acilis', cols: 10, w: 124, at: [0, 60, 120, 180, 240, 300, 360, 420, 480, 600], action: () => page.evaluate(() => window.__play()) })
console.log(r.map((x) => x.t).join(','))
await browser.close()
