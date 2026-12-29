// Kitabın görsellerini açık Storybook'tan alır. Çizim elle yapılmaz: yap/yapma örneği gerçek bileşendir.
//   node apps/kitap/src/gorseller.ts                          hepsi
//   node apps/kitap/src/gorseller.ts button temel-renk        yalnızca bunlar
//   node apps/kitap/src/gorseller.ts ilk-ekran                "30 dakikada soru ekranı" adımlarının resimleri
//   --site dist-site                                          derlenmiş site (önce: node scripts/build-site.ts)
//   --onizleme                                                derleme yerine açık önizleme (6006 ve 6007): yeni hikâyenin kapağı derleme beklemez
//   --yalniz kapak|kural|parca|sahne|marka                    yalnızca bir tür
//   --eksik                                                   yalnızca dosyası olmayanlar
//   --denetle                                                 hiçbir şey yazmaz: açık temadaki görseller bugünkü hâlleriyle aynı mı, eskiyeni söyler
// Gözle aynı kalan görsel yeniden yazılmaz: depo her çekimde büyümez. Hepsi çekilince artık yazılmayan eski görseller silinir.
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import type { Browser, Locator, Page } from 'playwright';
import { PNG } from 'pngjs';
import { chromium, chromiumOptions, pictureDay, picturePlace, steadyWindow } from '../../../scripts/lib/browser.ts';
import type { ComponentDoc } from '../../docs/src/doc.ts';
import { components, root } from '../../../scripts/lib/components.ts';
import { serve } from '../../../scripts/lib/serve.ts';
import { basePath } from '../../../scripts/lib/site.ts';
import { firstStory, screens } from '../../../scripts/kitap.ts';
import { bookPath } from '../../docs/src/doc/urls.ts';
import { stops, type Stop } from './canli/kurulum/adimlar.ts';
import { allBrands, brandsPage } from './markalar.ts';
import { pictureLimit } from './gorsel-siniri.ts';
import { colorsIn, png8 } from './png8.ts';
import { cardOf, cardStep, type Screen } from './sayfalar.ts';
import { valueOf } from './sema.ts';

const { values: options, positionals: only } = parseArgs({
  allowPositionals: true,
  options: {
    site: { type: 'string', default: 'dist-site' },
    onizleme: { type: 'boolean', default: false },
    yalniz: { type: 'string' },
    eksik: { type: 'boolean', default: false },
    denetle: { type: 'boolean', default: false },
  },
});
const served = await serve(resolve(root, options.site), 0, basePath);
const books = options.onizleme ? { web: 'http://127.0.0.1:6006', native: 'http://127.0.0.1:6007' } : { web: `${served.url}/storybook`, native: `${served.url}/native` };
const assets = `${root}kitap/.gitbook/assets/`;
type Theme = 'light' | 'dark';
/** Kapak bir temada eskidiyse öbüründe de eskimiştir: denetim yalnızca açık temaya bakar. */
const themes: readonly Theme[] = options.denetle ? ['light'] : ['light', 'dark'];
/** Koyu temanın görseli aynı adın sonuna `-koyu` alır. */
const named = (name: string, theme: Theme) => `${name}${theme === 'dark' ? '-koyu' : ''}.png`;
/** Çizimin çerçevesini site kendisi koyar; görselde kenar ve köşe kalmaz. Sayfanın yapışan içindekiler satırı uzun çizimin üstüne biner, çekerken gizlenir. */
const frameless = '.doc-rule__side,.doc-rule__stage,.doc-anatomy__stage{border:0!important;border-radius:0!important}.doc-contents{display:none!important}';

let failed = 0;
/** Rengi en çok sapan görsel, 0-255. */
let worst = { file: '', error: 0 };
let written = 0;
/** Bu koşuda çekilen her görsel. Tam koşudan sonra burada olmayan dosya eskidir. */
const taken = new Set<string>();

/** Denetimde bugünkü hâlinden ayrılan görseller. */
const stale: string[] = [];
/** Her sekmenin, elindeki işte ayrı bulduğu görseller. Temiz sekmede de ayrılırsa eskimiş sayılır. */
const suspects = new Map<Page, string[]>();
/** Eskimiş sayılmayanların en çok ayrılanı: eşiğe ne kadar yer kaldığını söyler. */
let nearest = { file: '', share: 0 };
/** İki makinede aynı görsel nokta nokta aynı çıkar; pay, yarım kare geç gelen bir çizim içindir. */
const staleFrom = 0.01;

