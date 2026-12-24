// Gerçek tarayıcıda: en yakın mod kazanır, bir eksen öbürünü bozmaz (karar 0003).
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { after, before, test } from 'node:test';
import type { Browser, Page } from 'playwright';
import type { TokenMeta } from '../build/meta.ts';

const engines = createRequire(new URL('../../../package.json', import.meta.url))('playwright') as typeof import('playwright');
/** Firefox ve Safari'nin motoru GitHub'da denenir: `TOFYGO_BROWSERS=webkit`. */
const engine = (process.env.TOFYGO_BROWSERS ?? 'chromium') as 'chromium' | 'firefox' | 'webkit';
const css = readFileSync(new URL('../dist/tokens.css', import.meta.url), 'utf8');
const meta = JSON.parse(readFileSync(new URL('../dist/meta.json', import.meta.url), 'utf8')) as TokenMeta[];
let browser: Browser;
let page: Page;
before(async () => {
  const ready = '/opt/pw-browsers/chromium';
  browser = await engines[engine].launch(engine === 'chromium' && existsSync(ready) ? { executablePath: ready, args: ['--no-sandbox'] } : {});
  page = await browser.newPage();
});
after(() => browser.close());

type Attrs = Partial<Record<'theme' | 'contrast' | 'audience' | 'lit', string>>;
const open = (a: Attrs) => `<div ${Object.entries(a).map(([k, v]) => `data-${k}="${v}"`).join(' ')}>`;
const nest = (levels: Attrs[]) => `${levels.map(open).join('')}<i id="x"></i>${'</div>'.repeat(levels.length)}`;
const colors = meta.filter((t) => t.css && t.type === 'color');
const hex = (v: string) => v.toLowerCase();

async function check(levels: Attrs[], root: { dark?: boolean; more?: boolean } = {}): Promise<number> {
  await page.emulateMedia({ colorScheme: root.dark ? 'dark' : 'light', contrast: root.more ? 'more' : 'no-preference' });
  await page.setContent(`<!doctype html><style>${css}</style>${nest(levels)}`);
  let theme = 'light';
  let contrast = 'normal';
  for (const l of levels) {
    if (l.theme) theme = l.theme === 'auto' ? (root.dark ? 'dark' : 'light') : l.theme;
    if (l.lit !== undefined) theme = 'light';
    if (l.contrast) contrast = l.contrast === 'auto' ? (root.more ? 'high' : 'normal') : l.contrast;
  }
  const mode = contrast === 'high' ? `${theme}-high` : theme;
  const got = await page.evaluate((names) => {
    const el = document.getElementById('x')!;
    const probe = document.createElement('canvas').getContext('2d')!;
    return names.map((n) => {
      el.style.color = `var(${n})`;
      probe.fillStyle = '#000';
      probe.fillStyle = getComputedStyle(el).color;
      const c = getComputedStyle(el).color.match(/[\d.]+/g)!.map(Number);
      return `#${c.slice(0, 3).map((v) => v.toString(16).padStart(2, '0')).join('')}${c[3] !== undefined && c[3] < 1 ? Math.round(c[3] * 255).toString(16).padStart(2, '0') : ''}`;
    });
  }, colors.map((t) => t.css!));
  let n = 0;
  colors.forEach((t, i) => {
    const want = typeof t.value === 'string' ? t.value : t.value[mode]!;
    assert.equal(got[i], hex(want), `${t.id} ${mode} ← ${JSON.stringify(levels)}`);
    n += 1;
  });
  return n;
}

const themes = ['light', 'dark'];
const contrasts = ['normal', 'high'];
const audiences = ['child', 'adult'];

test('üç seviye iç içe tema: en yakın kazanır', async () => {
  let n = 0;
  for (const a of themes) for (const b of themes) for (const c of themes) n += await check([{ theme: a }, { theme: b }, { theme: c }]);
  assert.equal(n, 8 * colors.length);
});

test('araya giren kontrast ve kitle temayı bozmaz', async () => {
  for (const t of themes) for (const c of contrasts) for (const a of audiences) {
    await check([{ theme: t }, { contrast: c }, { audience: a }]);
    await check([{ audience: a }, { contrast: c }, { theme: t }]);
    await check([{ theme: t === 'dark' ? 'light' : 'dark', contrast: c }, { audience: a }, { theme: t }]);
  }
});

