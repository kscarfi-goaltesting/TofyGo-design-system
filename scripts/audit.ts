// Storybook'taki her hikâyeyi gerçek tarayıcıda denetler. Storybook açık olmalı ya da --base ile derlenmiş site verilmeli.
//   node scripts/audit.ts                    hepsi          node scripts/audit.ts button card     yalnızca bu bileşenler
//   --native   native Storybook (6007)       --jobs 4       --json rapor.json                     --base http://…
//   --browser firefox   Firefox ya da webkit (Safari'nin motoru); verilmezse Chromium
//   --rules gap,target   yalnızca bu ölçümler (axe hiç koşmaz)
//   --every-mode   yüksek kontrast ve öbür kitle her hikâyede (`pnpm verify` bunu yalnızca axe için koşar)
//   --self-test   Storybook gerekmez: bilerek bozuk örneklerin hepsini yakalıyor mu?
//
// Bakılanlar: hata, axe (WCAG 2.2 AA, açık ve koyu), 320-1280 px'te yana taşma, %200 yazıda taşma ve kesilen metin,
// dar ekranda ve %200 yazıda harf ortasından bölünen kelime,
// 48 px dokunma alanı, komşu dokunma alanları arasında 8 px, 15 px'ten küçük yazı, azaltılmış harekette süren animasyon,
// çocuk ekranında kırmızı ve ekranda ikinci dolu kırmızı buton.
// Hikâye bir kuralın dışındaysa nedenini yazar: parameters: { audit: { ignore: ['target'], why: '…' } }
// `previewOnly: true`: kural web'de geçerlidir, yalnızca native önizlemede sayılmaz (cihazın yaptığı işi tarayıcı bilmiyorsa).
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import type { Browser, Page } from 'playwright';
import { chromiumOptions } from './lib/browser.ts';
import { joined, type Joined } from './lib/joined.ts';
import { showStory } from './lib/story.ts';

const require = createRequire(new URL('../packages/react/package.json', import.meta.url));
const playwright = require('playwright') as typeof import('playwright');
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const { values: options, positionals: wanted } = parseArgs({
  allowPositionals: true,
  options: { base: { type: 'string' }, native: { type: 'boolean' }, jobs: { type: 'string', default: '4' }, json: { type: 'string' }, 'self-test': { type: 'boolean' }, rules: { type: 'string' }, 'every-mode': { type: 'boolean' }, browser: { type: 'string', default: 'chromium' } },
});
const base = options.base ?? `http://127.0.0.1:${options.native ? 6007 : 6006}`;
const widths = [320, 360, 390, 600, 840, 1280, 1920];
const { components } = await import('./lib/components.ts');
/** Durum adları matristen gelir: `text-field--not-yet`, `checkbox--checked`. Duran ekran görüntüsünde bulunmayanlar (üstüne gelme, odak, basma) sayılmaz. */
const states = new Set([...components.flatMap((component) => component.states).filter((state) => /^[a-z-]+$/.test(state) && !['hover', 'focus', 'pressed'].includes(state)), 'danger', 'chosen', 'selecting', 'unavailable']);
/** Bu hikâyeler dört renk modunda ve iki kitlede denetlenir: bütün görünümler, durumlar ve örnek ekranlar. */
const everyMode = ({ id }: StoryEntry) => options['every-mode'] || id.endsWith('--overview') || id.startsWith('ekranlar-') || [...states].some((state) => `-${id.split('--')[1]}-`.includes(`-${state}-`));
const audienceOf = (story: string) => components.find((c) => story.startsWith(`${c.id}--`))?.audience ?? [];

interface StoryEntry { id: string; type: string; title: string; name: string }
interface Problem { story: string; rule: string; where: string; detail: string }
interface Found { rule: string; detail: string }
/** Kırmızının açık temadaki değerleri, tarayıcının yazdığı biçimde. Başka bir rol de aynı rengi kullanıyorsa o değer sayılmaz. */
interface Red { fill: string; all: string[] }
const red: Red = (() => {
  const tokens = (JSON.parse(readFileSync(new URL('../packages/tokens/dist/meta.json', import.meta.url), 'utf8')) as { id: string; type: string; layer: string; value: string | Record<string, string> }[]).filter(({ type, layer }) => type === 'color' && layer === 'semantic');
  const light = ({ value }: { value: string | Record<string, string> }) => (typeof value === 'string' ? value : (value['light'] ?? ''));
  const css = (hex: string) => `rgb(${[1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16)).join(', ')})`;
  const others = new Set(tokens.filter(({ id }) => !id.includes('danger')).map(light));
  const own = [...new Set(tokens.filter(({ id }) => id.includes('danger') && !id.includes('on-danger')).map(light))].filter((hex) => !others.has(hex));
  return { fill: css(light(tokens.find(({ id }) => id === 'fill.danger.default')!)), all: own.map(css) };
})();