/** İki görselde ayrılan noktaların payı. Boyları başkaysa hepsi ayrıdır. */
function difference(old: Buffer, next: Buffer): { count: number; share: number } {
  if (old.equals(next)) return { count: 0, share: 0 };
  const [a, b] = [PNG.sync.read(old), PNG.sync.read(next)];
  if (a.width !== b.width || a.height !== b.height) return { count: a.width * a.height, share: 1 };
  let count = 0;
  for (let at = 0; at < a.data.length; at += 4) if ([0, 1, 2, 3].some((part) => Math.abs(a.data[at + part]! - b.data[at + part]!) > 12)) count++;
  return { count, share: count / (a.width * a.height) };
}
/** İki görsel gözle aynı mı? Yazı kenarındaki küçük fark sayılmaz. */
function looksSame(old: Buffer, next: Buffer): boolean {
  const { count, share } = difference(old, next);
  return count <= 20 || share <= 1 / 5000;
}

/** Sayfanın zemini, açık ve koyu. */
const ground = ['light', 'dark'].map((mode) => valueOf('surface.canvas', mode));
/**
 * Görsel küçük paletli PNG'dir (`png8.ts`): düz renk düz kalır, dosya yine küçüktür.
 * Zemin saydamlaşır, onu sayfa kendi rengiyle çizer. Zemin, sol üst köşedeki renktir.
 * Sayfa yeni kaydıysa tarayıcı boş bir kare verebilir: çizim gelene kadar yeniden çekilir, gelmezse iş düşer.
 */
async function save(page: Page, take: () => Promise<Buffer>, file: string): Promise<void> {
  for (let turn = 0; turn < 12; turn++) {
    if (await write(page, await steady(page, take, file), file)) return;
    await page.waitForTimeout(300);
  }
  throw new Error(`${file}: çizim boş kaldı`);
}
/** Sayfa hâlâ boyanıyorsa altı boş bir kare çıkabilir: art arda iki çekim aynı olana kadar beklenir. */
async function steady(page: Page, take: () => Promise<Buffer>, file: string): Promise<Buffer> {
  // Fare son basılan yerde kalır: altına gelen parça, üzerine gelinmiş gibi çizilirdi.
  await page.mouse.move(-10, -10);
  let last = await take();
  for (let turn = 0; turn < 12; turn++) {
    await page.waitForTimeout(120);
    const next = await take();
    if (next.equals(last)) return next;
    last = next;
  }
  throw new Error(`${file}: çizim durmuyor`);
}
/** Görseli yazar. Boş çıkan görseli yazmaz, `false` döner. */
async function write(page: Page, png: Buffer, file: string): Promise<boolean> {
  const [raw, width, height] = await page.evaluate(async (data) => {
    const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
    // Kesirli yükseklikte son sıra yarım boyanır; kenardan 1 px kırpılır.
    const canvas = new OffscreenCanvas(bitmap.width - 2, bitmap.height - 2);
    const context = canvas.getContext('2d')!;
    context.drawImage(bitmap, 0, 0);
    const bytes = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let text = '';
    for (let at = 0; at < bytes.length; at += 32_768) text += String.fromCharCode(...bytes.subarray(at, at + 32_768));
    return [btoa(text), canvas.width, canvas.height] as const;
  }, png.toString('base64'));
  const bytes = Buffer.from(raw, 'base64');
  const corner = `#${bytes.toString('hex', 0, 3)}`;
  const { file: small, error } = png8(new Uint32Array(new Uint8Array(bytes).buffer), width, height, ground.includes(corner));
  if (colorsIn(small) < 2) return false;
  if (error > worst.error) worst = { file, error };
  taken.add(file);
  if (options.denetle) {
    // Eşiyle aynı olduğu için saklanmayan görselin yerinde eşi durur, ona ayrıca bakılır.
    if (!existsSync(assets + file)) return true;
    const { share } = difference(readFileSync(assets + file), small);
    if (share > staleFrom) suspects.get(page)!.push(`${file}: %${(share * 100).toFixed(1)} farklı`);
    else if (share > nearest.share) nearest = { file, share };
    return true;
  }
  if (existsSync(assets + file) && looksSame(readFileSync(assets + file), small)) return true;
  mkdirSync(dirname(assets + file), { recursive: true });
  writeFileSync(assets + file, small);
  written++;
  return true;
}
/** Üstündeki bölümün yüksekliği ya da kaydırma kesirliyse çizim yarım piksel kayık çıkar. İkisi de tam piksele oturur. */
async function onWholePixel(target: Locator): Promise<void> {
  await target.scrollIntoViewIfNeeded();
  await target.evaluate((element) => {
    scrollTo(Math.round(scrollX), Math.round(scrollY));
    const { style } = element as HTMLElement;
    style.left = style.top = '0px';
    if (getComputedStyle(element).position === 'static') style.position = 'relative';
    const { left, top } = element.getBoundingClientRect();
    style.left = `${Math.round(left) - left}px`;
    style.top = `${Math.round(top) - top}px`;
  });
}
const shoot = (page: Page, target: Locator, file: string) =>
  save(page, async () => {
    await onWholePixel(target);
    return target.screenshot({ animations: 'disabled' });
  }, file);

