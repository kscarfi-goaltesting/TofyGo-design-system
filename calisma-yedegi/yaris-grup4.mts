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
  await p.addInitScript(() => {
    const log: string[] = ((window as any).__iz = []);
    const own = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetWidth')!;
    Object.defineProperty(HTMLElement.prototype, 'offsetWidth', { get() {
      const w = own.get!.call(this);
      const g = this.closest?.('[role=group]');
      if (g && !this.childNodes.length && this.parentElement) {
        const at = this.parentElement === g ? 'KAP' : this.parentElement.textContent.slice(0, 5);
        log.push(`${Math.round(performance.now())} ölç ${at} ${w} (pencere ${innerWidth}, kök ${document.documentElement.style.fontSize || '100%'})`);
      }
      return w;
    } });
    new MutationObserver((list) => { for (const m of list) for (const n of [...m.addedNodes, ...m.removedNodes]) if (n instanceof HTMLElement && !n.childNodes.length && (m.target as HTMLElement).closest?.('[role=group]')) log.push(`${Math.round(performance.now())} ${[...m.addedNodes].includes(n) ? '+' : '-'} ${(m.target as HTMLElement).getAttribute('role') === 'group' ? 'KAP' : (m.target as HTMLElement).textContent!.slice(0, 5)}`); }).observe(document, { childList: true, subtree: true });
    addEventListener('resize', () => log.push(`${Math.round(performance.now())} RESIZE ${innerWidth}`), true);
  });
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
    if (last.over > 0) { bad++; const iz = await p.evaluate(() => (window as any).__iz as string[]); const from = iz.findIndex((x) => x.includes('RESIZE 390') && iz.indexOf(x) > iz.findIndex((y) => y.includes('200%'))); console.log('TAKILDI', JSON.stringify(last), '\n   ', iz.slice(Math.max(0, from - 12)).join('\n    ')); if (bad >= 1) process.exit(0); }
  }
}));
console.log('takıldı', bad, '/', n);
await b.close();
