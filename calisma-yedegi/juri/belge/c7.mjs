import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c = await ctx(b, w, h, { dsf: w === 390 ? 2 : 2 }); c.setDefaultTimeout(8000);
    const p = await c.newPage();
    await p.goto(`${B}/storybook/iframe.html?id=filter-bar--belge&viewMode=docs`, { waitUntil: 'load' });
    await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 });
    await sleep(1500);
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 900) { await p.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await sleep(80); }
    const at = async (re, name, off = -70) => {
      const y = await p.evaluate(([r]) => { const e = [...document.querySelectorAll('h2,h3')].find((x) => new RegExp(r).test(x.textContent)); return e ? e.getBoundingClientRect().top + scrollY : null; }, [re]);
      await p.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y + off); await sleep(500);
      await p.screenshot({ path: `${OUT}/${name}-${w}.png` });
    };
    await at('^Tek bakışta', 'filt-tek'); await at('^Parçaları', 'filt-parca'); await at('^Doğru ve yanlış', 'filt-dogru', w === 390 ? 260 : 300);
    if (w === 390) {
      console.log(await p.evaluate(() => {
        const st = document.querySelector('.doc-anatomy__stage'); const out = [];
        let e = st; while (e && e !== document.body) { const s = getComputedStyle(e); out.push([String(e.className).slice(0, 40), e.clientWidth, e.scrollWidth, s.overflowX, e.tabIndex]); e = e.parentElement; }
        const dots = [...st.querySelectorAll('*')].filter((x) => /^[1-9]$/.test(x.textContent.trim()) && !x.children.length).map((x) => [x.textContent, Math.round(x.getBoundingClientRect().left), Math.round(x.getBoundingClientRect().top + scrollY)]);
        return JSON.stringify({ out: out.slice(0, 6), dots });
      }));
    }
    await c.close();
  }
} catch (e) { console.log('HATA', String(e).slice(0, 400)); } finally { await b.close(); }
