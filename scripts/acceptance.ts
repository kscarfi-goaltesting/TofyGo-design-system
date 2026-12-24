// Uçtan uca kabul denemesi: `docs/kabul-listesi.md` içindeki isteklerden ölçülebilenler, derlenmiş sitede bir kullanıcı gibi denenir.
//   node scripts/acceptance.ts --base http://…      yalnızca bazıları: --only boylar,ekranlar      --json rapor.json
//
// Öbür denetimlerden farkı: tek tek parçalara değil, sistemin verdiği söze bakar. Aynı boydaki kontroller gerçekten eşit mi,
// tek bir ham renk her çıktıyı değiştiriyor mu, renk görmeyen biri durumları ayırıyor mu, ekranlar baştan sona oynanıyor mu?
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import type { BrowserContext, Page } from 'playwright';
import { components, kebab } from './lib/components.ts';
import { root } from './lib/site.ts';

const require = createRequire(join(root, 'packages/react/package.json'));
const { chromium } = require('playwright') as typeof import('playwright');
const { PNG } = createRequire(join(root, 'packages/motion/package.json'))('pngjs') as { PNG: { sync: { read(data: Buffer): { width: number; height: number; data: Uint8Array } } } };

const { values } = parseArgs({ options: { base: { type: 'string' }, only: { type: 'string' }, json: { type: 'string' }, jobs: { type: 'string', default: '4' } } });
if (!values.base) throw new Error('Derlenmiş sitenin adresi gerekli: --base http://127.0.0.1:…');
const { base } = values;
const local = '/opt/pw-browsers/chromium';
const browser = await chromium.launch(existsSync(local) ? { executablePath: local, args: ['--no-sandbox'] } : {});

type Platform = 'storybook' | 'native';
interface Outcome { summary: string; problems: string[] }
const names: Record<Platform, string> = { storybook: 'web', native: 'native' };
const story = (platform: Platform, id: string, globals = '', args = '') => `${base}/${platform}/iframe.html?id=${id}&viewMode=story${globals && `&globals=${globals}`}${args && `&args=${args}`}`;

/** İşleri aynı anda birkaç sekmede yapar. */
async function each<T>(items: T[], work: (item: T, page: Page) => Promise<void>, options: Parameters<typeof browser.newContext>[0] = {}, before?: (context: BrowserContext) => Promise<unknown>) {
  const queue = [...items];
  await Promise.all(Array.from({ length: Math.min(Number(values.jobs), queue.length) }, async () => {
    const context = await browser.newContext({ viewport: { width: 700, height: 900 }, ...options });
    await before?.(context);
    const page = await context.newPage();
    for (let item = queue.shift(); item !== undefined; item = queue.shift()) await work(item, page);
    await context.close();
  }));
}
async function open(page: Page, url: string) {
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 30_000 });
  await page.evaluate(() => document.fonts.ready);
}

const heights = { xs: 32, sm: 40, md: 48, lg: 56, xl: 64 } as const;
/** Aynı boydaki bütün kontroller, iki platformda, piksel piksel aynı yüksekliktedir. */
async function sizes(): Promise<Outcome> {
  const problems: string[] = [];
  let measured = 0;
  const controls = ['Button', 'IconButton', 'TextField', 'PasswordField', 'SearchField', 'NumberInput', 'Select', 'Combobox', 'DatePicker', 'TimePicker', 'SegmentedControl'];
  const jobs = controls.flatMap((name) => {
    const { sizes: own } = components.find((component) => component.name === name)!;
    return (['storybook', 'native'] as const).flatMap((platform) => own.map((size) => ({ name, platform, size: size as keyof typeof heights })));
  });
  await each(jobs, async ({ name, platform, size }, page) => {
    await open(page, story(platform, name === 'Button' ? 'button--primary' : `${kebab(name)}--default`, 'audience:adult', `size:${size}`));
    await page.waitForTimeout(120);
    const found = await page.evaluate((wanted) => {
      const frame = document.querySelector('#storybook-root')!;
      const start = frame.querySelector('input:not([type=radio]), [role=combobox], [role=radio], input[type=radio], button, [role=button]')!;
      const all: number[] = [];
      for (let el: Element | null = start; el && el !== frame; el = el.parentElement) all.push(Math.round(el.getBoundingClientRect().height * 100) / 100);
      return { hit: all.includes(wanted), all };
    }, heights[size]);
    measured++;
    if (!found.hit) problems.push(`${name} ${names[platform]} ${size}: ${heights[size]} px olmalı, ölçülen ${found.all.join(', ')}`);
  });
  return { summary: `${controls.length} kontrol, iki platform, ${measured} ölçüm: aynı boy aynı yükseklikte (32, 40, 48, 56, 64 px)`, problems };
}