/** Sayfanın içinde koşar: kendi kurallarımız. */
function inspect({ checks, joined, red }: { checks: string[]; joined: Joined[]; red: Red }): Found[] {
  const root = document.querySelector('#storybook-root')!;
  const found: Found[] = [];
  const name = (el: Element) => `${el.tagName.toLowerCase()}${el.getAttribute('class') ? '.' + el.getAttribute('class')!.split(' ')[0] : ''}${el.textContent ? ` "${el.textContent.trim().slice(0, 40)}"` : ''}`;
  const visible = (el: Element) => (el as HTMLElement).checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) !== false && el.getBoundingClientRect().width > 1;
  const all = [...document.body.querySelectorAll('*')].filter((el) => root.contains(el) || el.closest('[data-theme]'));

  if (checks.includes('overflow')) {
    const extra = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    if (extra > 0) {
      const wide = all.filter((el) => visible(el) && el.getBoundingClientRect().right > document.documentElement.clientWidth + 1).slice(0, 3);
      found.push({ rule: 'overflow', detail: `yana ${extra} px taşıyor: ${wide.map(name).join(' | ')}` });
    }
  }
  if (checks.includes('clipped')) {
    for (const el of all) {
      const style = getComputedStyle(el);
      if (!/hidden|clip/.test(style.overflowY + style.overflowX) || style.webkitLineClamp !== 'none' || !visible(el)) continue;
      if (el.closest('.ds-hidden, [aria-hidden="true"], [data-clip]') || ![...el.childNodes].some((node) => node.nodeType === 3 && node.textContent!.trim())) continue;
      if (el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2) found.push({ rule: 'clipped', detail: `metin kesiliyor: ${name(el)}` });
    }
  }
  if (checks.includes('word')) {
    const range = document.createRange();
    for (const el of all) {
      if (!visible(el) || el.closest('.ds-hidden, svg')) continue;
      const broken = [...el.childNodes].flatMap((node) =>
        node.nodeType !== 3
          ? []
          : [...node.textContent!.matchAll(/[\p{L}\p{N}]{2,}/gu)]
              .filter(({ 0: word, index }) => {
                range.setStart(node, index);
                range.setEnd(node, index + word.length);
                return new Set([...range.getClientRects()].filter((box) => box.width > 0).map((box) => Math.round(box.top))).size > 1;
              })
              .map(([word]) => word),
      );
      if (broken.length) found.push({ rule: 'word', detail: `kelime bölünüyor: ${[...new Set(broken)].slice(0, 4).join(', ')} (${name(el)})` });
    }
  }
  if (checks.includes('small-text')) {
    for (const el of all) {
      if (!visible(el) || el.closest('.ds-hidden, svg')) continue;
      if (![...el.childNodes].some((node) => node.nodeType === 3 && node.textContent!.trim())) continue;
      const size = parseFloat(getComputedStyle(el).fontSize);
      if (size < 14.99) found.push({ rule: 'small-text', detail: `${size} px yazı: ${name(el)}` });
    }
  }
  /** Native önizlemede `hitSlop` çizilmez. Cihazdaki dokunma alanı React'in tuttuğu değerden okunur. */
  const nativeTarget = (el: Element): DOMRect | null => {
    type Fiber = { return: Fiber | null; stateNode: unknown; memoizedProps: { hitSlop?: Partial<Record<'top' | 'bottom' | 'left' | 'right', number>> } | null };
    const key = Object.keys(el).find((name) => name.startsWith('__reactFiber$'));
    let host = el;
    for (let fiber = key ? (el as unknown as Record<string, Fiber>)[key]! : null, depth = 0; fiber && depth < 24; fiber = fiber.return, depth++) {
      if (fiber.stateNode instanceof Element) host = fiber.stateNode;
      const slop = fiber.memoizedProps?.hitSlop;
      if (!slop) continue;
      const box = host.getBoundingClientRect();
      const [left, top] = [slop.left ?? 0, slop.top ?? 0];
      return new DOMRect(box.x - left, box.y - top, box.width + left + (slop.right ?? 0), box.height + top + (slop.bottom ?? 0));
    }
    return null;
  };
  const pressable = 'button, a[href], input:not([type=hidden]), select, textarea, summary, [role=button], [role=radio], [role=checkbox], [role=switch], [role=tab], [role=option], [role=menuitem], [role=slider], [role=link]';
  const targets = all.filter((el) => el.matches(pressable) && visible(el) && !el.closest('[inert]') && !(el.matches('a, [role=link]') && getComputedStyle(el).display === 'inline'));
  // Öbür ölçümler öğeleri ortaya kaydırır ve kapalı satırı açar: renge önce bakılır.
  if (checks.includes('danger')) {
    // Kaydırınca açılan satırın butonu kapalıyken satırın altında ya da ekranın yanındadır, görünmez.
    const covered = (el: Element) => {
      const { left, top, width, height } = el.getBoundingClientRect();
      if (left >= innerWidth || left + width <= 0) return true;
      const hit = document.elementFromPoint(left + width / 2, top + height / 2);
      return !!hit && !el.contains(hit) && !hit.contains(el);
    };
    const filled = targets.filter((el) => el.matches('button, a, [role=button]') && !covered(el) && [el, ...el.querySelectorAll('*')].some((part) => getComputedStyle(part).backgroundColor === red.fill));
    if (filled.length > 1) found.push({ rule: 'danger', detail: `ekranda ${filled.length} dolu kırmızı buton var, en çok bir olmalı: ${filled.map(name).join(' | ')}` });
    // Native önizlemede kapsam yazılmaz: orada geliştirme uyarısı söyler.
    for (const el of all) {
      if (!visible(el) || el.closest('[data-audience]')?.getAttribute('data-audience') !== 'child') continue;
      const style = getComputedStyle(el);
      const seen = [el.closest('svg') ? style.fill : style.color, style.backgroundColor, ...(parseFloat(style.borderTopWidth) > 0 ? [style.borderTopColor] : [])].find((color) => red.all.includes(color));
      if (seen) {
        found.push({ rule: 'danger', detail: `çocuk ekranında kırmızı var: ${name(el)}` });
        break;
      }
    }
  }
  if (checks.includes('target')) {
    for (const el of targets) {
      el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
      const box = el.getBoundingClientRect();
      const device = nativeTarget(el);
      if (device && device.width >= 47.5 && device.height >= 47.5) continue;
      const [cx, cy] = [box.left + box.width / 2, box.top + box.height / 2];
      const owner = el.closest('label') ?? (el.id ? document.querySelector(`label[for="${CSS.escape(el.id)}"]`) : null);
      const mine = (x: number, y: number) => {
        if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) return true;
        const hit = document.elementFromPoint(x, y);
        return !!hit && (el.contains(hit) || hit.contains(el) && !!hit.closest('button, label, .ds-press, [role=slider], [data-target]') || !!owner?.contains(hit) || !!hit.closest('[data-target]')?.contains(el));
      };
      // Ortadan bir yöne kaç piksel hâlâ bu hedefe ait? Alan yalnızca bir yana da uzayabilir; toplamına bakılır.
      const reach = (dx: number, dy: number) => {
        let far = 0;
        while (far < 48 && mine(cx + dx * (far + 1), cy + dy * (far + 1))) far++;
        return far;
      };
      const wide = box.width >= 47.5 || reach(-1, 0) + reach(1, 0) >= 46;
      const tall = box.height >= 47.5 || reach(0, -1) + reach(0, 1) >= 46;
      if (!wide || !tall) found.push({ rule: 'target', detail: `${Math.round(box.width)} × ${Math.round(box.height)} px, dokunma alanı 48 px değil: ${name(el)} ${el.getAttribute('aria-label') ?? ''}` });
    }
  }
  if (checks.includes('gap')) {
    /** Basılan yüzey: seçim kutusunda etiketin, yazı alanında kutunun tamamı. Görünmez giriş de etiketiyle sayılır. */
    const labelled = all.filter((el) => el.matches('input') && !visible(el) && !el.closest('[inert]')).map((el) => el.closest('label')).filter((el) => el && visible(el));
    const surfaces = [...new Set([...targets.map((el) => el.closest('label') ?? el.closest('[data-target]') ?? el), ...(labelled as Element[])])];
    // Safari'nin motoru ve Firefox noktayı tam piksele yuvarlar: uzayan alan bir piksel fazla çıkabilir. Aralığın kendisi Chromium'da ölçülür.
    const rounding = navigator.userAgent.includes('Chrome/') ? 0 : 1;
    /** Kayan kutunun dışında kalan kısım basılmaz: yandaki kutunun içindekine yakın sayılmaz. */
    const inWindow = (el: Element, area: DOMRect) => {
      let [left, right, top, bottom] = [area.left, area.right, area.top, area.bottom];
      for (let box = el.parentElement; box && box !== document.body; box = box.parentElement) {
        const { overflowX, overflowY } = getComputedStyle(box);
        const edge = box.getBoundingClientRect();
        if (/auto|scroll/.test(overflowX) && box.scrollWidth > box.clientWidth) [left, right] = [Math.max(left, edge.left), Math.min(right, edge.right)];
        if (/auto|scroll/.test(overflowY) && box.scrollHeight > box.clientHeight) [top, bottom] = [Math.max(top, edge.top), Math.min(bottom, edge.bottom)];
      }
      return new DOMRect(left, top, Math.max(0, right - left), Math.max(0, bottom - top));
    };
    /** Görünen alan ve `::after` ile büyütülen pay. Her kenarın ortasından dışarı doğru, piksel piksel yürünür. */
    const area = (el: Element) => {
      const device = nativeTarget(el);
      if (device) return inWindow(el, device);
      const box = el.getBoundingClientRect();
      const [cx, cy] = [box.x + box.width / 2, box.y + box.height / 2];
      // Chromium sol ve üst kenarın bir piksel dışını da kutudan sayar.
      const grow = (x: number, y: number, dx: number, dy: number) => {
        const start = dx + dy < 0 ? 1.5 : 0.5;
        let far = 0;
        while (far < 24 && el.contains(document.elementFromPoint(x + dx * (far + start), y + dy * (far + start)))) far++;
        return far;
      };
      // Kenar pikselin ortasına düşerse tarayıcı o pikselin tamamını kutudan sayar: bir sonraki tam pikselden başlanır.
      const [left, right, top, bottom] = [grow(Math.floor(box.left), cy, -1, 0), grow(Math.ceil(box.right), cy, 1, 0), grow(cx, Math.floor(box.top), 0, -1), grow(cx, Math.ceil(box.bottom), 0, 1)];
      return inWindow(el, new DOMRect(box.x - left, box.y - top, box.width + left + right, box.height + top + bottom));
    };
    /** Bu alanın o noktası gerçekten basılabiliyor mu, yoksa kaydırılan kutunun dışında ya da bir pencerenin altında mı kaldı? */
    const reachable = (el: Element, x: number, y: number) => {
      const hit = document.elementFromPoint(x, y);
      return !!hit && (el.contains(hit) || surfaces.some((other) => other !== el && other.contains(hit)));
    };
    /** Boyalı ya da çerçeveli: ikisini tek parça gösteren kutu. */
    const painted = (el: Element) => {
      const style = getComputedStyle(el);
      return parseFloat(style.borderTopWidth) > 0 || !/^(rgba\(0, 0, 0, 0\)|transparent)$/.test(style.backgroundColor);
    };
    const label = (el: Element) => `${el.getAttribute('aria-label') ?? ''} ${el.textContent}`.trim();
    const together = (a: Element, b: Element, { inside, each, painted: strip, pair }: Joined): boolean => {
      let shared: Element = a;
      while (!shared.contains(b)) shared = shared.parentElement!;
      if (inside) {
        const box = a.closest(inside);
        if (!box || !box.contains(b) || (each && !(a.matches(each) && b.matches(each)))) return false;
        for (let el: Element = shared; strip && !painted(el); el = el.parentElement!) if (el === box) return false;
        return true;
      }
      // Alanın kutusu, girişin en yakın boyalı kabıdır. Kartın öbür ucundaki düğme o kutuda değildir.
      const input = [a, b].find((el) => el.matches('input, textarea'));
      if (pair === 'field') {
        let box: Element | null | undefined = input;
        while (box && !painted(box)) box = box.parentElement;
        return !!box && box !== input && box.contains(shared);
      }
      const own = shared.querySelectorAll(pressable).length;
      // Kısa ad uzun adın içinde geçer. Satırın adı ayrıntıyı da taşıyabilir: ilk sözcükleri yeter.
      const words = (text: string) => text.split(/[\s,.:]+/).filter((word) => word.length > 1);
      const [one, two] = [label(a), label(b)];
      return own <= 3 && [[one, two], [two, one]].some(([action, thing]) => words(action!).length > 1 && words(action!).slice(1).some((word) => thing!.includes(word)));
    };
    // Yapışan çubuğun altından içerik kayar: aradaki uzaklık her kaydırmada değişir, bir aralık değildir.
    const bar = (el: Element | null): Element | null => (!el || ['fixed', 'sticky'].includes(getComputedStyle(el).position) ? el : bar(el.parentElement));
    // Kayan listenin kenarında yarım kalan satır da ölçülmez, sırası gelince ortaya kaydırılır.
    const cut = (el: Element) => {
      const box = el.getBoundingClientRect();
      for (let up = el.parentElement; up && up !== document.body; up = up.parentElement) {
        if (!['auto', 'scroll'].includes(getComputedStyle(up).overflowY)) continue;
        const view = up.getBoundingClientRect();
        if (box.top < view.top - 1 || box.bottom > view.bottom + 1) return true;
      }
      return false;
    };
    const seen = new Set<string>();
    for (const a of surfaces) {
      a.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
      const rough = a.getBoundingClientRect();
      const near = surfaces.filter((b) => {
        if (b === a || a.contains(b) || b.contains(a) || seen.has(`${surfaces.indexOf(b)} ${surfaces.indexOf(a)}`)) return false;
        const box = b.getBoundingClientRect();
        return box.left < rough.right + 64 && box.right > rough.left - 64 && box.top < rough.bottom + 64 && box.bottom > rough.top - 64;
      });
      if (!near.length) continue;
      const one = area(a);
      for (const b of near) {
        if (cut(b) || bar(a) !== bar(b) || joined.some((rule) => together(a, b, rule))) continue;
        seen.add(`${surfaces.indexOf(a)} ${surfaces.indexOf(b)}`);
        const two = area(b);
        const across = Math.max(one.left, two.left) - Math.min(one.right, two.right);
        const down = Math.max(one.top, two.top) - Math.min(one.bottom, two.bottom);
        const gap = Math.max(across, down);
        // Çapraz duranların köşeleri birbirine bakmaz: ikisinin de bir yönde karşı karşıya olması gerekir.
        if (gap >= 7.5 - rounding || Math.min(across, down) > -2) continue;
        const [first, second] = [a.getBoundingClientRect(), b.getBoundingClientRect()];
        if (!reachable(a, first.x + first.width / 2, first.y + first.height / 2) || !reachable(b, second.x + second.width / 2, second.y + second.height / 2)) continue;
        found.push({ rule: 'gap', detail: `aralarında ${Math.max(0, Math.round(gap))} px var, en az 8 olmalı: ${name(a)} ${a.getAttribute('aria-label') ?? ''} ile ${name(b)} ${b.getAttribute('aria-label') ?? ''}` });
      }
    }
  }
  if (checks.includes('motion')) {
    for (const animation of document.getAnimations()) {
      const timing = animation.effect?.getComputedTiming();
      const target = (animation.effect as KeyframeEffect | null)?.target;
      if (animation.playState === 'running' && Number(timing?.duration) > 160) found.push({ rule: 'motion', detail: `azaltılmış harekette ${timing?.duration} ms süren hareket: ${target ? name(target) : ''}` });
    }
  }
  return found;
}

