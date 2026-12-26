import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { inspect, known, settle } from '/home/user/tofygo-design-system/scripts/lib/inspect.ts';
import { joined } from '/home/user/tofygo-design-system/scripts/lib/joined.ts';
const base = process.argv[2]!; const until = Date.now() + Number(process.argv[3] ?? 90) * 1000;
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
let bad = 0, n = 0;
const state = () => ({
  over: document.documentElement.scrollWidth - innerWidth,
  parts: [...document.querySelectorAll('[role=group] button,[role=group] [role=button]')].map((x) => {
    const r = x.getBoundingClientRect(); const texts = [...x.querySelectorAll('div')].filter((d) => [...d.childNodes].some((c) => c.nodeType === 3));
    return { en: Math.round(r.width), ust: Math.round(r.top), yazi: texts.map((t) => `${getComputedStyle(t).fontSize}/${Math.round(t.getBoundingClientRect().width)}`).join(' ') };
  }),
});
await Promise.all([1, 2, 3, 4].map(async () => {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const look = (checks: string[]) => p.evaluate(inspect as never, { ...known, checks, joined, theme: 'light' } as never) as Promise<unknown[]>;
  while (Date.now() < until) {
    await p.setViewportSize({ width: 390, height: 844 });
    await p.goto(`${base}/iframe.html?id=button-group--narrow&viewMode=story`);
    await p.waitForSelector('[role=group]');
    await settle(p as never);
    const log: string[] = [];
    const step = async (width: number, big: boolean, rules: string[]) => {
      await p.setViewportSize({ width, height: 844 });
      if (big) await p.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      await p.waitForTimeout(big ? 60 : 30);
      await look(rules);
      log.push(`${width}${big ? '×2' : ''} ${JSON.stringify(await p.evaluate(state))}`);
    };
    for (const width of [320, 360, 390, 600, 840, 1280, 1920]) await step(width, false, ['overflow']);
    for (const width of [360, 390, 1280]) await step(width, true, ['overflow', 'clipped']);
    n++;
    await p.waitForTimeout(700);
    const last = await p.evaluate(state);
    if (last.over > 0) { bad++; console.log('TAKILDI', JSON.stringify(last), '\n   ', log.slice(-4).join('\n    ')); if (bad >= 3) process.exit(0); }
  }
}));
console.log('takıldı', bad, '/', n);
await b.close();