interface Channel {
  emit: (event: string, value: unknown) => void;
  once: (event: string, listener: (value: unknown) => void) => void;
}
/** Her görselin ayarı. Hikâye değişince hepsi yeniden yazılır: yetişkin bir çizimden sonra gelen kapak yetişkin boyunda kalmasın. */
const setup = (theme: Theme) => ({ theme, motion: 'reduce', audience: 'child', locale: 'en' });

/** Storybook bir kez açılır, sonra sayfa yenilenmeden hikâyeden hikâyeye geçilir: yirmi kat hızlıdır. */
async function open(page: Page, base: string, story: string, view: 'story' | 'docs', theme: Theme): Promise<void> {
  const warm = page.url().startsWith(base) && (await page.evaluate(() => '__STORYBOOK_ADDONS_CHANNEL__' in window).catch(() => false));
  if (warm) {
    await page.evaluate(
      async ([storyId, viewMode, globals]) => {
        const channel = (window as unknown as { __STORYBOOK_ADDONS_CHANNEL__: Channel }).__STORYBOOK_ADDONS_CHANNEL__;
        channel.emit('updateGlobals', { globals });
        const done = new Promise((resolve, reject) => {
          channel.once(viewMode === 'docs' ? 'docsRendered' : 'storyRendered', resolve);
          setTimeout(() => reject(new Error(`${storyId} çizilmedi`)), 25_000);
        });
        channel.emit('setCurrentStory', { storyId, viewMode });
        await done;
        scrollTo(0, 0);
      },
      [story, view, setup(theme)] as const,
    );
  } else await page.goto(`${base}/iframe.html?id=${story}&viewMode=${view}&globals=${Object.entries(setup(theme)).map((pair) => pair.join(':')).join(';')}`, { waitUntil: 'load', timeout: 60_000 });
}

async function settle(page: Page): Promise<void> {
  await page.addStyleTag({ content: frameless });
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (const image of document.images) image.loading = 'eager';
    // Gizli kalan resmin çözülmesi hiç bitmeyebilir; en çok sekiz saniye beklenir.
    await Promise.race([Promise.all([...document.images].map((image) => image.decode().catch(() => undefined))), new Promise((done) => setTimeout(done, 8000))]);
  });
  // Bekleme işareti ilk saniyede bilerek görünmez; görselde işaretin kendisi durmalı.
  await page.waitForTimeout((await page.locator('[aria-busy="true"]').count()) ? 1400 : 500);
}

/** Hata ekranının ya da önizlemenin hata örtüsünün görseli çekilmez. Belge sayfasıysa başlığı da bu bileşenin adıdır. */
async function healthy(page: Page, name: string): Promise<void> {
  if (await page.evaluate(() => document.body.classList.contains('sb-show-errordisplay') || document.querySelector('vite-error-overlay') !== null)) throw new Error(`${name}: sayfa açılmadı`);
  const heading = name.includes('--') ? name : await page.locator('#storybook-docs h1').first().textContent();
  if (heading !== name) throw new Error(`${name} yerine ${heading} açıldı`);
}
const docs = new Map(await Promise.all(components.map(async ({ name }) => [name, ((await import(`${root}apps/docs/src/components/${name}/${name}.doc.ts`)) as { default: ComponentDoc }).default] as const)));

