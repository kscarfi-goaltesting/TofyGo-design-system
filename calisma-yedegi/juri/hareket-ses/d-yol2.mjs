// DENEME 2: iki şehir yerinde durur, yalnızca Tofy yürür
import { open, ready, story, DIR } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open()
const { page, speed } = await slowPage(context)
await ready(page, story('screen-transition--city')); await page.waitForTimeout(700)
await page.evaluate(() => {
  const st = document.querySelector('.ds-stamp').cloneNode(true)
  const paw = '<svg viewBox="0 0 480 384"><path d="M240 167c96 0 160 58 160 122 0 48-36 73-84 73-28 0-48-12-76-12s-48 12-76 12c-48 0-84-25-84-73 0-64 64-122 160-122z"/><g transform="rotate(-24 76 152)"><ellipse cx="76" cy="152" rx="46" ry="54"/></g><g transform="rotate(-6 182 78)"><ellipse cx="182" cy="78" rx="44" ry="58"/></g><g transform="rotate(6 298 78)"><ellipse cx="298" cy="78" rx="44" ry="58"/></g><g transform="rotate(24 404 152)"><ellipse cx="404" cy="152" rx="46" ry="54"/></g></svg>'
  window.__play = () => {
    const obs = new MutationObserver(() => {
      const walk = document.querySelector('.ds-screen-transition__walk'); if (!walk || walk.dataset.d) return; walk.dataset.d = '1'
      const g = document.createElement('div'); Object.assign(g.style, { position: 'absolute', inset: '0', zIndex: 0 })
      const name = (t, x) => `<div style="position:absolute;left:${x}px;top:372px;width:144px;text-align:center;font:700 28px 'Baloo 2';color:#3A2462">${t}</div>`
      g.innerHTML = name('London', 24) + name('Tokyo', 222) + `<div style="position:absolute;left:222px;top:220px;width:144px;height:144px;border:3px dashed #7A60B5;border-radius:44%;box-sizing:border-box;display:grid;place-items:center"><div style="width:56px;fill:#C9B8F1">${paw}</div></div>` + [0, 1, 2, 3, 4, 5].map((i) => `<div class="iz" style="position:absolute;left:${36 + i * 56}px;top:${628 + (i % 2) * 20}px;width:32px;fill:#8350DA;transform:rotate(90deg)">${paw}</div>`).join('')
      const s = st.cloneNode(true); Object.assign(s.style, { position: 'absolute', left: '24px', top: '220px', width: '144px', height: '144px' }); g.append(s)
      walk.prepend(g)
      g.querySelectorAll('.iz').forEach((e, i) => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, delay: 480 + i * 280, fill: 'both' }))
      const c = walk.querySelector('.ds-character-stage'); c.style.zIndex = 1; c.style.position = 'relative'
    }); obs.observe(document.body, { childList: true, subtree: true })
    document.querySelector('#storybook-root button').click()
  }
})
const r = await film(page, speed, { k: 4, name: 'deneme-yol', cols: 8, w: 154, at: [150, 350, 600, 900, 1200, 1500, 1900, 2300], action: () => page.evaluate(() => window.__play()) })
console.log(r.map((x) => x.t).join(','))
await browser.close()