async function settle(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const finite = document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations !== Infinity);
    await Promise.race([Promise.allSettled(finite.map((a) => a.finished)), new Promise((resolve) => setTimeout(resolve, 1500))]);
    await new Promise((resolve) => setTimeout(resolve, 60));
  });
}

const only = options.rules?.split(',');
const wants = (rule: string) => only?.includes(rule) ?? true;
const look = (page: Page, rules: string[]): Promise<Found[]> => page.evaluate(inspect, { checks: rules.filter(wants), joined, red });

const runAxe = (page: Page): Promise<Found[]> =>
  !wants('axe') ? Promise.resolve([]) : page.evaluate(async () => {
    const off = { enabled: false };
    const { violations } = await (window as unknown as { axe: typeof import('axe-core') }).axe.run(document.body, {
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
      // Tek bileşen bir sayfa değildir: sayfa düzeni kuralları ekranlarda denetlenir. Hedef boyunu kendi kuralımız ölçer.
      rules: { region: off, 'page-has-heading-one': off, 'heading-order': off, 'target-size': off, 'landmark-one-main': off, 'landmark-unique': off, 'landmark-no-duplicate-banner': off, 'landmark-no-duplicate-contentinfo': off, 'landmark-no-duplicate-main': off },
    });
    return violations.map((v) => ({ rule: `axe:${v.id}`, detail: `${v.help}: ${v.nodes.slice(0, 3).map((n) => `${n.html.slice(0, 140)}${n.any[0]?.message ? ` (${n.any[0].message.slice(0, 120)})` : ''}`).join(' | ')}` }));
  });