/** Yalnızca native olan bileşenin kuralları, native Storybook'un kural hikâyesinden. */
async function nativeRules(page: Page, name: string, id: string, audience: string, theme: Theme): Promise<void> {
  for (const { id: rule, audience: own } of docs.get(name)!.rules)
    for (const [side, ending] of [['do', 'yap'], ['dont', 'yapma']] as const) {
      // Çizim pencere kadar uzar: önce alçak pencerede kendi boyu ölçülür.
      await page.setViewportSize({ width: 360, height: 160 });
      await page.goto(`${books.native}/iframe.html?id=kural--drawing&viewMode=story&globals=theme:${theme};motion:reduce;locale:en;audience:${own ?? audience}&args=component:${name};rule:${rule};side:${side}`);
      await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 30_000 });
      await settle(page);
      await healthy(page, `${name}--${rule}`);
      await page.setViewportSize({ width: 360, height: await page.evaluate(() => Math.min(480, document.documentElement.scrollHeight)) });
      await save(page, () => page.screenshot({ animations: 'disabled' }), `bilesen/${id}/${named(`${rule}-${ending}`, theme)}`);
    }
}
/** Bileşenin belge sayfası: yap/yapma çiftleri iki sütun genişliğinde, parça çizimi telefon genişliğinde. */
async function componentPage(page: Page, name: string, id: string, theme: Theme): Promise<void> {
  const { rules, anatomy } = docs.get(name)!;
  await page.setViewportSize({ width: 800, height: 900 });
  await open(page, books.web, `${id}--belge`, 'docs', theme);
  await page.waitForSelector('.doc-rule__stage', { timeout: 60_000 });
  await settle(page);
  await healthy(page, name);
  if (options.yalniz !== 'parca') {
    const stages = await page.locator('#kurallar .doc-rule__stage').all();
    if (stages.length !== rules.length * 2) throw new Error(`${name}: ${rules.length} kural, ${stages.length} çizim`);
    for (const [index, stage] of stages.entries()) await shoot(page, stage, `bilesen/${id}/${named(`${rules[index >> 1]!.id}-${index % 2 ? 'yapma' : 'yap'}`, theme)}`);
  }
  if (options.yalniz !== 'kural') {
    await page.setViewportSize({ width: 560, height: 900 });
    await settle(page);
    await page.locator('.doc-anatomy__stage').scrollIntoViewIfNeeded();
    // Numaraları sayfanın kendisi yerleştirir. Şehir sahnesi gibi parçalar ekrana gelince iner; numarası çıkana kadar beklenir.
    const numbers = page.locator('.doc-anatomy__stage .doc-anatomy__number');
    for (let waited = 0; waited < 40 && (await numbers.count()) < anatomy.parts.length; waited++) await page.waitForTimeout(200);
    await page.waitForTimeout(1300);
    if ((await numbers.count()) < anatomy.parts.length) throw new Error(`${name}: ${anatomy.parts.length} parçanın ${await numbers.count()} tanesi çizimde`);
    await shoot(page, page.locator('.doc-anatomy__stage').first(), `bilesen/${id}/${named('parcalar', theme)}`);
  }
}
/** Kapağın eki ve genişliği. Telefon için çizilen ekranın geniş kapağı yoktur, site de onu telefon genişliğinde gösterir. */
const coverSizes = (native: boolean, phone: boolean) => (native ? ([['-native', 358]] as const) : phone ? ([['-dar', 358]] as const) : ([['', 720], ['-dar', 358]] as const));
/** Canlı örneğin kapağı: çerçeve yüklenene kadar tam onun yerinde durur. */
async function poster(page: Page, story: string, theme: Theme, native: boolean, phone: boolean, [min, max]: readonly [number, number]): Promise<void> {
  for (const [index, [ending, width]] of coverSizes(native, phone).entries()) {
    await page.setViewportSize({ width, height: min });
    if (index === 0) await open(page, native ? books.native : books.web, story, 'story', theme);
    await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 30_000 });
    // Bekleme ekranının ilk saniyesi boştur: kapağın boyu, içerik belirince ölçülür. Ne yazısı ne çizimi olan bileşen (Skeleton) beklemeden sonra da çekilir.
    await page.waitForFunction(() => {
      const root = document.querySelector<HTMLElement>('#storybook-root')!;
      return root.innerText.trim() || [...root.querySelectorAll('svg, img, canvas')].some((part) => part.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
    }, null, { timeout: 2500 }).catch(() => undefined);
    // Başlığı baştan görünen bekleme ekranında yukarıdaki koşul hemen tutar: bekleyen Tofy ayrıca beklenir.
    if (story.endsWith('--loading')) await page.waitForTimeout(1400);
    await settle(page);
    await healthy(page, story);
    // Ekranı kaplayan bileşen pencere yükselince Tofy'yi büyütür ve daha çok yer ister: boyu oturana kadar yeniden ölçülür.
    for (let shown = min, turn = 0; turn < 4; turn++) {
      // Öğesine bağlı balon sabit durur ve sayfanın boyuna girmez. Pencerenin altına değen katman pencereyi doldurur, boyu o vermez.
      const height = Math.min(max, await page.evaluate(() => Math.ceil(Math.max(document.documentElement.scrollHeight, ...[...document.querySelectorAll('#storybook-root *')].flatMap((part) => {
        const { bottom } = part.getBoundingClientRect();
        return bottom > innerHeight + 1 && getComputedStyle(part).position === 'fixed' ? [bottom + 24] : [];
      })))));
      if (height <= shown) break;
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(200);
      shown = height;
    }
    // Cevaptan sonra odak butona gider ve klavyede olduğu gibi halkası görünür. Dokunan çocuk o halkayı görmez.
    if (min === max || story.startsWith('feedback-bar--')) await page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur());
    await save(page, () => page.screenshot({ animations: 'disabled' }), `kapak/${named(`${story}${ending}`, theme)}`);
  }
}

