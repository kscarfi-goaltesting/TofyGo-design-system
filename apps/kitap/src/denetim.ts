// Derlenmiş kitabı tarayıcıda denetler: kırık bağlantı, axe, yatay taşma, konsol hatası, küçük yazı, küçük hedef ve sayfa düzeni.
//
//   node apps/kitap/src/denetim.ts [--base http://… | --site dist-site] [--hepsi] [--resim <klasör>] [--jobs 4]
//
// Adres verilmezse sitenin derlemesi (önce: node scripts/build-site.ts) boş bir kapıdan sunulur.
import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import type { Browser, Page } from 'playwright';
import { launch, patientFetch } from '../../../scripts/lib/live-site.ts';
import { serve } from '../../../scripts/lib/serve.ts';
import { basePath, root } from '../../../scripts/lib/site.ts';
import { components } from '../../../scripts/lib/components.ts';
import { read } from './kitap.ts';
import { valueOf } from './sema.ts';

const { values: options } = parseArgs({ options: { base: { type: 'string' }, site: { type: 'string', default: 'dist-site' }, resim: { type: 'string' }, hepsi: { type: 'boolean', default: false }, jobs: { type: 'string', default: '4' } } });
const need = createRequire(`${root}/packages/react/package.json`);
const axe = readFileSync(need.resolve('axe-core/axe.min.js'), 'utf8');

/** Her sayfa türünden örnekler. `alert` ve `button-group` ilk ekrana en zor sığan bileşen sayfalarıdır. */
const samples = ['', 'bilesenler/grup-acilir-katman/', 'baslangic/', 'baslangic/kurulum/', 'baslangic/ilk-ekran/', 'baslangic/sik-sorulanlar/', 'temeller/', 'temeller/ilkeler/', 'temeller/renk/', 'temeller/cizimler/', 'temeller/token-listesi/', 'temeller/tofy-hareketleri/', 'hareket/', 'hareket/damga/', 'bilesenler/', 'bilesenler/grup-soru/', 'bilesenler/button/', 'bilesenler/answer-group/', 'bilesenler/alert/', 'bilesenler/button-group/', 'bilesenler/table/', 'temeller/ikonlar/', 'ekranlar/', 'ekranlar/soru/', 'metin/yasak-sozler/', 'yapay-zeka/', 'katki/', 'surumler/', 'olmayan-sayfa/'];
const paths = options.hepsi ? [...read().pages.map(({ slug }) => slug), 'olmayan-sayfa/'] : samples;

const served = options.base ? undefined : await serve(resolve(root, options.site), 0, basePath);
const home = `${options.base ?? served!.url}/`;
const problems: string[] = [];
let checked = 0;
if (options.resim) mkdirSync(options.resim, { recursive: true });

/** Yana taşan öğeler. Kendi içinde kayan ya da taşanı kesen kutunun içi sayılmaz. */
const overflow = (page: Page) =>
  page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth <= width) return [];
    const held = (element: Element | null): boolean => !!element && element !== document.body && (getComputedStyle(element).overflowX !== 'visible' || held(element.parentElement));
    return [...document.querySelectorAll('body *')].filter((element) => element.getBoundingClientRect().right > width + 1 && !held(element.parentElement)).slice(0, 4).map((element) => `${element.tagName.toLowerCase()}.${element.getAttribute('class') ?? ''}`);
  });