/** Kutlama gibi sırayla beliren ekranda yazı ölçüm anında yarı saydam olabilir. Sorun görülürse hareket bitince yeniden bakılır; hâlâ duruyorsa gerçektir. */
async function axeSettled(page: Page): Promise<Found[]> {
  const found = await runAxe(page);
  if (!found.length) return found;
  // En uzun hareket şehir kutlamasıdır: 2800 ms.
  await page.waitForTimeout(3000);
  await settle(page);
  return runAxe(page);
}

/**
 * Pencere daralınca native önizleme kırılımı ölçümden sonra uygular, düzen birkaç kare geç oturur.
 * Bir sorun görülürse yarım saniyeye kadar yeniden bakılır; hâlâ duruyorsa gerçektir.
 */
async function inspectSettled(page: Page, rules: string[]) {
  let found = await look(page, rules);
  for (let round = 0; found.length > 0 && round < 5; round++) {
    await page.waitForTimeout(100);
    found = await look(page, rules);
  }
  return found;
}

async function show(page: Page, story: StoryEntry, globals: Record<string, string>): Promise<string | null> {
  await page.setViewportSize({ width: 390, height: 844 });
  const failed = await showStory(page, { id: story.id, globals });
  await settle(page);
  return failed;
}

/** Bir sekme sırayla hikâyeleri gezer. */
async function work(browser: Browser, queue: StoryEntry[], problems: Problem[]) {
  const first = queue[0];
  if (!first) return;
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await context.addInitScript({ content: axeSource });
  const page = await context.newPage();
  let current = first.id;
  page.on('pageerror', (error) => problems.push({ story: current, rule: 'error', where: '', detail: error.message.slice(0, 300) }));
  page.on('console', (message) => {
    if (message.type() === 'error' && !message.text().includes('404')) problems.push({ story: current, rule: 'console', where: '', detail: message.text().slice(0, 300) });
  });
  /** Storybook değişen dosyaları hazırlarken sayfa geç açılabilir ya da açılırken yenilenebilir. */
  const open = async (id: string) => {
    for (let round = 1; ; round++) {
      try {
        await page.goto(`${base}/iframe.html?id=${encodeURIComponent(id)}&viewMode=story&globals=a11y.manual:!true`, { waitUntil: 'load' });
        await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount || document.body.classList.contains('sb-show-errordisplay'), null, { timeout: 60_000 });
        return;
      } catch (error) {
        if (round === 3) throw error;
      }
    }
  };
  await open(first.id);
  const again = new Set<string>();
  for (let story = queue.shift(); story; story = queue.shift()) {
    current = story.id;
    const own: Problem[] = [];
    const add = (where: string, list: Found[]) => list.forEach((item) => own.push({ story: current, where, ...item }));
    let ignore: string[] = [];
    try {
      const failed = await show(page, story, { theme: 'light', contrast: 'normal', audience: 'child', motion: 'auto' });
      if (failed) add('light', [{ rule: 'error', detail: failed.slice(0, 300) }]);
      else {
        const audit = await page.evaluate(() => (window as unknown as { __STORYBOOK_PREVIEW__?: { currentRender?: { story?: { parameters?: { audit?: { ignore?: string[]; previewOnly?: boolean } } } } } }).__STORYBOOK_PREVIEW__?.currentRender?.story?.parameters?.audit);
        if (audit && (options.native || !audit.previewOnly)) ignore = audit.ignore ?? [];
        add('light', await axeSettled(page));
        add('390', await inspectSettled(page, ['small-text', 'target', 'gap', 'clipped', 'danger']));
        for (const width of widths) {
          const rules = ['overflow', ...(width === 1280 ? ['gap'] : []), ...(width === 320 ? ['word'] : [])].filter(wants);
          if (!rules.length) continue;
          await page.setViewportSize({ width, height: 844 });
          await page.waitForTimeout(30);
          add(`${width}`, await inspectSettled(page, rules));
        }
        for (const width of wants('overflow') || wants('clipped') || wants('word') ? [360, 390, 1280] : []) {
          await page.setViewportSize({ width, height: 844 });
          await page.evaluate(() => {
            document.documentElement.style.fontSize = '200%';
          });
          await page.waitForTimeout(60);
          add(`${width}, yazı %200`, await inspectSettled(page, ['overflow', 'clipped', ...(width === 360 ? ['word'] : [])]));
        }
        // Koyu mod her hikâyede; yüksek kontrast ve öbür kitle bütün durumları gösterenlerde, durum hikâyelerinde ve ekranlarda.
        const modes: [string, Record<string, string>][] = [['dark', { theme: 'dark' }], ...(everyMode(story) ? ([['light, yüksek kontrast', { contrast: 'high' }], ['dark, yüksek kontrast', { theme: 'dark', contrast: 'high' }]] as [string, Record<string, string>][]) : [])];
        for (const [where, globals] of wants('axe') ? modes : []) {
          const broken = await show(page, story, { theme: 'light', contrast: 'normal', audience: 'child', motion: 'auto', ...globals });
          add(where, broken ? [{ rule: 'error', detail: broken.slice(0, 300) }] : await axeSettled(page));
        }
        if (everyMode(story) && audienceOf(story.id).length !== 1) {
          const broken = await show(page, story, { theme: 'light', contrast: 'normal', audience: 'adult', motion: 'auto' });
          add('yetişkin', broken ? [{ rule: 'error', detail: broken.slice(0, 300) }] : await axeSettled(page));
          if (!broken) add('yetişkin', await look(page, ['small-text', 'target', 'gap', 'clipped', 'overflow']));
        }
        if (wants('motion') && !(await show(page, story, { theme: 'light', contrast: 'normal', audience: 'child', motion: 'reduce' }))) add('azaltılmış hareket', await look(page, ['motion']));
      }
    } catch (error) {
      // Bir dosya değişince Storybook sayfayı yeniler ve denetim yarıda kalır: aynı hikâye bir kez daha denenir.
      if (!again.has(story.id)) {
        again.add(story.id);
        queue.unshift(story);
        await open(story.id);
        continue;
      }
      own.push({ story: story.id, rule: 'crash', where: '', detail: String(error).slice(0, 300) });
    }
    problems.push(...own.filter((problem) => !ignore.includes(problem.rule.replace('axe:', '')) && !ignore.includes(problem.rule)));
  }
  await context.close();
}

