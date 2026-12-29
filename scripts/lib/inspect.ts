// Sayfanın içinde koşan ölçümler ve oturmasını bekleyen yardımcı. `audit.ts` ve `every.ts` aynı kuralı kullanır.
import { existsSync, readFileSync } from 'node:fs';
import type { Page } from 'playwright';
import { brandIds, defaultBrand } from '../../packages/brand/build/read.ts';
import { outputOf } from '../../packages/brand/build/write.ts';
import type { Joined } from './joined.ts';

export interface Found { rule: string; detail: string }
/** Bir temanın kırmızıları, tarayıcının yazdığı biçimde. Başka bir rol de aynı rengi kullanıyorsa o değer sayılmaz. */
export interface Red { fill: string; all: string[] }
type Theme = 'light' | 'dark';
const redOf = (brand: string, theme: Theme): Red => {
  const tokens = (JSON.parse(readFileSync(`${outputOf(brand, 'tokens')}/meta.json`, 'utf8')) as { id: string; type: string; layer: string; value: string | Record<string, string> }[]).filter(({ type, layer }) => type === 'color' && layer === 'semantic');
  const valueIn = ({ value }: { value: string | Record<string, string> }) => (typeof value === 'string' ? value : (value[theme] ?? ''));
  const css = (hex: string) => `rgb(${[1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16)).join(', ')})`;
  const others = new Set(tokens.filter(({ id }) => !id.includes('danger')).map(valueIn));
  const own = [...new Set(tokens.filter(({ id }) => id.includes('danger') && !id.includes('on-danger')).map(valueIn))].filter((hex) => /^#[0-9a-f]{6}$/i.test(hex) && !others.has(hex));
  return { fill: css(valueIn(tokens.find(({ id }) => id === 'fill.danger.default')!)), all: own.map(css) };
};
/** Her markanın iki temadaki kırmızısı. Sayfa hangi markayla derlendiğini `<html data-brand>` ile söyler. */
export const reds: Record<string, Record<Theme, Red>> = Object.fromEntries(brandIds().filter((id) => existsSync(`${outputOf(id, 'tokens')}/meta.json`)).map((id) => [id, { light: redOf(id, 'light'), dark: redOf(id, 'dark') }]));
/** `inspect` için: aranacak kurallar dışında her sayfada aynı olanlar. */
export const known = { reds, home: defaultBrand };

/** Sayfanın içinde koşar: kendi kurallarımız. */
export function inspect({ checks, joined, reds, home, theme }: { checks: string[]; joined: Joined[]; reds: Record<string, Record<Theme, Red>>; home: string; theme: Theme }): Found[] {
  const red = reds[document.documentElement.dataset['brand'] ?? home]![theme];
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
          : // Adres kelime değildir: satır sonunda harfin ardından da bölünür.
            [...node.textContent!.replace(/\S+:\/\/\S+/g, (address) => ' '.repeat(address.length)).matchAll(/[\p{L}\p{N}]{2,}/gu)]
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
  // `scrollIntoView` gizli taşan kutuyu da kaydırır: SwipeActions'ın kapalı butonları açık kalır, sıradaki temanın denetimi onları ekranda sanır. Parmak o kutuyu kaydıramaz, yerine konur.
  for (const el of all) if (el.scrollLeft && getComputedStyle(el).overflowX === 'hidden') el.scrollLeft = 0;
  // `press.css` basılan parçanın kenarını, tonunu ve seçim çizgisini sıfırlar ki dışındaki kartınkini almasın. Bileşen bu değeri
  // kendi dış parçasında yazmışsa değer içeri ulaşmaz: kenar çizilmez, basınca ton görünmez.
  if (checks.includes('lost')) {
    const rules: CSSStyleRule[] = [];
    const gather = (list: CSSRuleList) => {
      for (const rule of list) {
        if (rule instanceof CSSStyleRule) rules.push(rule);
        else if ('cssRules' in rule) gather(rule.cssRules as CSSRuleList);
      }
    };
    for (const sheet of document.styleSheets) gather(sheet.cssRules);
    const valueIn = ({ style }: CSSStyleRule, custom: string) => style.getPropertyValue(custom).trim();
    const reset = rules.filter(({ selectorText }) => selectorText === ':where(.ds-press)').flatMap((rule) => [...rule.style].filter((custom) => custom.startsWith('--') && valueIn(rule, custom) === 'initial'));
    const any = (list: CSSStyleRule[]) => `:is(${list.map(({ selectorText }) => selectorText.replace(/::?(?:before|after|placeholder|backdrop)\b/g, '')).join(', ')})`;
    const partOf = (el: Element) => [...el.classList].filter((part) => part !== 'ds-press').map((part) => part.split('__')[0]!);
    for (const custom of reset) {
      const writes = any(rules.filter((rule) => !['', 'initial'].includes(valueIn(rule, custom))));
      const reads = any(rules.filter(({ cssText }) => new RegExp(`var\\(${custom}(?![\\w-])`).test(cssText)));
      for (const press of all.filter((el) => el.matches('.ds-press') && !el.matches(writes))) {
        const own = partOf(press);
        let writer = press.parentElement;
        while (writer && !(writer.matches(writes) && partOf(writer).some((part) => own.includes(part)))) writer = writer.parentElement;
        const reader = writer && [press, ...press.querySelectorAll('*')].find((el) => el.matches(reads) && !el.closest(`${writes}, .ds-press`)?.matches(':not(.ds-press)') && el.closest('.ds-press') === press);
        if (reader) found.push({ rule: 'lost', detail: `${custom} basılan parçaya ulaşmıyor: ${name(writer!)} yazıyor, ${name(reader)} okuyor` });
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

/** Yazı tipleri inene ve sonu olan hareketler bitene kadar bekler. */
export async function settle(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const finite = document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations !== Infinity);
    await Promise.race([Promise.allSettled(finite.map((a) => a.finished)), new Promise((resolve) => setTimeout(resolve, 1500))]);
    await new Promise((resolve) => setTimeout(resolve, 60));
  });
}

/** Sırayla beliren yazı ölçüm anında yarı saydam olabilir, yavaş makinede daha uzun sürer. Sorun görülürse hareket bitince yeniden bakılır; hâlâ duruyorsa gerçektir. */
export async function settled<T>(page: Page, look: () => Promise<T[]>): Promise<T[]> {
  const found = await look();
  if (!found.length) return found;
  // En uzun hareket şehir kutlamasıdır: 2800 ms.
  await page.waitForTimeout(3000);
  await settle(page);
  return look();
}