/** 15 px altında yazı ve 24 px altında hedef (WCAG 2.5.8); çubuk ve menüde 40 px. */
const small = (page: Page) =>
  page.evaluate(() => {
    const found: string[] = [];
    const visible = (element: Element) => element.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const parent = node.parentElement!;
      if (!node.textContent!.trim() || parent.closest('svg, script, style, .gizli') || !visible(parent)) continue;
      const size = parseFloat(getComputedStyle(parent).fontSize);
      if (size < 14.99) found.push(`${size.toFixed(1)} px yazı: ${node.textContent!.trim().slice(0, 30)}`);
    }
    for (const target of document.querySelectorAll('button, summary, .dugme, .git, .kart, .sira__yon')) {
      if (!visible(target)) continue;
      const { width, height } = target.getBoundingClientRect();
      if (width && Math.min(width, height) < 47.5) found.push(`${Math.round(width)}×${Math.round(height)} hedef: ${(target.textContent || target.getAttribute('aria-label') || '').trim().slice(0, 30)}`);
    }
    return [...new Set(found)].slice(0, 5);
  });

/** Sayfa düzeninin sözleri: bileşen ilk ekranda tanınır, kod kutunun kenarında kesilmez, ekran kartı okunur, token listesi kısadır ve renk karesi kodundan ayrılmaz. */
const layout = (page: Page) =>
  page.evaluate(() => {
    const found: string[] = [];
    const seen = (element: Element) => element.checkVisibility();
    const box = (element: Element | undefined) => element?.getBoundingClientRect();
    if (document.querySelector('[data-bilesen]')) {
      const when = box(document.querySelector('#ne-zaman-kullanilir ~ ul > li') ?? undefined);
      const picture = box([...document.querySelectorAll('.canli__resim img')].find(seen));
      if (!when || when.bottom > innerHeight) found.push('"Ne zaman kullanılır" ilk ekranda değil');
      if (!picture || innerHeight - picture.top < 96) found.push('örneğin resmi ilk ekranda değil');
    }
    const cut = [...document.querySelectorAll('.kod pre')].filter((code) => seen(code) && code.scrollWidth > code.clientWidth + 1);
    if (cut.length) found.push(`${cut.length} kod kutusunda satır kesiliyor`);
    /** Resmin kutusu değil, içinde çizilen genişliği: sığdırılan dikey resim geniş kutuda ince bir şerit kalır. */
    const drawn = (image: Element) => {
      const { width, height } = box(image)!;
      return getComputedStyle(image).objectFit === 'cover' ? width : Math.min(width, (height * Number(image.getAttribute('width'))) / Number(image.getAttribute('height')));
    };
    const narrow = [...document.querySelectorAll('.kart__resim img[src*="ekranlar-"]')].filter((image) => seen(image) && drawn(image) < 240);
    if (narrow.length) found.push(`${narrow.length} ekran kartında resim 240 px'ten dar`);
    if (document.querySelector('.suzgec')) {
      if (document.documentElement.scrollHeight > 8 * innerHeight) found.push(`liste ${document.documentElement.scrollHeight} px, sekiz ekrandan uzun`);
      const families = [...document.querySelectorAll('details')];
      for (const family of families) family.open = true;
      const split = [...document.querySelectorAll('code:has(> .renk)')].filter((code) => code.getClientRects().length > 1);
      if (split.length) found.push(`${split.length} renk karesi kodundan ayrı satırda`);
      for (const family of families) family.open = false;
    }
    return found;
  });

/** Axe'ın bulduğu ihlaller. */
async function rules(page: Page): Promise<string[]> {
  await page.evaluate(axe);
  return page.evaluate(async () => {
    const { violations } = await (window as unknown as { axe: { run: (context: unknown, options: unknown) => Promise<{ violations: { id: string; nodes: { target: string[]; failureSummary?: string }[] }[] }> } }).axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] });
    return violations.map(({ id, nodes }) => `${id} (${nodes.length}): ${nodes[0]!.target.join(' ')} ${(nodes[0]!.failureSummary ?? '').split('\n').slice(1, 2).join('').trim()}`);
  });
}