/** Denetçinin kendisi: her kural bilerek bozulmuş bir örneği yakalamalı, sağlam örneğe dokunmamalı. */
async function selfTest(browser: Browser): Promise<void> {
  const cases: [string, string, string[]][] = [
    ['overflow', '<div style="width:900px;height:20px">geniş</div>', ['overflow']],
    ['clipped', '<div style="width:60px;height:18px;overflow:hidden;font-size:16px">kesilen uzun metin burada</div>', ['clipped']],
    ['word', '<p style="width:60px;font-size:16px;overflow-wrap:anywhere">karşılaştırma</p>', ['word']],
    ['small-text', '<p style="font-size:12px">küçük</p>', ['small-text']],
    ['target', '<button style="width:30px;height:30px;padding:0;font-size:16px">x</button><button style="width:30px;height:30px;padding:0;font-size:16px">y</button>', ['target']],
    ['gap', '<button style="width:60px;height:60px">Bir</button><button style="width:60px;height:60px;margin-left:4px">İki</button>', ['gap']],
    // Aralığı görünmeyen pay kapatıyor: kutuların arası 12 px, dokunma alanlarının arası 0.
    ['gap', '<style>.p{position:relative;width:36px;height:36px;padding:0;margin-right:12px}.p::after{content:"";position:absolute;inset:-6px}</style><button class="p">B</button><button class="p">C</button>', ['gap']],
    ['gap', '<div style="border:1px solid"><input aria-label="Ad" style="border:0;height:48px;background:none"><button style="width:60px;height:48px;border:0">Temizle</button></div><button style="width:200px;height:48px;display:block">Devam</button>', ['gap']],
    ['danger', `<button style="width:120px;height:48px;font-size:16px;background:${red.fill};color:#fff">Sil</button><button style="width:120px;height:48px;margin-left:8px;font-size:16px;background:${red.fill};color:#fff">Kapat</button>`, ['danger']],
    ['danger', `<div data-audience="child"><p style="font-size:16px;color:${red.fill}">Olmadı</p></div>`, ['danger']],
    ['motion', '<style>@keyframes k{to{transform:translateX(9px)}}</style><div style="animation:k 900ms infinite">döner</div>', ['motion']],
    ['axe:color-contrast', '<p style="font-size:16px;color:#bbb;background:#fff">soluk</p>', ['axe']],
    ['axe:button-name', '<button style="width:60px;height:60px"></button>', ['axe']],
  ];
  const plain = 'font-size:16px;color:#000;background:#fff';
  /** Sağlam örnek: 8 px aralık, tek kutudaki alan ve düğmesi, silinebilir etiket, kayan kutudan taşan (görünmeyen kısmı yandakine değen) buton. */
  const good = `<button style="width:120px;height:48px;${plain}">Tamam</button><button style="width:120px;height:48px;margin-left:8px;${plain}">Sonra</button>
    <div style="display:flex;margin-top:8px;border:1px solid;width:300px"><input aria-label="Ad" style="border:0;height:48px;${plain};background:none"><button style="width:90px;height:48px;border:0;${plain}">Temizle</button></div>
    <div style="display:flex;margin-top:8px"><button style="width:120px;height:48px;${plain}">Class 4B</button><button aria-label="Remove Class 4B" style="width:48px;height:48px;${plain}">x</button></div>
    <div style="display:flex;gap:16px;margin-top:8px"><div style="width:80px;overflow-x:auto"><button style="width:92px;height:48px;${plain}">Reading</button></div><button style="width:120px;height:48px;${plain}">Writing</button></div>`;
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const read = async (html: string, checks: string[]) => {
    await page.setContent(`<html lang="tr"><title>t</title><body style="margin:8px"><div id="storybook-root">${html}</div></body></html>`);
    await page.addScriptTag({ content: axeSource });
    return (checks[0] === 'axe' ? await runAxe(page) : await look(page, checks)).map((item) => item.rule);
  };
  for (const [rule, html, checks] of cases) {
    if (!(await read(html, checks)).includes(rule)) throw new Error(`Denetçi "${rule}" örneğini yakalamadı.`);
    const noise = (await read(good, checks)).filter((found) => found === rule);
    if (noise.length) throw new Error(`Denetçi sağlam örnekte "${rule}" gördü.`);
  }
  await context.close();
  console.log(`Denetçi ${cases.length} bozuk örneğin hepsini yakaladı, sağlam örneğe dokunmadı.`);
}

