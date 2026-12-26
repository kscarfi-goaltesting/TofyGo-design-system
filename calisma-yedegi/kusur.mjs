// §1'deki kusurlar: 375×667'de çubuk açılınca seçilen kart görünür mü, kelimeler kayıyor mu.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [base = 'http://127.0.0.1:6020/TofyGo-design-system', out = process.argv[3]] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const rows = [];
for (const [platform, w, h, text] of [['storybook', 375, 667, 100], ['storybook', 375, 667, 200], ['native', 375, 667, 100], ['storybook', 390, 844, 100], ['native', 390, 844, 100]]) {
  const page = await (await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })).newPage();
  for (const pick of ['hat', 'key', 'umbrella', 'suitcase']) {
    await page.goto(`${base}/${platform}/iframe.html?id=ekranlar-cevap--default&viewMode=story&globals=theme:light;motion:reduce${text > 100 ? `;text:${text}` : ''}`);
    const option = page.getByRole('radio', { name: pick }).or(page.getByRole('button', { name: pick })).first();
    await option.waitFor({ timeout: 15000 });
    await page.waitForTimeout(500);
    const before = await page.evaluate(() => [...document.querySelectorAll('[role=radio], .tg-answer-option')].map((e) => { const t = document.createTreeWalker(e, 4); let n; while ((n = t.nextNode())) if (n.textContent.trim()) { const r = document.createRange(); r.selectNodeContents(n); return [n.textContent.trim(), Math.round(r.getBoundingClientRect().top + scrollY)]; } return ['?', 0]; }));
    await option.click();
    await page.waitForTimeout(2200);
    const state = await page.evaluate(() => {
      const bar = [...document.querySelectorAll('.tg-feedback-bar__panel, [data-kind]')].find((e) => e.getBoundingClientRect().height > 20) ?? [...document.querySelectorAll('button, [role=button]')].filter((b) => /Got it|Next|Try|Listen|Continue|OK/i.test(b.textContent)).at(-1)?.parentElement?.parentElement;
      const checked = document.querySelector('[role=radio][aria-checked=true], [role=radio]:checked');
      const card = checked?.closest('label, .tg-answer-option') ?? checked;
      const box = (e) => { const r = e?.getBoundingClientRect(); return r ? [Math.round(r.top), Math.round(r.bottom)] : null; };
      const words = [...document.querySelectorAll('[role=radio], .tg-answer-option')].map((e) => { const t = document.createTreeWalker(e, 4); let n; while ((n = t.nextNode())) if (n.textContent.trim()) { const r = document.createRange(); r.selectNodeContents(n); return [n.textContent.trim(), Math.round(r.getBoundingClientRect().top + scrollY)]; } return ['?', 0]; });
      return { bar: box(bar), card: box(card), text: card?.textContent, words, scroll: [scrollY, document.documentElement.scrollHeight, innerHeight], loose: !!document.querySelector('[data-loose]') };
    });
    await page.screenshot({ path: `${out}/kusur-${platform}-${w}-${text}-${pick}.png` });
    rows.push(`${platform} ${w}×${h} %${text} ${pick}: çubuk ${state.bar} kart ${state.card} "${state.text}" kayma ${scrollYs(before, state.words)} ${JSON.stringify(state.scroll)} gevşek ${state.loose}`);
  }
}
function scrollYs(a, b) { return JSON.stringify(a.map(([n, y], i) => [n, (b[i]?.[1] ?? 0) - y])); }
console.log(rows.join('\n'));
await browser.close();