interface Look { path: string; theme: 'light' | 'dark'; width: number; zoom?: number }
async function visit(browser: Browser, { path, theme, width, zoom = 1 }: Look): Promise<void> {
  const context = await browser.newContext({ viewport: { width, height: width < 600 ? 844 : 800 }, colorScheme: theme, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const where = `${path || '(kapak)'} ${theme} ${width}${zoom > 1 ? ` %${zoom * 100} yazı` : ''}`;
  page.on('console', (message) => {
    if (message.type() === 'error' && !(path.startsWith('olmayan') && message.text().includes('404'))) problems.push(`${where}: konsol: ${message.text()}`);
  });
  page.on('pageerror', (error) => problems.push(`${where}: hata: ${error.message}`));
  await page.goto(home + path, { waitUntil: 'load' });
  if (zoom > 1) await page.addStyleTag({ content: `html{font-size:${zoom * 100}%}` });
  await page.evaluate(() => document.fonts.ready);
  const over = await overflow(page);
  if (over.length) problems.push(`${where}: yana taşıyor: ${over.join(', ')}`);
  checked++;
  if (zoom === 1 && width >= 390) {
    for (const text of [...(await layout(page)), ...(await small(page))]) problems.push(`${where}: ${text}`);
    for (const text of await rules(page)) problems.push(`${where}: axe ${text}`);
    if (options.resim) await page.screenshot({ path: `${options.resim}/${(path || 'kapak').replaceAll('/', '_')}-${theme}-${width}.png` });
  }
  if (theme === 'light' && width === 1280) for (const address of await addresses(page)) (linked.get(address) ?? linked.set(address, new Set()).get(address)!).add(path || '(kapak)');
  await context.close();
}

/** Sayfanın siteye giden bütün adresleri: bağlantılar, görseller ve istenince açılan canlı örnekler. `data-ad` tablo sütununun adıdır ("2.0.0" gibi), adres değildir. */
const linked = new Map<string, Set<string>>();
const addresses = (page: Page) =>
  page.evaluate((start) => {
    const found = [...document.querySelectorAll('*')].flatMap((element) => [...element.attributes].filter(({ name, value }) => /^(href|src|srcset|data-(?!ad$))/.test(name) && /^(\.|https?:|#|\/|[\w-]+\/|[\w-]+\.\w+)/.test(value)).map(({ value }) => value));
    return [...new Set(found.filter((value) => !/\s|^#$/.test(value)).map((value) => new URL(value, location.href).href))].filter((address) => address.startsWith(start));
  }, home);

/** Her adres açılır: dosya yerindedir, sayfadaki başlık ve Storybook'taki hikâye gerçekten vardır. */
async function follow(): Promise<number> {
  const stories = Object.fromEntries(await Promise.all((['storybook', 'native'] as const).map(async (name) => [name, new Set(Object.keys(((await (await patientFetch(`${home}${name}/index.json`)).json()) as { entries: object }).entries))] as const)));
  const files = new Map<string, Promise<{ status: number; text: string }>>();
  const load = (address: string) => files.get(address) ?? files.set(address, patientFetch(address).then(async (answer) => ({ status: answer.status, text: /html/.test(answer.headers.get('content-type') ?? '') ? await answer.text() : '' }))).get(address)!;
  for (const [address, from] of linked) {
    const { pathname, searchParams, hash, origin } = new URL(address);
    const { status, text } = await load(origin + pathname);
    // 404 ekranının kendi içindeki bağlantı ("İçeriğe geç") olmayan adresi gösterir.
    if (hash && pathname.endsWith('/olmayan-sayfa/')) continue;
    const [, book] = /\/(storybook|native)\/(?:iframe\.html)?$/.exec(pathname) ?? [];
    const id = searchParams.get('id') ?? searchParams.get('path')?.split('/').at(-1);
    const what = status !== 200 ? `${status}` : book && id && !stories[book]!.has(id) ? `Storybook'ta "${id}" yok` : hash.length > 1 && !book && text && !new RegExp(`id="?${decodeURIComponent(hash.slice(1)).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["\\s>]`).test(text) ? `sayfada ${hash} başlığı yok` : '';
    if (what) problems.push(`kırık bağlantı: ${address.slice(home.length)} (${what}), ${[...from].slice(0, 3).join(', ')}${from.size > 3 ? ` ve ${from.size - 3} sayfa daha` : ''}`);
  }
  return linked.size;
}

const browser = await launch(home);
const looks: Look[] = [
  ...(['light', 'dark'] as const).flatMap((theme) => [390, 1280].flatMap((width) => paths.map((path) => ({ path, theme, width })))),
  ...paths.map((path) => ({ path, theme: 'light' as const, width: 320 })),
  // Büyük yazı her düzende denenir: telefonda, tek sütunlu tablette ve menünün göründüğü masaüstünde.
  ...[390, 820, 1280].flatMap((width) => paths.map((path) => ({ path, theme: 'light' as const, width, zoom: 2 }))),
];
await Promise.all(Array.from({ length: Number(options.jobs) }, async () => {
  for (let look = looks.shift(); look; look = looks.shift()) await visit(browser, look);
}));
const followed = await follow();

// Basılan ve yazılan yerler yavaş ağda denenir: yayındaki sitede dosya geç gelir, hızlı makinede görünmeyen yarış orada düşer.
served?.slow(300);

// Açılan parçalar: arama, çekmece ve sayfa içi başlıklar. Arama klavyeyle gezilir.
for (const colorScheme of ['light', 'dark'] as const) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme, permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await context.newPage();
  const asked: string[] = [];
  page.on('request', (request) => asked.push(request.url()));
  const look = async (name: string) => {
    await page.waitForTimeout(400);
    checked++;
    for (const text of await rules(page)) problems.push(`${name} ${colorScheme}: axe ${text}`);
  };
  await page.goto(`${home}bilesenler/button/`);
  await page.locator('[data-ara]').hover();
  if (asked.some((url) => url.endsWith('arama.json'))) problems.push(`arama ${colorScheme}: liste arama açılmadan indi`);
  await page.keyboard.press('/');
  await page.keyboard.type('takvim');
  await page.locator('#ara-0').waitFor();
  await look('arama');
  await page.keyboard.press('ArrowDown');
  const target = await page.locator('#ara-1').evaluate((link) => (link as HTMLAnchorElement).href);
  await page.keyboard.press('Enter');
  await page.waitForURL(target);
  await page.locator('.ust__menu').click();
  await look('çekmece');
  await page.keyboard.press('Escape');
  await page.locator('.icindekiler__ac').click();
  await look('bu sayfada');
  // Yanlış yazılan söz çıkmaza girmez: en yakın adlar önerilir.
  await page.goto(`${home}bilesenler/button/`);
  await page.keyboard.press('/');
  await page.keyboard.type('dialg');
  await page.locator('#ara-0').waitFor();
  if (!(await page.locator('.ara__soz').textContent())?.includes('En yakın adlar') || !(await page.locator('#ara-0').getAttribute('href'))?.endsWith('bilesenler/dialog/')) problems.push(`arama ${colorScheme}: "dialg" yazınca Dialog önerilmedi`);
  await look('arama önerisi');
  // Sığmayan sonuçların satırı klavyeyle de basılır: hepsi gelir, seçim ilk yeni satıra geçer.
  await page.locator('.ara input').fill('buton');
  await page.locator('[data-kalan]').waitFor();
  await page.keyboard.press('ArrowUp');
  await look('kalan sonuçlar');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  const lines = await page.locator('.ara__satir').count();
  if ((await page.locator('[data-kalan]').count()) || !(await page.locator('.ara__soz').textContent())?.startsWith(`${lines} sonuç`) || (await page.evaluate(() => document.activeElement?.getAttribute('aria-activedescendant'))) !== 'ara-12') problems.push(`arama ${colorScheme}: “Kalan sonuçları göster” ${lines} satır getirdi`);
  // Adı kodda geçen satır kopyalanır: alandan Tab ile varılır, pencere açık kalır, sonuç satırda yazar ve okunur.
  const color = valueOf('fill.primary.default', 'light');
  await page.locator('.ara input').fill(color);
  await page.waitForFunction(() => document.querySelector('#ara-0')?.getAttribute('href')?.endsWith('#fill.primary.default'));
  await look('renk satırı');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await page.locator('.ara__satir[aria-selected=true] button', { hasText: 'Kopyalandı' }).waitFor();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  if (!/^var\(--[\w-]+-fill-primary-default\)$/.test(copied) || !(await page.locator('.ara [data-soz]').textContent())?.startsWith(copied)) problems.push(`arama ${colorScheme}: kopyalanan ad yanlış ya da söylenmedi (${copied})`);
  await look('kopyalandı');
  await page.keyboard.press('ArrowDown');
  if ((await page.evaluate(() => document.activeElement?.getAttribute('aria-activedescendant'))) !== 'ara-1') problems.push(`arama ${colorScheme}: Kopyala'dan sonra ok satır değiştirmedi`);
  // Token adı kendi satırına götürür, satırın ailesi açılır.
  await page.locator('.ara input').fill('fill.primary.default');
  await page.waitForFunction(() => document.querySelector('#ara-0')?.getAttribute('href')?.endsWith('#fill.primary.default'));
  await page.keyboard.press('Enter');
  await page.waitForURL(/token-listesi\/#fill\.primary\.default$/);
  await page.waitForTimeout(400);
  if (!(await page.locator('[id="fill.primary.default"]').evaluate((row) => row.checkVisibility() && row.getBoundingClientRect().top >= 0 && row.getBoundingClientRect().bottom <= innerHeight))) problems.push(`arama ${colorScheme}: token satırı ekrana gelmedi`);
  await look('token satırı');
  // Süzülen duvar ve listesi.
  await page.goto(`${home}bilesenler/?kitle=cocuk`);
  await look('süzülen duvar');
  await page.goto(`${home}bilesenler/?kitle=yetiskin&gorunum=liste`);
  await look('bileşen listesi');
  await page.goto(`${home}bilesenler/`);
  await page.locator('.duvar__ara input').fill('dialg');
  await page.locator('.duvar__soz[data-bos]').waitFor();
  await look('duvarda en yakın adlar');
  await context.close();
}

// Bileşen duvarı: seçim adreste durur, geri tuşu döner. İlk ekranın görselleri hafiftir, betik yoksa duvarın tamamı görünür.
for (const width of [390, 820, 1280]) {
  const page = await browser.newPage({ viewport: { width, height: 844 } });
  const pictures = new Map<string, Promise<number>>();
  page.on('response', (answer) => {
    if (answer.url().endsWith('.png')) pictures.set(answer.url(), answer.body().then(({ length }) => length));
  });
  await page.goto(`${home}bilesenler/`, { waitUntil: 'networkidle' });
  // Chromium sıradaki görseli yaklaşmadan ister: hızlı ağda 1250, yavaş ağda 2500 piksel önceden. Sonuç makineye göre değişmesin diye hep hızlı ağınki sayılır.
  const near = await page.evaluate(() => [...document.images].filter((image) => image.checkVisibility() && image.getBoundingClientRect().top < innerHeight + 1250).map(({ currentSrc }) => currentSrc));
  const weight = (await Promise.all([...pictures].filter(([address]) => near.includes(address)).map(([, size]) => size))).reduce((sum, size) => sum + size, 0);
  // Yalnızca ilk ekran ölçülür: sonraki sayfaya geçilince görselin gövdesi okunamaz.
  page.removeAllListeners('response');
  if (!weight) problems.push(`duvar ${width}: ilk ekranda hiç görsel yok`);
  if (weight > 200 * 1024) problems.push(`duvar ${width}: ilk ekranda ${Math.round(weight / 1024)} KB görsel iniyor`);
  const cards = page.locator('.duvar li:visible');
  const count = async (wanted: number, address: string) => {
    if ((await cards.count()) !== wanted || new URL(page.url()).search !== address) problems.push(`duvar ${width}: ${new URL(page.url()).search || '(seçimsiz)'} adresinde ${await cards.count()} kart var, ${address || '(seçimsiz)'} ve ${wanted} beklenirdi`);
  };
  await count(components.length, '');
  await page.getByRole('button', { name: /^Çocuk/ }).click();
  await count(components.filter(({ audience }) => audience.includes('child')).length, '?kitle=cocuk');
  await page.getByRole('button', { name: 'Liste' }).click();
  await count(0, '?kitle=cocuk&gorunum=liste');
  if (!(await page.locator('.duvar tbody tr').first().isVisible())) problems.push(`duvar ${width}: “Liste” tabloyu göstermedi`);
  await page.goBack();
  await page.goBack();
  await count(components.length, '');
  // Aranan söz de adrestedir: bir bileşene bakıp dönen bıraktığı listeyi bulur.
  await page.locator('.duvar__ara input').fill('takvim');
  // Arama listesi ağdan iner: kartlar yazıldığı an değil, liste gelince çekilir.
  const sifted = () => page.locator('.duvar li[hidden]').first().waitFor({ state: 'attached' });
  await sifted();
  const kept = await cards.count();
  await cards.first().click();
  await page.waitForURL(/bilesenler\/[\w-]+\/$/);
  await page.goBack();
  await sifted();
  await count(kept, '?ara=takvim');
  await page.close();
}
{
  const plain = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await plain.goto(`${home}bilesenler/`);
  if ((await plain.locator('.duvar li:visible').count()) !== components.length || (await plain.locator('.duvar__ust').isVisible())) problems.push('duvar betiksiz okunmuyor');
  await plain.close();
}

// Token listesi: süzgeç rengi taşıyan satırları bırakır. Betik yoksa süzgeç görünmez, aileler yine açılır.
{
  const color = valueOf('fill.primary.default', 'light');
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${home}temeller/token-listesi/`);
  await page.locator('#suzgec').fill(color);
  const rows = page.locator('details tbody tr:visible');
  await rows.first().waitFor();
  const kept = await rows.allTextContents();
  if (kept.length > 40 || kept.some((text) => !text.includes(color))) problems.push(`süzgeç: ${color} yazınca ${kept.length} satır kaldı`);
  if (!(await page.locator('#suzgec-soz').textContent())?.includes(String(kept.length))) problems.push('süzgeç: kalan token sayısı söylenmedi');
  await page.locator('#suzgec').fill('');
  if (await rows.count()) problems.push('süzgeç: boşalınca aileler kapanmadı');
  await page.close();
  const plain = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await plain.goto(`${home}temeller/token-listesi/`);
  await plain.locator('summary').first().click();
  if (!(await plain.locator('details tbody tr').first().isVisible()) || (await plain.locator('#suzgec').isVisible())) problems.push('token listesi betiksiz okunmuyor');
  await plain.close();
}

// Canlı örnek: görsel durur, istenince çerçeve gelir, temayla ve platformla değişir.
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto(`${home}bilesenler/button/`);
  if (await page.locator('.canli iframe').count()) problems.push('canlı: çerçeve istenmeden yüklendi');
  await page.locator('.canli:visible .canli__kapak').click();
  await page.locator('.canli[data-hal=hazir] iframe').waitFor({ timeout: 60_000 });
  await page.locator('[data-tema]').click();
  await page.locator('[data-tema]').click();
  if (!(await page.locator('.canli iframe').first().getAttribute('src'))?.includes('theme:dark')) problems.push('canlı: tema çerçeveye geçmedi');
  await page.getByRole('tab', { name: 'React Native' }).first().click();
  if ((await page.locator('.canli:visible').getAttribute('data-telefon')) === null) problems.push('canlı: React Native sekmesi açılmadı');
}

// Ana sayfa: bir pencerede tek Tofy vardır (ürün ekranlarının resimlerindeki sayılmaz). Dar Token kartında odak halkası rengin değerini örtmez.
for (const [width, height] of [[390, 844], [820, 1180], [1280, 800], [1920, 1080]] as const) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(home, { waitUntil: 'networkidle' });
  const most = await page.evaluate(() => {
    const places = [...document.querySelectorAll('img[src*="gorsel/tofy/"]')].filter((image) => image.checkVisibility()).map((image) => image.getBoundingClientRect());
    return Math.max(...places.map(({ bottom }) => places.filter((other) => other.bottom >= bottom && other.top < bottom + innerHeight).length));
  });
  if (most !== 1) problems.push(`ana sayfa ${width}: bir pencerede ${most} Tofy var`);
  await page.locator('.tezgah').scrollIntoViewIfNeeded();
  await page.locator('.alet__token button').first().waitFor();
  await page.locator('.alet:has(.alet__token) h3 a').focus();
  await page.keyboard.press('Tab');
  const covered = await page.evaluate(() => {
    const button = document.activeElement!;
    const { outlineWidth, outlineOffset } = getComputedStyle(button);
    const [edge, value] = [button.getBoundingClientRect().bottom, button.querySelector('code')!.getBoundingClientRect()];
    return value.top < edge ? 0 : edge + parseFloat(outlineWidth) + parseFloat(outlineOffset) - value.top;
  });
  if (covered > 0.5) problems.push(`ana sayfa ${width}: Token kartının odak halkası değerin ${covered.toFixed(1)} pikselini örtüyor`);
  await page.close();
}

// Adım adım kurulan ekran: telefonun altındaki liste pencereye sığar, hızlı kaydırmak hata yazmaz.
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.on('pageerror', (error) => problems.push(`ilk ekran: hızlı kaydırınca ${error.message}`));
  await page.goto(`${home}baslangic/ilk-ekran/`, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    for (let turn = 0; turn < 3; turn++)
      for (let top = 0; top < document.documentElement.scrollHeight; top += 700) {
        scrollTo({ top, behavior: 'instant' });
        await new Promise((next) => setTimeout(next, 25)); // Telefondaki ekranın geçişi bitmeden sıradaki durağa varılır.
      }
  });
  await page.locator('.adim').last().evaluate((head) => head.scrollIntoView({ behavior: 'instant' }));
  await page.waitForTimeout(800);
  const last = await page.locator('.icindekiler li').last().evaluate((line) => line.getBoundingClientRect().bottom);
  if (last > 800) problems.push(`ilk ekran: “Bu sayfada” listesi pencereden ${Math.round(last - 800)} px taşıyor`);
  await page.close();
}

// Sayfadan sayfaya ve Storybook'a geçiş: ikisi de hata yazmaz.
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.on('pageerror', (error) => problems.push(`geçiş: ${page.url().slice(home.length)}: ${error.message}`));
  await page.goto(`${home}bilesenler/button/`);
  await page.locator('.menu a', { hasText: 'IconButton' }).click();
  await page.waitForURL(/icon-button\/$/);
  await page.locator('a[href*="storybook/?path"]').first().click();
  await page.waitForURL(/storybook\/\?path=/);
  // Açılmayan Storybook bir sorundur, ama yukarıda bulunanları yazdırmadan betiği düşürmez.
  await page.frameLocator('#storybook-preview-iframe').locator('#storybook-docs h1').waitFor({ timeout: 60_000 }).catch(() => problems.push(`geçiş: ${page.url().slice(home.length)} açılmadı`));
}
await browser.close();
served?.close();
console.log(problems.length ? `${problems.length} sorun:\n${problems.join('\n')}` : `${checked} bakış ve ${followed} adres, sorun yok.`);
process.exitCode = problems.length ? 1 : 0;