const engine = options.browser as 'chromium' | 'firefox' | 'webkit';
const browser = await playwright[engine].launch(engine === 'chromium' ? chromiumOptions : {});
if (options['self-test']) {
  await selfTest(browser);
  await browser.close();
  process.exit(0);
}

const index = (await (await fetch(`${base}/index.json`)).json()) as { entries: Record<string, StoryEntry> };
const stories = Object.values(index.entries).filter((entry) => entry.type === 'story' && (wanted.length === 0 || wanted.some((id) => entry.id.startsWith(`${id}--`) || entry.id === id)));
if (stories.length === 0) throw new Error(`Hikâye bulunamadı: ${wanted.join(', ')}`);

const queue = [...stories];
const problems: Problem[] = [];
await Promise.all(Array.from({ length: Math.min(Number(options.jobs), Math.ceil(stories.length / 4)) }, () => work(browser, queue, problems)));
await browser.close();

const lines = new Map<string, string[]>();
for (const { story, rule, where, detail } of problems) {
  const key = `${story}  ${rule}  ${detail}`;
  lines.set(key, [...(lines.get(key) ?? []), where]);
}
for (const [line, where] of [...lines].sort()) console.log(`✗ ${line}  [${[...new Set(where)].filter(Boolean).join(', ')}]`);
console.log(`${stories.length} hikâye denetlendi, ${new Set(problems.map((p) => p.story)).size} hikâyede ${lines.size} sorun.`);
if (options.json) writeFileSync(options.json, JSON.stringify({ stories: stories.length, problems }, null, 1));
process.exitCode = problems.length ? 1 : 0;
