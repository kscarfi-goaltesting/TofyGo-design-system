import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const base = process.argv[2] ?? 'http://127.0.0.1:6052/TofyGo-design-system/native';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const [id, word] of [['list-item--selectable', 'Flashcards'], ['hint-button--large', 'He says it']]) {
  for (const path of [[390, 360], [390, 1920, 360], [360], [390, 1280, 1920, 360], [390, 320, 360]]) {
    const p = await (await b.newContext({ viewport: { width: path[0], height: 844 } })).newPage();
    await p.goto(`${base}/iframe.html?id=${id}&viewMode=story`, { waitUntil: 'load' });
    await p.waitForFunction((w) => document.body.innerText.includes(w), word);
    await p.waitForTimeout(600);
    for (const width of path) { await p.setViewportSize({ width, height: 844 }); await p.waitForTimeout(Number(process.env.ARA ?? 0)); }
    const see = () => p.evaluate((w) => { const e = [...document.querySelectorAll('div')].filter((x) => x.textContent.startsWith(w) && !x.children.length)[0]; const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), getComputedStyle(e).fontSize]; }, word);
    const before = await see();
    await p.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    const out = [];
    for (const wait of [60, 200, 600]) { await p.waitForTimeout(wait); out.push(await see()); }
    console.log(id, path.join('>'), JSON.stringify(before), JSON.stringify(out));
    await p.context().close();
  }
}
await b.close();