/** Tek bir ham renk değişince web, React Native ve Figma çıktısı birlikte değişir. Marka rengi ise sessizce değişmez. */
async function token(): Promise<Outcome> {
  const problems: string[] = [];
  const source = join(root, 'packages/tokens');
  const copy = mkdtempSync(join(root, '.gorsel/token-'));
  const next = '#7f4dd6';
  const run = (...args: string[]) => execFileSync('node', args, { cwd: copy, stdio: 'pipe' }).toString();
  try {
    for (const part of ['build', 'src', 'tokens', 'package.json', 'tsconfig.json']) cpSync(join(source, part), join(copy, part), { recursive: true });
    symlinkSync(join(source, 'node_modules'), join(copy, 'node_modules'));
    run('build/set-color.ts', 'passport.500', next);
    let guarded = false;
    try {
      run('build/build.ts');
    } catch (error) {
      guarded = /8350da/i.test(String((error as { stderr: Buffer }).stderr));
    }
    if (!guarded) problems.push('Marka rengi değişti ve derleme durmadı');
    // Marka kendi değerini değiştirirse: onun yayımladığı dosya ve ham renk birlikte yenilenir.
    const brand = join(copy, 'tokens/brand-source.json');
    writeFileSync(brand, readFileSync(brand, 'utf8').replaceAll(/#8350da/gi, next));
    run('build/build.ts');
    const outputs = ['tokens.css', 'native.js', 'index.js', 'figma.json', 'meta.json'];
    const count = (folder: string, file: string, color: string) => readFileSync(join(folder, 'dist', file), 'utf8').toLowerCase().split(color).length - 1;
    const before = outputs.map((file) => count(source, file, '#8350da'));
    for (const [i, file] of outputs.entries()) {
      if (before[i] === 0) continue;
      if (count(copy, file, '#8350da') > 0) problems.push(`${file} içinde eski renk kaldı`);
      if (count(copy, file, next) < before[i]!) problems.push(`${file} yeni rengi ${count(copy, file, next)} yerde taşıyor, ${before[i]} yerde olmalı`);
    }
    return { summary: `Ham mor tek komutla değişti; ${outputs.filter((_, i) => before[i]).join(', ')} çıktılarında eski renk kalmadı. Marka dosyası değişmeden derleme durdu`, problems };
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
}

const sights = ['gray', 'protanopia', 'deuteranopia', 'tritanopia'];
/** Anlam taşıyan durumlar, renk silinince de biçimle ayrılır: zeminle 3:1 karşıtlık yapan piksellerin haritaları karşılaştırılır. */
async function sight(): Promise<Outcome> {
  const problems: string[] = [];
  const groups: [string, string, [string, string, string][]][] = [
    ['AnswerOption', '.tg-answer-option', [['idle', 'answer-option--default', 'status:idle'], ['selected', 'answer-option--default', 'status:selected'], ['correct', 'answer-option--default', 'status:correct'], ['not-yet', 'answer-option--default', 'status:not-yet']]],
    ['FeedbackBar', '.tg-feedback-bar', [['correct', 'feedback-bar--correct', ''], ['not-yet', 'feedback-bar--not-yet', ''], ['hint', 'feedback-bar--hint', '']]],
    ['TextField', '.tg-field', [['boş', 'text-field--default', ''], ['correct', 'text-field--correct', ''], ['not-yet', 'text-field--not-yet', '']]],
    ['Checkbox', '#storybook-root', [['kapalı', 'checkbox--default', 'checked:!false'], ['açık', 'checkbox--default', 'checked:!true']]],
    ['Switch', '#storybook-root', [['kapalı', 'switch--default', 'checked:!false'], ['açık', 'switch--default', 'checked:!true']]],
    ['Chip', '#storybook-root', [['boşta', 'chip--default', 'selected:!false'], ['seçili', 'chip--default', 'selected:!true']]],
    ['TaskStars', '#storybook-root', [['1', 'task-stars--default', 'value:1'], ['2', 'task-stars--default', 'value:2'], ['3', 'task-stars--default', 'value:3']]],
  ];
  let pairs = 0;
  const jobs = groups.flatMap((group) => ['light', 'dark'].flatMap((theme) => sights.map((mode) => ({ group, theme, mode }))));
  await each(jobs, async ({ group: [name, selector, states], theme, mode }, page) => {
    const maps: { state: string; map: Uint8Array; width: number }[] = [];
    for (const [state, id, args] of states) {
      await open(page, story('storybook', id, `theme:${theme};sight:${mode};motion:reduce`, args));
      await page.waitForTimeout(350);
      const image = PNG.sync.read(await page.locator(selector).first().screenshot({ animations: 'disabled' }));
      const light = (i: number) => [0, 1, 2].reduce((sum, c) => { const v = image.data[i * 4 + c]! / 255; return sum + [0.2126, 0.7152, 0.0722][c]! * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); }, 0);
      // Zemin en sık görülen renktir.
      const tally = new Map<number, number>();
      for (let i = 0; i < image.width * image.height; i++) { const key = Math.round(light(i) * 200); tally.set(key, (tally.get(key) ?? 0) + 1); }
      const ground = [...tally].sort((a, b) => b[1] - a[1])[0]![0] / 200;
      const map = new Uint8Array(image.width * image.height);
      for (let i = 0; i < map.length; i++) { const l = light(i); map[i] = (Math.max(l, ground) + 0.05) / (Math.min(l, ground) + 0.05) >= 3 ? 1 : 0; }
      maps.push({ state, map, width: image.width });
    }
    for (const [i, a] of maps.entries())
      for (const b of maps.slice(i + 1)) {
        pairs++;
        const different = a.map.length !== b.map.length ? Infinity : a.map.reduce((sum, value, at) => sum + (value !== b.map[at] ? 1 : 0), 0);
        if (different < 40) problems.push(`${name}: "${a.state}" ile "${b.state}" yalnızca renkle ayrılıyor (${mode}, ${theme}; ${different} piksel)`);
      }
  });
  return { summary: `${groups.length} bileşenin durumları gri tonda ve üç renk körlüğünde, açık ve koyu modda biçimiyle ayrılıyor (${pairs} çift)`, problems };
}

/** Altı örnek ekran, bir çocuk ya da öğretmen gibi baştan sona kullanılır. */
async function screens(): Promise<Outcome> {
  const problems: string[] = [];
  const press = (page: Page, name: string | RegExp) => page.getByRole('button', { name }).or(page.getByRole('radio', { name })).or(page.getByRole('tab', { name })).first().click();
  const see = (page: Page, text: string | RegExp) => page.getByText(text).first().waitFor({ timeout: 8000 });
  type Step = [string, (page: Page) => Promise<unknown>];
  const flows: Record<string, Step[]> = {
    karsilama: [
      ['Tofy selam verir', (p) => see(p, "Hi! I'm Tofy.")],
      ['pasaport açılır', async (p) => { await press(p, 'Open it'); await see(p, 'Where first?'); }],
      ['şehir seçilir', async (p) => { await press(p, 'London'); await see(p, 'Press your first stamp!'); }],
      ['damga basılır', async (p) => { await press(p, 'Press'); await see(p, 'London is in your passport.'); }],
    ],
    soru: [
      ['soru görünür', (p) => see(p, 'What is the talk about?')],
      ['yanlış şık', (p) => press(p, /A science fair/)],
      ['"Not yet" der, cevabı söylemez', async (p) => { await see(p, /Not yet/); if (await p.locator('[data-status=correct], [data-status=revealed]').count()) throw new Error('ilk yanlışta doğru şık açıldı'); }],
      ['yeniden dinler', (p) => p.getByRole('button', { name: 'Listen', exact: true }).last().click()],
      ['doğru şık', async (p) => { await p.waitForTimeout(500); await press(p, /A school trip/); }],
      ['sonraki soru', async (p) => { await press(p, 'Next'); await see(p, 'When does the bus leave?'); }],
    ],
    cevap: [
      ['Tofy cevaptan önce ekranda değil', async (p) => { await see(p, 'It is raining. What do you need?'); if (await p.locator('.tg-tofy-stage').count()) throw new Error('Tofy cevap verilmeden ekranda'); }],
      ['doğru şık', async (p) => { await press(p, 'umbrella'); await p.getByRole('button', { name: 'Next', exact: true }).waitFor(); }],
      ['geçilir', (p) => press(p, 'Next')],
    ],
    pasaport: [['pasaport', (p) => see(p, /Deniz|passport|Passport/)], ['yolculuk', (p) => press(p, 'Journey')], ['bugün', (p) => press(p, 'Today')], ['şehre girer', (p) => press(p, 'Open Tokyo')]],
    'ebeveyn-raporu': [['rapor', (p) => see(p, /Deniz/)], ['etkinlik açılır', (p) => press(p, /The school trip/)]],
    'ogretmen-paneli': [['sınıf', (p) => see(p, /Class|4B/)], ['görev verilir', async (p) => { await press(p, /Give a task to/); await press(p, 'Give the task'); }], ['rapor', async (p) => { await p.waitForTimeout(600); await press(p, 'Report'); }], ['baskı', (p) => press(p, 'To print')]],
  };
  let steps = 0;
  const jobs = Object.keys(flows).flatMap((id) => (['storybook', 'native'] as const).flatMap((platform) => [390, 1280].flatMap((width) => ['light', 'dark'].map((theme) => ({ id, platform, width, theme })))));
  await each(jobs, async ({ id, platform, width, theme }, page) => {
    const where = `${id}, ${names[platform]}, ${width} px, ${theme === 'dark' ? 'koyu' : 'açık'}`;
    const failed = (error: Error) => problems.push(`${where}: ${error.message.slice(0, 200)}`);
    page.on('pageerror', failed);
    page.setDefaultTimeout(8000);
    await page.setViewportSize({ width, height: width < 600 ? 844 : 800 });
    await open(page, story(platform, `ekranlar-${id}--default`, `theme:${theme}`));
    for (const [what, act] of flows[id]!) {
      try {
        await page.waitForTimeout(400);
        await act(page);
        steps++;
        const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (extra > 0) problems.push(`${where}: "${what}" adımında yana ${extra} px taşma`);
      } catch (error) {
        problems.push(`${where}: "${what}" olmadı: ${String(error).split('\n')[0]!.slice(0, 160)}`);
        break;
      }
    }
    page.off('pageerror', failed);
  });
  return { summary: `Altı ekranın akışı iki platformda, 390 ve 1280 px'te, açık ve koyu modda baştan sona oynandı (${steps} adım)`, problems };
}

/** Soru yalnızca klavyeyle çözülür: oklar gezer, boşluk seçer, odak geri bildirime geçer. */
async function keyboard(): Promise<Outcome> {
  const problems: string[] = [];
  await each([0], async (_, page) => {
    await open(page, story('storybook', 'ekranlar-soru--default'));
    const focused = () => page.evaluate(() => { const el = document.activeElement as HTMLInputElement | null; return el?.getAttribute('aria-label') ?? el?.closest('label')?.textContent ?? el?.textContent ?? ''; });
    let reached = '';
    for (let i = 0; i < 12 && !/school trip/.test(reached); i++) { await page.keyboard.press('Tab'); reached = await focused(); }
    if (!/school trip/.test(reached)) return void problems.push(`Tab ilk şıkka ulaşmadı, son durak: ${reached}`);
    await page.keyboard.press('ArrowDown');
    if (await page.getByText(/Not yet/).count()) problems.push('Ok tuşu cevap verdi; yalnızca odağı taşımalı');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('Space');
    await page.waitForTimeout(1500);
    if ((await focused()) !== 'Next') problems.push(`Doğru cevaptan sonra odak "Next" butonunda değil: ${await focused()}`);
    await page.keyboard.press('Enter');
    await page.getByText('When does the bus leave?').first().waitFor({ timeout: 5000 }).catch(() => problems.push('Enter sonraki soruya geçirmedi'));
  });
  return { summary: 'Soru yalnızca klavyeyle dinlendi, cevaplandı ve geçildi; ok tuşu cevap vermedi', problems };
}

const sections = ['ornek', 'ne-zaman', 'parcalar', 'cesitler', 'kurallar', 'davranis', 'hareket', 'metin', 'erisilebilirlik', 'kod', 'proplar'];
/** Her bileşen sayfasında on bir bölüm sırayla vardır, kuralların iki yanı da çizilmiştir, kod kutusu dosyanın aynısını kopyalar. */
async function pages(): Promise<Outcome> {
  const problems: string[] = [];
  let rules = 0;
  let copied = 0;
  await each(components, async ({ name, web, native, motion }, page) => {
    const id = kebab(name);
    await page.goto(`${base}/storybook/iframe.html?viewMode=docs&id=${id}--belge`);
    await page.locator('#kod').waitFor({ timeout: 30_000 });
    const found = await page.evaluate(() => ({
      ids: [...document.querySelectorAll('section[id], [id].doc-section')].map((el) => el.id),
      pairs: [...document.querySelectorAll('.doc-rule')].map((rule) => [...rule.querySelectorAll('.doc-live, iframe')].filter((el) => el.tagName === 'IFRAME' || el.childElementCount > 0).length),
      moments: document.querySelectorAll('.doc-motion__moment').length,
      props: document.querySelectorAll('#proplar tbody tr').length,
    }));
    const order = found.ids.filter((section) => sections.includes(section));
    if (order.join() !== sections.join()) problems.push(`${name}: bölümler ${order.join(', ')}`);
    if (found.pairs.length < 3 || found.pairs.some((count) => count < 2)) problems.push(`${name}: çizilmiş doğru-yanlış çifti ${found.pairs.filter((count) => count >= 2).length}/${found.pairs.length}`);
    if (!motion.startsWith('Yok') && !found.moments) problems.push(`${name}: matriste hareketi var, sayfasında yok`);
    if (!found.props) problems.push(`${name}: prop tablosu boş`);
    rules += found.pairs.length;
    const file = ['', '.web', '.native'].map((part) => join(root, `apps/docs/src/components/${name}/${name}${part}.example.tsx`)).find(existsSync)!;
    const example = readFileSync(file, 'utf8').trim();
    for (const [on, tab, library] of [[web, 'React (web)', 'react'], [native, 'React Native', 'react-native']] as const) {
      if (!on) continue;
      const box = page.locator('#kod');
      if (web && native) await box.locator('label').filter({ hasText: new RegExp(`^${tab.replace(/[()]/g, '\\$&')}$`) }).click();
      await box.getByRole('button', { name: /Kopyala/ }).first().click();
      await page.waitForFunction(() => 'copied' in window);
      const text = await page.evaluate(() => { const { copied } = window as unknown as { copied: string }; delete (window as { copied?: string }).copied; return copied; });
      if (text.trim() !== example.replaceAll("'@tofygo/ui'", `'@tofygo/${library}'`)) problems.push(`${name}: kopyalanan ${tab} kodu dosyadakiyle aynı değil`);
      else copied++;
      await box.getByRole('button', { name: /Kopyala/ }).first().waitFor({ timeout: 6000 });
    }
    // Sekmeler tek panoyu paylaşır; her sayfa kendi panosuna yazar.
  }, { viewport: { width: 1280, height: 900 } }, (context) => context.addInitScript(() => Object.defineProperty(Clipboard.prototype, 'writeText', { value: (text: string) => { (window as unknown as { copied: string }).copied = text; return Promise.resolve(); } })));
  return { summary: `${components.length} bileşen sayfasının hepsinde on bir bölüm sırayla var; ${rules} doğru-yanlış çifti çizili; ${copied} kod kutusu dosyanın aynısını kopyaladı`, problems };
}

/** "Parçaları" çiziminde listedeki her parçanın numarası vardır; numaralar birbirine binmez ve çizimin dışına taşmaz. */
async function parts(): Promise<Outcome> {
  const problems: string[] = [];
  let numbers = 0;
  for (const width of [1280, 390])
    await each(components, async ({ name, web }, page) => {
      await page.goto(`${base}/storybook/iframe.html?viewMode=docs&id=${kebab(name)}--belge`);
      await page.locator('#parcalar').scrollIntoViewIfNeeded({ timeout: 30_000 });
      const read = () => page.evaluate(() => {
        const stage = document.querySelector('.doc-anatomy__stage')!.getBoundingClientRect();
        const dots = [...document.querySelectorAll('.doc-anatomy__stage .doc-anatomy__number')].map((dot) => { const box = dot.getBoundingClientRect(); return { n: dot.textContent, x: box.x + box.width / 2, y: box.y + box.height / 2, r: box.width / 2 }; });
        const wrong = dots.flatMap((a, i) => [
          ...dots.slice(i + 1).filter((b) => Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r).map((b) => `${a.n} ile ${b.n} üst üste`),
          ...(a.x - a.r < stage.left - 1 || a.x + a.r > stage.right + 1 || a.y - a.r < stage.top - 1 || a.y + a.r > stage.bottom + 1 ? [`${a.n} çizimin dışında`] : []),
        ]);
        return { listed: document.querySelectorAll('.doc-anatomy__item').length, drawn: dots.length, wrong };
      });
      let found = await read();
      // Çizim ve şehir sahnesi sonradan iner, telefon çerçevesi ayrı bir sayfadır.
      for (let waited = 0; waited < (web ? 25 : 50) && (found.drawn < found.listed || !found.listed || found.wrong.length); waited++) { await page.waitForTimeout(200); found = await read(); }
      numbers += found.drawn;
      if (!found.listed || found.drawn < found.listed) problems.push(`${name}, ${width} px: ${found.listed} parçanın ${found.drawn} tanesi çizimde`);
      if (found.wrong.length) problems.push(`${name}, ${width} px: numara ${found.wrong.join(', ')}`);
    }, { viewport: { width, height: 1000 } });
  return { summary: `"Parçaları" çiziminde listedeki her parçanın numarası var, 1280 ve 390 px'te (${numbers} numara)`, problems };
}

/** Belgesinde en çok beş öğe yazanlar. Bunlarda 99 öğe zaten kural dışıdır. */
const few = ['navigation-bar', 'stepper'];
/** Uzun Türkçe etiket, bölünmez uzun kelime, boş veri ve 99 öğe: 320 px'te hiçbir bileşen taşmaz ya da çökmez. */
async function stress(): Promise<Outcome> {
  const problems: string[] = [];
  let tried = 0;
  const list = async (platform: Platform) => ((await (await fetch(`${base}/${platform}/index.json`)).json()) as { entries: Record<string, { type: string }> }).entries;
  const lists = { storybook: await list('storybook'), native: await list('native') };
  const jobs = (['storybook', 'native'] as const).flatMap((platform) => {
    const entries = lists[platform];
    return components.flatMap(({ name }) => ['default', 'overview'].map((end) => `${kebab(name)}--${end}`).filter((id) => entries[id]?.type === 'story').slice(0, 1).map((id) => ({ platform, id })));
  });
  await each(jobs, async ({ platform, id }, page) => {
    const errors: string[] = [];
    const note = (error: Error) => errors.push(error.message.split('\n')[0]!);
    page.on('pageerror', note);
    for (const kind of ['uzun cümle', 'uzun kelime', 'boş veri', '99 öğe'] as const) {
      if (kind === '99 öğe' && few.some((name) => id.startsWith(`${name}--`))) continue;
      errors.length = 0;
      await open(page, story(platform, id, 'locale:tr;motion:reduce'));
      const changed = await page.evaluate(async ([storyId, what]) => {
        type Store = { storyStore?: unknown; storyStoreValue: { loadStory(asked: { storyId: string }): Promise<{ initialArgs: Record<string, unknown> }> } };
        const { __STORYBOOK_PREVIEW__: preview, __STORYBOOK_ADDONS_CHANNEL__: channel } = window as unknown as { __STORYBOOK_PREVIEW__: Store; __STORYBOOK_ADDONS_CHANNEL__: { emit(name: string, data: unknown): void } };
        const { initialArgs } = await preview.storyStoreValue.loadStory({ storyId });
        const texts = /^(label|title|children|description|message|placeholder|name|text|summary|caption|term|activity|result|hint|note|question|header|time|\w+Label)$/;
        const plain = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && Object.getPrototypeOf(value) === Object.prototype && !('$$typeof' in value);
        const next = (key: string, value: unknown): unknown => {
          if (typeof value === 'string' && texts.test(key)) return what === 'uzun cümle' ? 'Kulaklığını takıp cümleyi sonuna kadar dinledikten sonra söylediklerini karşılaştırabilirsin' : what === 'uzun kelime' ? 'Karşılaştıramayabileceklerimizdenmişsinizcesine' : value;
          if (Array.isArray(value) && value.length && value.every(plain)) {
            if (what === 'boş veri') return [];
            if (what === '99 öğe') return Array.from({ length: 99 }, (_, i) => { const item = value[i % value.length] as Record<string, unknown>; return { ...item, ...Object.fromEntries(['id', 'value'].filter((name) => typeof item[name] === 'string').map((name) => [name, i < value.length ? item[name] : `${String(item[name])}-${i}`])) }; });
            return value.map((item) => next('', item));
          }
          return plain(value) ? Object.fromEntries(Object.entries(value).map(([name, own]) => [name, next(name, own)])) : value;
        };
        const updatedArgs = Object.fromEntries(Object.entries(initialArgs).map(([key, value]) => [key, next(key, value)] as const).filter(([key, value]) => JSON.stringify(value) !== JSON.stringify(initialArgs[key])));
        if (!Object.keys(updatedArgs).length) return false;
        channel.emit('updateStoryArgs', { storyId, updatedArgs });
        return true;
      }, [id, kind] as const);
      if (!changed) continue;
      tried++;
      await page.waitForTimeout(450);
      const found = await page.evaluate(() => ({
        extra: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        crashed: document.body.classList.contains('sb-show-errordisplay') ? document.querySelector('#error-message')?.textContent?.split('\n')[0] ?? 'hata ekranı' : '',
        widest: [...document.querySelectorAll('#storybook-root *')].filter((el) => el.getBoundingClientRect().right > document.documentElement.clientWidth + 1 && el.checkVisibility()).slice(0, 2).map((el) => `${el.tagName.toLowerCase()}.${(el.getAttribute('class') ?? '').split(' ')[0]}`),
      }));
      if (found.crashed || errors.length) problems.push(`${id}, ${names[platform]}, ${kind}: ${found.crashed || errors[0]}`);
      if (found.extra > 0) problems.push(`${id}, ${names[platform]}, ${kind}: yana ${found.extra} px taşma (${found.widest.join(', ')})`);
    }
    page.off('pageerror', note);
  }, { viewport: { width: 320, height: 800 } });
  return { summary: `Uzun Türkçe cümle, bölünmeyen 47 harflik kelime, boş veri ve 99 öğe: 320 px'te iki platformda ${tried} denemede taşma ve çökme yok`, problems };
}

const leeward = 'Accordion Alert Avatar AvatarGroup Badge Banner Breadcrumbs Button Calendar Card Checkbox CheckboxGroup Chip Combobox DatePicker Dialog Divider DropdownMenu EmptyState Fieldset FileUpload Heading Icon IconButton Image Indicator Link ListItem NavigationBar NumberInput PageHeader Pagination Popover ProgressBar RadioGroup SearchField SegmentedControl Select Sheet Skeleton SkipLink Slider Spinner Stack Stepper Switch Table Tabs Text TextField Textarea Toast Tooltip'.split(' ');
/** Leeward'ın bütün genel bileşenleri vardır ve her bileşen iki kitaplıktan da alınır. */
async function coverage(): Promise<Outcome> {
  const problems: string[] = [];
  const exported = (library: string) => readFileSync(join(root, `packages/${library}/src/index.ts`), 'utf8');
  const [web, native] = [exported('react'), exported('react-native')];
  for (const name of leeward) if (!components.some((component) => component.name === name)) problems.push(`Leeward'daki ${name} yok`);
  for (const { name, ...on } of components) {
    if (on.web && !new RegExp(`/${name}\\.tsx'`).test(web)) problems.push(`${name} @tofygo/react içinde yok`);
    if (on.native && !new RegExp(`/${name}\\.tsx'`).test(native)) problems.push(`${name} @tofygo/react-native içinde yok`);
  }
  return { summary: `Leeward'ın ${leeward.length} genel bileşeninin hepsi var. ${components.length} bileşenin ${components.filter((c) => c.web).length} tanesi web'de, ${components.filter((c) => c.native).length} tanesi React Native'de`, problems };
}

/** Araç çubuğundaki her ayar belge sayfasına ve örneklere ulaşır. */
async function toolbar(): Promise<Outcome> {
  const problems: string[] = [];
  const checks: [string, (page: Page) => Promise<boolean>][] = [
    ['theme:dark', (p) => p.locator('.doc-live').first().evaluate((el) => el.closest('[data-theme]')!.getAttribute('data-theme') === 'dark')],
    ['audience:adult', async (p) => (await p.locator('.doc-stage .tg-button').first().boundingBox())!.height === 48],
    ['contrast:high', (p) => p.locator('.doc-live').first().evaluate((el) => el.closest('[data-contrast]')!.getAttribute('data-contrast') === 'high')],
    ['sight:deuteranopia', (p) => p.evaluate(() => document.documentElement.dataset.vision === 'deuteranopia')],
    ['motion:reduce', (p) => p.locator('.doc-live').first().evaluate((el) => !!el.closest('[data-motion=reduce]'))],
    ['text:200', async (p) => (await p.locator('.doc-stage .tg-button__label').first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize))) >= 40],
    ['locale:tr', (p) => p.locator('.doc-live').first().evaluate((el) => el.getAttribute('lang') === 'tr')],
    ['platform:native', (p) => p.locator('.doc-stage iframe').first().waitFor({ timeout: 8000 }).then(() => true)],
  ];
  await each(checks, async ([globals, check], page) => {
    await page.goto(`${base}/storybook/iframe.html?viewMode=docs&id=button--belge&globals=${globals}`);
    await page.locator('#kod').waitFor({ timeout: 30_000 });
    await page.waitForTimeout(2500);
    if (!(await check(page).catch(() => false))) problems.push(`"${globals}" belge sayfasına ulaşmadı`);
  });
  return { summary: `Araç çubuğunun ${checks.length} ayarı da belge sayfasında geçerli: tema, kitle, kontrast, renk görüşü, hareket, yazı boyu, dil, platform`, problems };
}

const tests: Record<string, () => Promise<Outcome>> = { kapsam: coverage, token, boylar: sizes, renk: sight, ekranlar: screens, klavye: keyboard, sayfalar: pages, parcalar: parts, cubuk: toolbar, uzun: stress };
const chosen = values.only?.split(',') ?? Object.keys(tests);
const results: Record<string, Outcome> = {};
for (const id of chosen) {
  const started = performance.now();
  const outcome = await tests[id]!().catch((error: Error) => ({ summary: '', problems: [`deneme yarıda kaldı: ${error.message.slice(0, 400)}`] }));
  results[id] = outcome;
  const seconds = ((performance.now() - started) / 1000).toFixed(0);
  console.log(outcome.problems.length ? `✗ ${id} (${seconds} sn)\n${outcome.problems.map((problem) => `    ${problem}`).join('\n')}` : `✓ ${id}: ${outcome.summary} (${seconds} sn)`);
}
await browser.close();
if (values.json) writeFileSync(values.json, JSON.stringify(results, null, 1));
process.exitCode = Object.values(results).some(({ problems }) => problems.length) ? 1 : 0;