/** Kartında sonraki adımı duran ekran. Hikâye her seferinde baştan açılır: basılmış hâli öteki çekime kalmaz. */
async function nextStep(page: Page, screen: Screen, theme: Theme): Promise<void> {
  await page.goto('about:blank');
  await page.setViewportSize({ width: 358, height: 760 });
  await open(page, books.web, screen.story, 'story', theme);
  const button = page.getByRole('button', { name: cardStep[screen.id]! });
  await button.click();
  await button.waitFor({ state: 'detached' });
  await settle(page);
  await healthy(page, screen.story);
  await page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur());
  await save(page, () => page.screenshot({ animations: 'disabled' }), named(cardOf(screen).replace('.png', ''), theme));
  await page.goto('about:blank');
}

/** Temel sayfalardan alınan gerçek bileşenli çizimler. Boş adın çizimi kitapta kullanılmaz. Ölçek ve palet gibi şemalar SVG'dir, onları scripts/kitap.ts çizer. */
const foundations: Record<string, { selector: string; names: string[]; width: number; press?: string }[]> = {
  // Ekran cevaplanmış hâliyle durur: ilerleme, doğru şık ve çubuktaki Tofy birlikte görünür.
  baslangic: [{ selector: '.doc-steplist .doc-recipe__stage .ds-safe-area-screen', names: ['ilk-ekran'], width: 390, press: '.doc-steplist .doc-recipe__stage .ds-answer-option:nth-of-type(2)' }],
  ilkeler: [{ selector: '.doc-rule__stage', names: ['cikis-yap', 'cikis-yapma', 'henuz-degil-yap', 'henuz-degil-yapma', 'damga-yap', 'damga-yapma'], width: 800 }],
  renk: [
    { selector: '.doc-rule__stage', names: ['tek-buton-yap', 'tek-buton-yapma', 'kelime-yap', 'kelime-yapma', 'sari-yap', 'sari-yapma'], width: 800 },
    { selector: '.doc-vision__view > :first-child', names: ['gorme-normal', 'gorme-gri', '', 'gorme-doteranopi', ''], width: 390 },
  ],
  'koyu-mod': [
    { selector: '.doc-compare .doc-live', names: ['ekran-acik', 'ekran-koyu'], width: 390 },
    { selector: '#isikli .doc-live', names: ['isikli'], width: 560 },
    { selector: '#ic-ice .doc-live', names: ['ic-ice'], width: 390 },
    { selector: '.doc-rule__stage', names: ['elle-renk-yap', 'elle-renk-yapma'], width: 800 },
  ],
  yazi: [
    { selector: '.doc-rule__stage', names: ['soru-yap', 'soru-yapma', 'uzun-yap', 'uzun-yapma'], width: 800 },
    { selector: '#buyutme .doc-live', names: ['yuzde-100', 'yuzde-200'], width: 390 },
  ],
  bosluk: [
    { selector: '#kontrol .doc-live', names: ['yukseklikler'], width: 390 },
    { selector: '#dokunma .doc-live', names: ['dokunma'], width: 390 },
    { selector: '.doc-rule__stage', names: ['ayni-boy-yap', 'ayni-boy-yapma'], width: 800 },
  ],
  hareket: [{ selector: '.doc-rule__stage', names: ['tek-hareket-yap', 'tek-hareket-yapma'], width: 800 }],
  tofy: [{ selector: '.doc-rule__stage', names: ['oran-yap', 'oran-yapma'], width: 800 }],
  ikonlar: [{ selector: '.doc-rule__stage', names: ['yazili-yap', 'yazili-yapma'], width: 800 }],
  cizimler: [{ selector: '.doc-rule__stage', names: ['damga-yap', 'damga-yapma'], width: 800 }],
  dil: [{ selector: '.doc-rule__stage', names: ['adim-yap', 'adim-yapma', 'buton-yap', 'buton-yapma', 'mesaj-yap', 'mesaj-yapma'], width: 800 }],
  erisilebilirlik: [{ selector: '.doc-rule__stage', names: ['sonuc-yap', 'sonuc-yapma', 'ad-yap', 'ad-yapma'], width: 800 }],
};

