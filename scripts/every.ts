// Her bileşene aynı soruları sorar. Bileşenin kendi testi kendi işini dener; burada hepsinden beklenen ortak davranış denenir.
//   node scripts/every.ts                 web (6006)        --native  native önizleme (6007)      --base http://…/storybook
//   node scripts/every.ts button card     yalnızca bunlar   --only mod,tema     --jobs 4          --json rapor.json
//
//   mod      İç içe sağlayıcıda en yakın mod kazanır, yazılmayan üstten gelir. Açılan katman dahil.
//   tema     Ekran açıkken tema değişir: eski renk kalmaz, renkler solarak geçmez (yarısı eski yarısı yeni bir kare parlama gibi görünür).
//   bos      Dokunulmadan geçen bir saniyede React hiç çizmez.
//   ayni     Aynı değerlerle yeniden çizilince sayfada hiçbir şey değişmez.
//   iz       Bileşen gidince arkasında katman, kaydırma kilidi ya da kapalı sayfa kalmaz.
//   kok      `ref` ve `testID` öğeyi bulur, `id` yazılır, `className` (native'de `style`) onu saran en dıştaki kutuya iner.
//   harf     Tek harfli metin: kontrol boyunu, dokunma alanı 48 pikselini korur.
//   kap      Kartın, listenin ya da sekmenin içine konunca onların özel değişkenlerini (`--_…`) almaz. Yalnızca web: native'de miras yoktur.
import { writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import type { Page } from 'playwright';
import { chromium, chromiumOptions } from './lib/browser.ts';
import { components, type Component } from './lib/components.ts';
import { inspect, known, settle } from './lib/inspect.ts';
import { joined } from './lib/joined.ts';
import { previewOf } from './lib/preview.ts';
import { showStory } from './lib/story.ts';

const { values: options, positionals: wanted } = parseArgs({
  allowPositionals: true,
  options: { base: { type: 'string' }, native: { type: 'boolean' }, jobs: { type: 'string', default: '4' }, only: { type: 'string' }, json: { type: 'string' } },
});
const base = await previewOf(options.native ?? false, options.base);
const platform = options.native ? 'native' : 'web';
/** Öbür markaların önizlemesi. Markanın vermediği parçayı çizen bileşen (karakter, ses) orada bilerek hiçbir şey çizmez; varsayılan marka hepsini verir. */
const otherBrand = base.includes('/marka/');

/** Kapalı duran katman: açmadan bakılırsa deneme yalnızca butonu görür. */
const openers: Record<string, 'press' | 'right' | 'hover' | 'field'> = {
  AlertDialog: 'press', ContextMenu: 'right', DatePicker: 'press', DateRangePicker: 'press', Dialog: 'press', DropdownMenu: 'press', FilterBar: 'press', MultiSelect: 'press',
  Combobox: 'field', ParentGate: 'press', Popover: 'press', Select: 'press', Sheet: 'press', TimePicker: 'press', Toast: 'press', Tooltip: 'hover',
};
/** Katmanı ilk hikâyesinde değil burada açılan bileşen. */
const openStories: Record<string, string> = { Toast: 'toast--live' };
/** Görünen saniye sayacı: saniyede bir kez kendi yazısını yeniler. */
const clocks: Record<string, number> = { SpellRow: 1 };
/** Kendi süresi olan bileşen: hareketi bitince ya da süresi dolunca bir kez çizer. Ölçüm ondan sonra başlar. */
const settles: Record<string, number> = { Celebration: 3500, Toast: 7000, AppOpening: 2500, Carousel: 2000 };

interface Seen { where: string; look: Record<string, string> }
interface Shown { component: Component; story: string; plain: boolean; open: boolean }
type Trial = (page: Page, shown: Shown) => Promise<string[]>;
const normal = { theme: 'light', contrast: 'normal', audience: 'child', motion: 'reduce', locale: 'en', nested: 'none' };

/** Bütün öğelerin görünüşü, belge sırasıyla. Önce kök, sonra kökün dışına açılan katmanlar. */
const looks = (page: Page): Promise<{ inside: Seen[]; layers: Seen[] }> =>
  page.evaluate((native) => {
    const root = document.querySelector('#storybook-root')!;
    const name = (el: Element) => `${el.tagName.toLowerCase()}${el.getAttribute('class') ? `.${el.getAttribute('class')!.split(' ')[0]}` : ''}${el.children.length === 0 && el.textContent?.trim() ? ` "${el.textContent.trim().slice(0, 24)}"` : ''}`;
    const look = (el: Element) => {
      const style = getComputedStyle(el);
      const svg = el.closest('svg') !== null;
      const box = el.getBoundingClientRect();
      return {
        where: name(el),
        look: {
          color: style.color,
          background: style.backgroundColor,
          ...(parseFloat(style.borderTopWidth) > 0 ? { border: style.borderTopColor } : {}),
          ...(parseFloat(style.outlineWidth) > 0 && style.outlineStyle !== 'none' ? { outline: style.outlineColor } : {}),
          ...(svg ? { fill: style.fill, stroke: style.stroke } : { font: `${style.fontSize} ${style.fontWeight} ${style.fontFamily.split(',')[0]}`, size: `${Math.round(box.width)} × ${Math.round(box.height)}` }),
        },
      };
    };
    const layers = [...document.body.children].filter((el) => !el.contains(root) && el.id !== 'storybook-docs' && !/^(SCRIPT|STYLE|LINK)$/.test(el.tagName));
    // Sağlayıcının kendi kutusu sayılmaz: zemini yalnızca en dıştaki boyar. Native önizlemede sınıfı yoktur, boyanan ilk kutudur.
    const own = native ? [...root.querySelectorAll('*')].find((el) => getComputedStyle(el).backgroundColor !== 'rgba(0, 0, 0, 0)') : null;
    const all = (from: Element) => [...from.querySelectorAll('*')].filter((el) => el !== own && el.checkVisibility() && el.classList[0] !== 'ds-scope').map(look);
    return { inside: all(root), layers: layers.flatMap(all) };
  }, platform === 'native');

/** İki görünüşün farkı. Native önizlemede iç içe çizimin baştaki kutusu fazladır: kök sondan hizalanır. */
function differences(expected: { inside: Seen[]; layers: Seen[] }, found: { inside: Seen[]; layers: Seen[] }): string[] {
  const out: string[] = [];
  const compare = (one: Seen[], two: Seen[], tail: boolean) => {
    const n = Math.min(one.length, two.length);
    const [a, b] = tail ? [one.slice(-n), two.slice(-n)] : [one, two];
    for (let i = 0; i < n; i++)
      for (const [key, value] of Object.entries(a[i]!.look)) if (b[i]!.look[key] !== value && a[i]!.where === b[i]!.where) out.push(`${a[i]!.where} ${key}: ${b[i]!.look[key]}, beklenen ${value}`);
    if (!tail && one.length !== two.length) out.push(`katmanda ${two.length} öğe var, beklenen ${one.length}`);
  };
  compare(expected.inside, found.inside, true);
  compare(expected.layers, found.layers, false);
  return [...new Set(out)];
}
const brief = (list: string[], count = 3) => (list.length ? [`${list.slice(0, count).join(' | ')}${list.length > count ? ` | ve ${list.length - count} fark daha` : ''}`] : []);

/** Katmanı kullanıcı gibi açar. Açılmazsa söyler: kapalı katmanı ölçüp geçti demek boşa denemedir. */
async function openLayer(page: Page, { component, open }: Shown): Promise<string | null> {
  if (!open) return null;
  const how = openers[component.name]!;
  const root = page.locator('#storybook-root');
  const target = how === 'field' ? root.locator(platform === 'native' ? '[role=button], [role=combobox], button' : 'button').last() : how === 'right' ? root.locator('[aria-haspopup], .ds-context-menu, [data-target], button, [tabindex="0"]').first() : root.locator('[aria-haspopup], button, [role=button], [role=combobox]').first();
  await target.waitFor({ timeout: 4000 });
  const quiet = platform === 'native' && component.name === 'Toast' ? await root.textContent() : null;
  // Telefonda ipucu ve sağ tık menüsü uzun basışla açılır.
  if (platform === 'native' && (how === 'hover' || how === 'right')) {
    const box = (await target.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(700);
    await page.mouse.up();
  } else if (how === 'hover') await target.focus();
  else await target.click(how === 'right' ? { button: 'right' } : {});
  const opened = await page
    .waitForFunction(
      // Native'de Toast sayfanın içinde belirir ve sözünü sistem okur: açıldığı, eklenen yazıdan anlaşılır. Öbür katmanlar kökün dışındadır.
      (before) => {
        const root = document.querySelector('#storybook-root')!;
        if (before !== null) return root.textContent !== before;
        return [...document.querySelectorAll('[role=dialog], [role=alertdialog], [role=menu], [role=listbox], [role=tooltip], [role=status], [role=alert], [aria-modal=true]')].some((el) => el.checkVisibility() && !root.contains(el));
      },
      quiet,
      { timeout: 3000 },
    )
    .then(() => true, () => false);
  if (!opened) return 'katman açılmadı, deneme bir şey görmedi';
  await settle(page);
  // İmleç bir satırın üstünde kalırsa her çizimde başka satır vurgulanabilir.
  if (how !== 'hover') await page.mouse.move(1, 1);
  await page.waitForTimeout(120);
  return null;
}
async function show(page: Page, shown: Shown, globals: Record<string, string>): Promise<string | null> {
  const failed = await showStory(page, { id: shown.story, globals: { ...normal, ...globals } });
  if (failed) return failed;
  await settle(page);
  return openLayer(page, shown);
}

/** Tek sağlayıcıyla beklenen görünüş. Aynı hikâyenin iki denemesi de onu kullanır. */
const flat = new Map<Page, Record<string, Awaited<ReturnType<typeof looks>>>>();
async function expectedLook(page: Page, shown: Shown, theme: string) {
  const own = flat.get(page) ?? {};
  const key = `${shown.story} ${theme}`;
  if (!own[key]) {
    const failed = await show(page, shown, { theme });
    if (failed) throw new Error(failed);
    flat.set(page, Object.fromEntries([...Object.entries(own).filter(([id]) => id.startsWith(`${shown.story} `)), [key, await looks(page)]]));
  }
  return flat.get(page)![key]!;
}

const trials: Record<string, { says: string; only?: typeof platform; run: Trial }> = {
  mod: {
    says: 'iç içe sağlayıcıda en yakın mod kazanıyor, yazılmayan üstten geliyor',
    async run(page, shown) {
      const problems: string[] = [];
      for (const [theme, nested, words] of [['light', 'all', 'koyu içinde açık'], ['dark', 'theme', 'açık içinde koyu, yalnız tema yazılı']] as const) {
        const expected = await expectedLook(page, shown, theme);
        const broken = await show(page, shown, { theme, nested });
        if (broken) return [`${words}: ${broken}`];
        problems.push(...brief(differences(expected, await looks(page))).map((text) => `${words}: ${text}`));
      }
      return problems;
    },
  },
  tema: {
    says: 'tema açıkken değişince eski renk kalmıyor, renk solarak geçmiyor',
    async run(page, shown) {
      const expected = await expectedLook(page, shown, 'dark');
      const failed = await show(page, shown, { theme: 'light', motion: 'auto' });
      if (failed) return [failed];
      const fading = await page.evaluate(async (globals) => {
        const channel = (window as unknown as { __STORYBOOK_ADDONS_CHANNEL__: { emit(event: string, payload: unknown): void } }).__STORYBOOK_ADDONS_CHANNEL__;
        const seen = new Set<string>();
        channel.emit('updateGlobals', { globals });
        // Renk değişimi birkaç kare içinde başlar: her karede bakılır.
        for (let frame = 0; frame < 20; frame++) {
          await new Promise(requestAnimationFrame);
          for (const animation of document.getAnimations()) {
            const property = (animation as CSSTransition).transitionProperty;
            const target = (animation.effect as KeyframeEffect | null)?.target;
            if (property && /color|fill|stroke|background/.test(property) && target) seen.add(`${target.getAttribute('class')?.split(' ')[0] ?? target.tagName} ${property}`);
          }
        }
        return [...seen];
      }, { theme: 'dark', motion: 'reduce' });
      await settle(page);
      await page.waitForTimeout(80);
      return [...(fading.length ? [`renk solarak geçiyor: ${fading.slice(0, 4).join(', ')}`] : []), ...brief(differences(expected, await looks(page))).map((text) => `eski renk kaldı: ${text}`)];
    },
  },
  bos: {
    says: 'dokunulmadan geçen bir saniyede React hiç çizmiyor',
    async run(page, shown) {
      const failed = await show(page, { ...shown, open: false }, { motion: 'auto' });
      if (failed) return [failed];
      await page.waitForTimeout(settles[shown.component.name] ?? 1200);
      const drawn = await page.evaluate(async () => {
        const counter = window as unknown as { __commits: number };
        const before = counter.__commits;
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return counter.__commits - before;
      });
      return drawn > (clocks[shown.component.name] ?? 0) ? [`kendiliğinden ${drawn} kez çizildi`] : [];
    },
  },
  ayni: {
    says: 'aynı değerlerle yeniden çizilince sayfada hiçbir şey değişmiyor',
    async run(page, shown) {
      const failed = await show(page, { ...shown, open: false }, {});
      if (failed) return [failed];
      await page.waitForTimeout(settles[shown.component.name] ?? 300);
      const changed = await page.evaluate(async (storyId) => {
        const list: string[] = [];
        // React giriş kutusunun `name` değerini her çizimde siler ve aynısını yazar, sığma ölçümü de işaretini koyup kaldırır.
        // Değişiklik sayılması için özelliğin ilk değeri ile son değeri ayrı olmalıdır.
        const before = new Map<Element, Map<string, string | null>>();
        const nameOf = (el: Element | null) => `${el?.tagName.toLowerCase()}.${el?.getAttribute('class')?.split(' ')[0] ?? ''}`;
        const read = (records: MutationRecord[]) => {
          for (const { type, target, attributeName, oldValue, addedNodes, removedNodes } of records) {
            const el = (target.nodeType === 1 ? target : target.parentElement) as Element | null;
            if (type !== 'attributes') list.push(type === 'childList' ? `${nameOf(el)} +${addedNodes.length} -${removedNodes.length} öğe` : `${nameOf(el)} metni`);
            else {
              const known = before.get(el!) ?? new Map<string, string | null>();
              if (!known.has(attributeName!)) known.set(attributeName!, oldValue);
              before.set(el!, known);
            }
          }
        };
        const watcher = new MutationObserver(read);
        const commits = (window as unknown as { __commits: number }).__commits;
        watcher.observe(document.querySelector('#storybook-root')!, { attributes: true, attributeOldValue: true, childList: true, characterData: true, subtree: true });
        (window as unknown as { __STORYBOOK_ADDONS_CHANNEL__: { emit(event: string, payload: unknown): void } }).__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', { storyId, updatedArgs: {} });
        await new Promise((resolve) => setTimeout(resolve, 250));
        read(watcher.takeRecords());
        watcher.disconnect();
        for (const [el, known] of before) for (const [key, value] of known) if (el.getAttribute(key) !== value) list.push(`${nameOf(el)} ${key}`);
        return { drawn: (window as unknown as { __commits: number }).__commits > commits, list: [...new Set(list)] };
      }, shown.story);
      if (!changed.drawn) return ['yeniden çizilmedi, deneme bir şey görmedi'];
      return brief(changed.list);
    },
  },
  iz: {
    says: 'bileşen gidince arkasında katman, kilit ya da kapalı sayfa kalmıyor',
    async run(page, shown) {
      const failed = await show(page, shown, {});
      if (failed) return [failed];
      const empty = await showStory(page, { id: 'divider--default', globals: normal });
      if (empty) return [empty];
      await page.waitForTimeout(400);
      return page.evaluate(() => {
        const root = document.querySelector('#storybook-root')!;
        const out: string[] = [];
        for (const el of document.body.children) {
          if (el.contains(root) || /^(SCRIPT|STYLE|LINK)$/.test(el.tagName) || /^(storybook|sb-)/.test(`${el.id}${el.className}`) || el.hasAttribute('data-live-announcer')) continue;
          if (el.childElementCount || el.textContent?.trim()) out.push(`sayfada kaldı: ${el.tagName.toLowerCase()}.${el.getAttribute('class')?.split(' ')[0] ?? ''} ${el.innerHTML.slice(0, 80)}`);
        }
        for (const el of [document.documentElement, document.body]) {
          const { overflow, paddingRight, position, touchAction } = el.style;
          if (overflow || paddingRight || position || touchAction) out.push(`${el.tagName.toLowerCase()} kilitli kaldı: ${el.getAttribute('style')}`);
        }
        for (let el: Element | null = root; el; el = el.parentElement) if (el.hasAttribute('inert') || el.getAttribute('aria-hidden') === 'true') out.push(`${el.id || el.tagName} kapalı kaldı`);
        return out;
      });
    },
  },
  kok: {
    says: `ref ve testID öğeyi buluyor, ${platform === 'web' ? 'id yazılıyor, className' : 'style'} dış kutuya iniyor`,
    async run(page, shown) {
      if (!shown.plain) return [];
      const failed = await show(page, { ...shown, open: false }, {});
      if (failed) return [failed];
      await page.evaluate(async ([storyId, web]) => {
        const shared = window as unknown as { __ref?: unknown; __STORYBOOK_ADDONS_CHANNEL__: { emit(event: string, payload: unknown): void } };
        delete shared.__ref;
        const ref = (el: unknown) => { if (el) shared.__ref = el; };
        shared.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', { storyId, updatedArgs: { ref, testID: 'deneme', ...(web ? { id: 'deneme-id', className: 'deneme' } : { style: { scrollMarginTop: 7 } }) } });
        await new Promise((resolve) => setTimeout(resolve, 200));
        // Uygulamada `ref` ilk çizimde verilir. Reanimated sonradan değişen `ref`i çağırmaz, bu yüzden hikâye bu değerlerle baştan kurulur.
        shared.__STORYBOOK_ADDONS_CHANNEL__.emit('forceRemount', { storyId });
        await new Promise((resolve) => setTimeout(resolve, 400));
      }, [shown.story, platform === 'web'] as const);
      const broken = await openLayer(page, shown);
      if (broken) return [broken];
      const blank = await page.evaluate(() => {
        const root = document.querySelector<HTMLElement>('#storybook-root')!;
        return !root.innerText.trim() && !root.querySelector('svg:not(.ds-hidden), img, canvas, button, input');
      });
      if (otherBrand && blank) return [];
      return page.evaluate((web) => {
        const own = (window as unknown as { __ref?: unknown }).__ref;
        const named = document.querySelector('[data-testid="deneme"]');
        const box = web ? document.querySelector('.deneme') : [...document.querySelectorAll<HTMLElement>('[style]')].find((el) => el.style.scrollMarginTop === '7px');
        const out: string[] = [];
        if (!own) out.push('ref boş');
        if (!named) out.push('testID inmiyor');
        if (web && !document.getElementById('deneme-id')) out.push('id yazılmıyor');
        if (!box) out.push(`${web ? 'className' : 'style'} inmiyor`);
        else if (named && !box.contains(named)) out.push(`${web ? 'className' : 'style'} dış kutuda değil`);
        return out;
      }, platform === 'web');
    },
  },
  harf: {
    says: 'tek harfli metinde kontrol boyunu, dokunma alanı 48 pikselini koruyor',
    async run(page, shown) {
      const closed = { ...shown, open: false };
      const failed = await show(page, closed, {});
      if (failed) return [failed];
      const rules = { ...known, checks: ['target', 'overflow'], joined, theme: 'light' as const };
      const before = new Set((await page.evaluate(inspect, rules)).map(({ rule }) => rule));
      const changed = await page.evaluate(async (storyId) => {
        type Store = { storyStoreValue: { loadStory(asked: { storyId: string }): Promise<{ initialArgs: Record<string, unknown> }> } };
        const { __STORYBOOK_PREVIEW__: preview, __STORYBOOK_ADDONS_CHANNEL__: channel } = window as unknown as { __STORYBOOK_PREVIEW__: Store; __STORYBOOK_ADDONS_CHANNEL__: { emit(name: string, data: unknown): void } };
        const { initialArgs } = await preview.storyStoreValue.loadStory({ storyId });
        const texts = /^(label|title|children|description|message|placeholder|name|text|summary|caption|term|question|header)$/;
        const updatedArgs = Object.fromEntries(Object.entries(initialArgs).filter(([key, value]) => typeof value === 'string' && texts.test(key)).map(([key]) => [key, 'A']));
        if (!Object.keys(updatedArgs).length) return false;
        channel.emit('updateStoryArgs', { storyId, updatedArgs });
        await new Promise((resolve) => setTimeout(resolve, 250));
        return true;
      }, shown.story);
      if (!changed) return [];
      const crashed = await page.evaluate(() => (document.body.classList.contains('sb-show-errordisplay') ? (document.querySelector('#error-message')?.textContent?.split('\n')[0] ?? 'hata ekranı') : ''));
      if (crashed) return [crashed];
      return (await page.evaluate(inspect, rules)).filter(({ rule }) => !before.has(rule)).map(({ detail }) => detail);
    },
  },
  kap: {
    says: 'içinde durduğu bileşenin özel değişkenlerini almıyor',
    only: 'web',
    async run(page, shown) {
      const failed = await show(page, shown, {});
      if (failed) return [failed];
      return page.evaluate(() => {
        const names = [...new Set([...document.styleSheets].flatMap((sheet) => [...sheet.cssRules].flatMap(({ cssText }) => cssText.match(/--_[\w-]+/g) ?? [])))];
        const read = 'color backgroundColor opacity transform display gap padding margin borderWidth borderColor borderRadius outline outlineOffset font lineHeight aspectRatio fill stroke strokeWidth animationDelay animationDuration transitionDelay transitionDuration scrollMargin'.split(' ') as (keyof CSSStyleDeclaration & string)[];
        // Geçiş, değişen değeri yolun başından gösterir. Hepsi tek işte ölçülür: araya ne kare girer ne zamanlayıcı.
        const still = document.head.appendChild(document.createElement('style'));
        still.textContent = '*, ::before, ::after { transition-property: none !important }';
        const outside = document.head.appendChild(document.createElement('style'));
        const measure = () =>
          [...document.body.querySelectorAll('*:not(script, style)')].flatMap((el) => {
            const { x, y, width, height } = el.getBoundingClientRect();
            const parts = [null, '::before', '::after'].map((part) => [part, getComputedStyle(el, part)] as const).filter(([part, style]) => part === null || style.content !== 'none');
            return parts.map(([part, style]) => ({ who: `${el.tagName.toLowerCase()}.${el.classList[0] ?? ''}${part ?? ''}`, look: { yer: [x, y, width, height].map((n) => Math.round(n * 2) / 2).join(' '), ...Object.fromEntries(read.map((key) => [key, String(style[key])])) } as Record<string, string> }));
          });
        const usual = measure();
        /** Bu adlar dışarıdan gelince ilk değişen parça. */
        const change = (given: string[]) => {
          for (const value of ['37px', 'rgb(1, 2, 3)', '7']) {
            outside.textContent = `body { ${given.map((name) => `${name}: ${value}`).join('; ')} }`;
            const now = measure();
            const at = usual.findIndex(({ look }, i) => Object.keys(look).some((key) => look[key] !== now[i]?.look[key]));
            if (at < 0) continue;
            const key = Object.keys(usual[at]!.look).filter((name) => name !== 'yer').find((name) => usual[at]!.look[name] !== now[at]?.look[name]) ?? 'yer';
            return `${usual[at]!.who} ${key}: ${now[at]?.look[key]}, beklenen ${usual[at]!.look[key]}`;
          }
          return null;
        };
        const leaks: string[] = [];
        const search = (given: string[]) => {
          const changed = change(given);
          if (changed === null) return;
          if (given.length === 1) return void leaks.push(`${given[0]} dışarıdan geliyor: ${changed}`);
          search(given.slice(0, given.length >> 1));
          search(given.slice(given.length >> 1));
        };
        search(names);
        still.remove();
        outside.remove();
        return leaks;
      });
    },
  },
};

const index = (await (await fetch(`${base}/index.json`)).json()) as { entries: Record<string, { id: string; type: string }> };
const stories = Object.values(index.entries).filter(({ type }) => type === 'story').map(({ id }) => id);
const chosen = options.only?.split(',') ?? Object.keys(trials).filter((id) => (trials[id]!.only ?? platform) === platform);
const jobs = components
  .filter((component) => component[platform] && (wanted.length === 0 || wanted.includes(component.id)))
  .flatMap((component) => {
    const own = stories.filter((id) => id.startsWith(`${component.id}--`));
    const plain = own.find((id) => /--(default|primary)$/.test(id)) ?? own[0];
    const overview = own.find((id) => id.endsWith('--overview'));
    const opening = component.name in openers ? (openStories[component.name] ?? plain) : undefined;
    return [...new Set([plain, opening, overview])].filter((id) => id !== undefined).map((story) => ({ component, story, plain: story === plain, open: story === opening }));
  });
const unknown = wanted.filter((id) => !components.some((component) => component[platform] && component.id === id));
if (unknown.length) throw new Error(`Bileşen bulunamadı: ${unknown.join(', ')}. Ad belge adresindeki gibi yazılır: date-picker`);
const silent = components.filter((component) => component[platform] && (wanted.length === 0 || wanted.includes(component.id)) && !stories.some((id) => id.startsWith(`${component.id}--`)));

const browser = await chromium.launch(chromiumOptions);
const found: Record<string, { tried: number; problems: { story: string; text: string }[] }> = Object.fromEntries(chosen.map((id) => [id, { tried: 0, problems: [] }]));
const queue = [...jobs];
await Promise.all(
  Array.from({ length: Math.min(Number(options.jobs), queue.length) }, async () => {
    const context = await browser.newContext({ viewport: { width: 700, height: 900 } });
    // React her çizimi geliştirici araçlarının kancasına bildirir. Yenileme eklentisi var olan kancayı sarar, ezmez.
    await context.addInitScript(() => {
      const shared = window as unknown as Record<string, unknown> & { __commits: number };
      shared.__commits = 0;
      shared['__REACT_DEVTOOLS_GLOBAL_HOOK__'] = { renderers: new Map(), supportsFiber: true, inject: () => 1, onScheduleFiberRoot() {}, onCommitFiberRoot: () => void shared.__commits++, onCommitFiberUnmount() {}, checkDCE() {} };
    });
    const page = await context.newPage();
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message.split('\n')[0]!));
    // Geliştirme sunucusu dosya değişince ilk isteği bekletebilir: bir kez daha denenir.
    const open = async (again = true): Promise<void> => {
      try {
        await page.goto(`${base}/iframe.html?id=divider--default&viewMode=story&globals=a11y.manual:!true`, { waitUntil: 'load', timeout: 60_000 });
        await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 60_000 });
      } catch (error) {
        if (!again) throw error;
        await open(false);
      }
    };
    await open();
    for (let job = queue.shift(); job; job = queue.shift()) {
      for (const id of chosen) {
        // Açılan katman yalnızca renge ve ize bakan denemelerde gerekir; öbürlerinde ikinci hikâye aynı şeyi görür.
        errors.length = 0;
        let problems = await trials[id]!.run(page, job).catch(async (error: Error) => {
          await open();
          return [`yarıda kaldı: ${error.message.split('\n')[0]!.slice(0, 200)}`];
        });
        if (problems.length) flat.delete(page);
        if (problems.length) problems = await trials[id]!.run(page, job).catch((error: Error) => [`yarıda kaldı: ${error.message.split('\n')[0]!.slice(0, 200)}`]);
        found[id]!.tried++;
        found[id]!.problems.push(...[...problems, ...errors.slice(0, 1).map((text) => `hata: ${text}`)].map((text) => ({ story: job.story, text })));
        if (problems.length) await open();
      }
    }
    await context.close();
  }),
);
await browser.close();

for (const id of chosen) {
  const { tried, problems } = found[id]!;
  if (problems.length) console.log(`✗ ${id}, ${platform}: ${new Set(problems.map(({ story }) => story)).size} hikâyede sorun (${tried} deneme)\n${problems.map(({ story, text }) => `    ${story}: ${text}`).join('\n')}`);
  else console.log(`✓ ${id}, ${platform}: ${trials[id]!.says} (${tried} deneme)`);
}
if (silent.length) console.log(`✗ Hikâyesi olmayan bileşen: ${silent.map(({ name }) => name).join(', ')}`);
if (options.json) writeFileSync(options.json, JSON.stringify(found, null, 1));
process.exitCode = silent.length || Object.values(found).some(({ problems }) => problems.length) ? 1 : 0;