test('ışıklı kartın içi her temada açık temanın renklerini taşır', async () => {
  for (const contrast of contrasts) {
    await check([{ theme: 'dark', contrast }, { lit: '' }]);
    await check([{ theme: 'light', contrast }, { lit: '' }]);
    // Kartın içine konan koyu yüzey yine koyudur, onun içindeki kart yine ışıklıdır.
    await check([{ theme: 'dark', contrast }, { lit: '' }, { theme: 'dark' }]);
    await check([{ theme: 'dark', contrast }, { lit: '' }, { theme: 'dark' }, { lit: '' }]);
  }
  await check([{ theme: 'auto' }, { lit: '' }], { dark: true });
});

test('ışıklı kartın kendi odak halkası dışarıda çizilir: rengi çevresinindir', async () => {
  const ring = meta.find((t) => t.id === 'border.focus')!;
  await page.emulateMedia({ colorScheme: 'light', contrast: 'no-preference' });
  await page.setContent(`<!doctype html><style>${css}</style><div data-theme="dark"><i id="card" data-lit><b id="inside"></b></i></div>`);
  const read = (id: string) =>
    page.evaluate(([at, name]) => {
      const el = document.getElementById(at!)!;
      el.style.color = `var(${name})`;
      return `#${getComputedStyle(el).color.match(/\d+/g)!.map((v) => Number(v).toString(16).padStart(2, '0')).join('')}`;
    }, [id, ring.css!]);
  const of = ring.value as Record<string, string>;
  assert.equal(await read('card'), hex(of.dark!));
  assert.equal(await read('inside'), hex(of.light!));
  assert.notEqual(of.dark, of.light);
});

test('auto, cihazın ayarına uyar ve açık seçim onu ezer', async () => {
  for (const dark of [false, true]) for (const more of [false, true]) {
    await check([{ theme: 'auto', contrast: 'auto' }], { dark, more });
    await check([{ theme: 'auto', contrast: 'auto' }, { theme: 'light', contrast: 'normal' }], { dark, more });
    await check([{ theme: 'dark', contrast: 'high' }, { theme: 'auto', contrast: 'auto' }], { dark, more });
  }
});

test('kitle: aynı bileşen tokenı en yakın kitleyi okur, renk değişmez', async () => {
  const sizes = meta.filter((t) => t.css && t.dependsOn === 'audience' && t.type === 'dimension');
  assert.ok(sizes.length > 0);
  for (const [outer, inner] of [['child', 'adult'], ['adult', 'child']] as const) {
    await page.setContent(`<!doctype html><style>${css}</style>${nest([{ audience: outer, theme: 'dark' }, { theme: 'light' }, { audience: inner }])}`);
    for (const t of sizes) {
      const got = await page.evaluate((n) => {
        const el = document.getElementById('x')!;
        el.style.cssText = `position:absolute;width:var(${n})`;
        return getComputedStyle(el).width;
      }, t.css!);
      assert.equal(got, (t.value as Record<string, string>)[inner]!.replace(' ', ''), `${t.id} ${inner}`);
    }
  }
});

test('her token geçerli CSS: boş kalan yok', async () => {
  await page.setContent(`<!doctype html><style>${css}</style><i id="x"></i>`);
  const property: Record<string, string> = { color: 'color', dimension: 'width', duration: 'transition-duration', number: 'opacity', cubicBezier: 'transition-timing-function', transition: 'transition', typography: 'font' };
  const bad = await page.evaluate(
    (list) => {
      const el = document.getElementById('x')!;
      const root = getComputedStyle(document.documentElement);
      return list.filter(({ css: name, property: p }) => {
        // Zinciri elle çöz: `var()` boş kalırsa CSS.supports yakalar.
        let v = root.getPropertyValue(name).trim();
        for (let i = 0; i < 20 && v.includes('var('); i++) v = v.replace(/var\((--[\w-]+)\)/g, (_, n: string) => root.getPropertyValue(n).trim());
        el.style.cssText = '';
        return v === '' || !CSS.supports(p === 'width' && v === '9999px' ? 'border-radius' : p, p === 'transition' ? `transform ${v}` : v);
      });
    },
    meta.filter((t) => t.css).map((t) => ({ css: t.css!, property: property[t.type]! })),
  );
  assert.deepEqual(bad, []);
});

test('azaltılmış hareket: yer değiştiren hareket durur, belirme kalır', async () => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setContent(`<!doctype html><style>${css}</style><i id="x"></i><p data-motion="reduce"><i id="y"></i></p>`);
  const read = (id: string, name: string) => page.evaluate(([i, n]) => getComputedStyle(document.getElementById(i!)!).getPropertyValue(n!).trim(), [id, name]);
  assert.equal(await read('x', '--tg-motion-open'), '0ms');
  assert.match(await read('x', '--tg-motion-fade'), /^150ms/);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  assert.match(await read('x', '--tg-motion-open'), /^280ms/);
  assert.equal(await read('y', '--tg-motion-open'), '0ms');
});