/** Kitabın temel sayfasının Storybook'taki eşi. Eşlemeyi iki sitenin ortak kuralı bilir (`bookPath`). */
async function twinPage(id: string): Promise<string> {
  const { entries } = (await (await fetch(`${books.web}/index.json`)).json()) as { entries: Record<string, unknown> };
  const twin = Object.keys(entries).find((page) => page.endsWith('--belge') && bookPath(page) === (id === 'baslangic' ? 'baslangic/' : `temeller/${id}/`));
  if (!twin) throw new Error(`temel/${id}: Storybook'ta eşi yok`);
  return twin;
}

async function foundation(page: Page, id: string, theme: Theme): Promise<void> {
  const story = await twinPage(id);
  for (const { selector, names, width, press } of foundations[id]!) {
    await page.setViewportSize({ width, height: 900 });
    await open(page, books.web, story, 'docs', theme);
    await page.waitForSelector(selector, { timeout: 60_000 });
    await settle(page);
    await healthy(page, story);
    // İki tema üst üste duran karşılaştırmada üstteki kırpılır; ikisi de tam görünsün.
    await page.addStyleTag({ content: '.doc-compare__top{position:static;clip-path:none}.doc-compare__line,.doc-compare__range{display:none}' });
    if (press) {
      await page.locator(press).first().click();
      await page.waitForTimeout(1500);
    }
    const found = await page.locator(selector).all();
    if (found.length !== names.length) throw new Error(`temel-${id}: ${selector} ${names.length} yerine ${found.length} tane`);
    for (const [index, target] of found.entries()) if (names[index]) await shoot(page, target, `temel/${id}/${named(names[index]!, theme)}`);
  }
}

/** Aynı ekran bütün markalarda, yan yana. Her marka kendi derlemesinden gelir. */
async function brandsTogether(page: Page, theme: Theme): Promise<void> {
  await brandsPage(page, served.url, 'ekranlar-cevap--correct', theme, { width: 1200, height: 760, scale: 0.86 });
  await save(page, () => page.screenshot({ animations: 'disabled' }), `marka/${named('uc-marka', theme)}`);
}

/** `files` işin yazdığı dosyalardır: `--eksik` onlara bakar. */
type Job = { name: string; files: string[]; native?: boolean; run: (page: Page) => Promise<void> };
/** Bileşenin doğru ve yanlış çizimleri. */
/** "Şimdi böyle" resmi kitaptaki telefondan çekilir: "30 dakikada soru ekranı" sayfasındaki kodun o adımda kurduğu ekran. Kitap önce derlenmiş olmalıdır. */
async function builtStep(page: Page, at: number, { name, from, to }: NonNullable<Stop['picture']>, theme: Theme): Promise<void> {
  const width = 342; // token-dışı: telefonda yazı sütununun eni
  await page.setViewportSize({ width, height: 760 });
  await page.goto(`${served.url}/varlik/canli/telefon.html?durak=${at}&tema=${theme}`);
  const edge = async (selector: string) => (await page.locator(selector).boundingBox({ timeout: 15_000 }))!;
  await page.locator(to).waitFor({ timeout: 15_000 });
  await page.waitForTimeout(900);
  // Alttaki çubuk şıkların hemen altına gelir: pencere ikisi kadar uzundur.
  if (to === '.ds-feedback-bar') {
    const options = await edge(from);
    await page.setViewportSize({ width, height: Math.ceil(options.y + options.height + (await edge(to)).height + 72) });
    await page.waitForTimeout(300);
  }
  await settle(page);
  const [top, last] = [(await edge(from)).y - 16, await edge(to)];
  const bottom = to === '.ds-feedback-bar' ? page.viewportSize()!.height : last.y + last.height + 16;
  await save(page, () => page.screenshot({ animations: 'disabled', clip: { x: 0, y: Math.max(0, top), width, height: bottom - Math.max(0, top) } }), `temel/baslangic/${named(`ilk-ekran-${name}`, theme)}`);
  await page.setViewportSize({ width: 800, height: 900 });
}

const ruleFiles = (name: string, id: string, theme: Theme) => docs.get(name)!.rules.flatMap((rule) => ['yap', 'yapma'].map((side) => `bilesen/${id}/${named(`${rule.id}-${side}`, theme)}`));
const wanted = (id: string) => only.length === 0 || only.includes(id);
const kind = (name: string) => !options.yalniz || options.yalniz === name;
const jobs: Job[] = [];
const cover = (story: string, native: boolean, theme: Theme, size: readonly [number, number], phone = false) =>
  jobs.push({ name: `${story} ${native ? 'native ' : ''}${theme}`, files: [`kapak/${named(`${story}${coverSizes(native, phone)[0][0]}`, theme)}`], native, run: (page) => poster(page, story, theme, native, phone, size) });
for (const theme of themes) {
  for (const { name, id, web, native, audience } of components.filter((component) => wanted(component.id))) {
    if (web && (kind('kural') || kind('parca'))) jobs.push({ name: `${id} belge ${theme}`, files: [`bilesen/${id}/${named('parcalar', theme)}`, ...ruleFiles(name, id, theme)], run: (page) => componentPage(page, name, id, theme) });
    if (!web && kind('kural')) jobs.push({ name: `${id} kurallar ${theme}`, files: ruleFiles(name, id, theme), native: true, run: (page) => nativeRules(page, name, id, audience.includes('child') ? 'child' : 'adult', theme) });
    if (!kind('kapak')) continue;
    const story = `${id}--${firstStory(name)}`;
    // Ekranı kaplayan bu dört bileşenin boyu pencereden gelir.
    const least = ['AppOpening', 'KeyboardAwareForm', 'LoadingState', 'PullToRefresh'].includes(name) ? 360 : 120;
    if (web) cover(story, false, theme, [least, 640]);
    if (native) cover(story, true, theme, [least, 640]);
  }
  if (kind('sahne'))
    for (const id of Object.keys(foundations).filter((page) => wanted(`temel-${page}`)))
      jobs.push({ name: `temel-${id} ${theme}`, files: foundations[id]!.flatMap(({ names }) => names.filter(Boolean).map((shot) => `temel/${id}/${named(shot, theme)}`)), run: (page) => foundation(page, id, theme) });
  if (kind('sahne') && wanted('ilk-ekran'))
    for (const [at, { picture }] of stops.entries()) if (picture) jobs.push({ name: `ilk ekran, ${picture.name} ${theme}`, files: [`temel/baslangic/${named(`ilk-ekran-${picture.name}`, theme)}`], run: (page) => builtStep(page, at, picture, theme) });
  if (kind('marka') && wanted('marka')) jobs.push({ name: `üç marka ${theme}`, files: [`marka/${named('uc-marka', theme)}`], run: (page) => brandsTogether(page, theme) });
  if (kind('kapak'))
    for (const screen of screens().filter(({ id }) => wanted(id))) {
      // Bütün ekranlar aynı telefon boyundadır: yan yana duran kapaklar tek hizada kalır. Uzun ekranın devamı alttaki çubuğun arkasındadır.
      for (const { id: story, web, native } of screen.stories) for (const phone of [false, true]) if (phone ? native : web) cover(story, phone, theme, [760, 760], screen.phone);
      if (cardStep[screen.id]) jobs.push({ name: `${screen.id} kart ${theme}`, files: [named(cardOf(screen).replace('.png', ''), theme)], run: (page) => nextStep(page, screen, theme) });
    }
}
if (options.eksik) jobs.splice(0, jobs.length, ...jobs.filter(({ files }) => files.some((file) => !existsSync(assets + file) && !existsSync(assets + file.replace('-native', '').replace(/(-koyu)?\.png$/, '-dar$1.png')))));
// Bazı resimler kitaptaki canlı telefondan ve öbür markaların derlemesinden gelir. Eksikse işin sonunda değil, baştan söylenir.
for (const [job, file] of [['ilk ekran', 'varlik/canli/telefon.html'], ['üç marka', `marka/${allBrands[1]}/storybook/iframe.html`]] as const)
  if (!options.onizleme && jobs.some(({ name }) => name.startsWith(job)) && !existsSync(resolve(root, options.site, file)))
    throw new Error(`${options.site} içinde ${file} yok. Önce: node scripts/build-site.ts --out ${options.site}`);
// Bir sekme web'de, öteki native'de başlar: Storybook'lar arasında gidip gelinmez.
jobs.sort((a, b) => Number(a.native ?? false) - Number(b.native ?? false));

async function worker(browser: Browser, next: () => Job | undefined): Promise<void> {
  const fresh = async () => {
    const page = await browser.newPage({ viewport: { width: 800, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce', ...picturePlace });
    await steadyWindow(page);
    await page.clock.setFixedTime(pictureDay);
    return page;
  };
  let page = await fresh();
  for (let job = next(); job; job = next()) {
    for (let turn = 1; ; turn++) {
      try {
        suspects.set(page, []);
        await job.run(page);
        const found = suspects.get(page)!;
        if (found.length && turn < 2) throw new Error('ayrılan görsel ikinci kez çekilir');
        stale.push(...found);
        break;
      } catch (error) {
        // Geliştirme sunucusu ilk istekte yavaş kalabilir; temiz bir sekmede bir kez daha denenir. Eskimiş görsel ikisinde de ayrılır.
        if (turn < 2) {
          await page.close();
          page = await fresh();
          continue;
        }
        failed++;
        console.log(`✗ ${job.name}: ${(error as Error).message.split('\n')[0]}`);
        break;
      }
    }
    if (jobs.length % 50 === 0 && jobs.length) console.log(`${jobs.length} iş kaldı`);
  }
  await page.close();
}

/**
 * Aynı kapak iki kez saklanmaz: telefon kapağıyla gözle aynı olan native kapağı ve
 * telefon kapağının sağına yalnızca boş zemin ekleyen geniş kapak silinir. Site o zaman telefon kapağını gösterir.
 */
async function dropTwins(page: Page): Promise<void> {
  const read = (file: string) => readFileSync(`${assets}kapak/${file}`).toString('base64');
  const same = async (file: string, twin: string) => {
    if (!existsSync(`${assets}kapak/${file}`) || !existsSync(`${assets}kapak/${twin}`)) return false;
    const share = await page.evaluate(async (pictures) => {
      const [one, two] = await Promise.all(
        pictures.map(async (data) => {
          const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
          const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d')!;
          context.drawImage(bitmap, 0, 0);
          return context.getImageData(0, 0, bitmap.width, bitmap.height);
        }),
      );
      if (one!.height !== two!.height) return 1;
      let differs = 0;
      for (let y = 0; y < one!.height; y++)
        for (let x = 0; x < one!.width; x++) {
          // Telefon kapağının dışında kalan yer onun zeminiyle karşılaştırılır.
          const mine = one!.data[(y * one!.width + x) * 4 + 1]!;
          const other = two!.data[(x < two!.width ? y * two!.width + x : 0) * 4 + 1]!;
          if (Math.abs(mine - other) > (x < two!.width ? 48 : 8)) differs++;
        }
      return differs / (one!.width * one!.height);
    }, [read(file), read(twin)]);
    return share < 0.002;
  };
  const dark = (file: string) => file.replace('.png', '-koyu.png');
  for (const twin of readdirSync(`${assets}kapak`).filter((name) => name.endsWith('-dar.png')))
    for (const file of [twin.replace('-dar', '-native'), twin.replace('-dar', '')])
      if ((await same(file, twin)) && (await same(dark(file), dark(twin)))) for (const name of [file, dark(file)]) unlinkSync(`${assets}kapak/${name}`);
}

const size = (folder: string): number =>
  existsSync(folder) ? readdirSync(folder, { withFileTypes: true, recursive: true }).reduce((sum, entry) => sum + (entry.name.endsWith('.png') ? statSync(`${entry.parentPath}/${entry.name}`).size : 0), 0) : 0;

// Tarayıcı harfi tam piksele oturtunca yazının eni makineye göre değişir: aynı kapak iki makinede başka çıkar, sığan satır taşar.
// Yazının kenarını renkli alt piksellerle çizmek de makinenin ayarına bağlıdır; ikisi de kapalıdır.
const browser = await chromium.launch({ ...chromiumOptions, args: [...(chromiumOptions.args ?? []), '--font-render-hinting=none', '--disable-lcd-text'] });
// Bilgisayarda başka işler de çalışır: aynı anda en çok üç sayfa.
await Promise.all([worker(browser, () => jobs.shift()), worker(browser, () => jobs.shift()), worker(browser, () => jobs.pop())]);
if (!options.denetle) await dropTwins(await browser.newPage());
// Denetim yalnızca bakar: koyu temayı çekmediği için burada kalsa onu fazlalık sanıp silerdi.
if (!options.denetle && !failed && only.length === 0 && !options.yalniz && !options.eksik)
  for (const entry of readdirSync(assets, { withFileTypes: true, recursive: true })) {
    const file = `${entry.parentPath}/${entry.name}`.replaceAll('//', '/');
    if (entry.isFile() && entry.name.endsWith('.png') && !taken.has(file.slice(assets.length))) unlinkSync(file);
  }
await browser.close();
served.close();
if (options.denetle) {
  console.log(stale.length ? `${stale.length} görsel eskimiş:\n${stale.map((what) => `✗ ${what}`).join('\n')}\nYeniden çekin: node apps/kitap/src/gorseller.ts --site ${options.site}` : `${taken.size} görselin hepsi bugünkü hâliyle aynı. En çok ayrılan: %${(nearest.share * 100).toFixed(1)} ${nearest.file}`);
  process.exit(failed || stale.length ? 1 : 0);
}
const total = size(assets);
console.log(`${written} görsel yazıldı. Çekilen görsellerin toplamı ${(total / 1e6).toFixed(2)} MB, sınır ${pictureLimit / 1e6} MB. En çok sapan renk ${worst.error.toFixed(2)}/255: ${worst.file}`);
if (failed || total > pictureLimit) process.exitCode = 1;
