// Yayından sonra açık siteyi dener: ana sayfa gerçekten bu gönderim mi, sayfalar, listeler, görsel ve font iniyor mu, kitap ve
// iki Storybook tarayıcıda açılıyor mu?
//   node scripts/live.ts --commit <sha>      başka adres: --base http://…      bekleme sınırı: --minutes 6
// GitHub Pages yeni dosyaları birkaç dakikada dağıtır. Bu yüzden önce kimliğin değişmesi beklenir, sonra ötekilere bakılır.
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';
import { launch, patientFetch } from './lib/live-site.ts';
import { site } from './lib/site.ts';

const { values } = parseArgs({ options: { base: { type: 'string', default: site }, commit: { type: 'string', default: process.env.GITHUB_SHA ?? '' }, minutes: { type: 'string', default: '6' } } });
if (!/^[0-9a-f]{40}$/.test(values.commit)) throw new Error('Beklenen gönderim gerekli: --commit <40 haneli sha>');
const base = values.base.replace(/\/$/, '');
const until = Date.now() + Number(values.minutes) * 60_000;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Adresin sonundaki kimlik, aradaki önbellekte duran eski kopyayı atlar. */
const get = async (path: string) => {
  const response = await patientFetch(`${base}/${path}?gonderim=${values.commit.slice(0, 12)}-${Date.now()}`, { signal: AbortSignal.timeout(20_000) });
  return { status: response.status, type: response.headers.get('content-type') ?? '', body: Buffer.from(await response.arrayBuffer()) };
};

let home = '';
let seen = '';
do {
  if (home || seen) await wait(10_000);
  const found = await get('').catch((error: Error) => ({ status: 0, type: '', body: Buffer.from(error.message) }));
  home = found.status === 200 ? found.body.toString() : '';
  seen = /<meta name="ds-build" content="([0-9a-f]+)">/.exec(home)?.[1] ?? `kimlik yok (yanıt ${found.status})`;
} while (seen !== values.commit && Date.now() < until);

const problems = seen === values.commit ? [] : [`Ana sayfa bu gönderim değil. Beklenen ${values.commit}, sayfadaki ${seen}`];
if (home) {
  const picture = /src="([^":]+\.(?:svg|webp|png|jpg))"/.exec(home)?.[1];
  const font = /href="([^":]+\.woff2)"/.exec(home)?.[1];
  if (!picture || !font) problems.push(`Ana sayfada ${picture ? 'font' : 'görsel'} bağlantısı bulunamadı`);
  const entries = (body: Buffer) => Object.keys((JSON.parse(body.toString()) as { entries: object }).entries).length > 100;
  const checks: [path: string | undefined, type: RegExp, right?: (body: Buffer) => boolean][] = [
    ['storybook/index.json', /json/, entries],
    ['native/index.json', /json/, entries],
    ['storybook/iframe.html', /html/],
    ['native/iframe.html', /html/],
    ['llms.txt', /text\/plain/, (body) => body.includes('TofyGo')],
    ['bilesenler/button/', /html/, (body) => body.includes('Button')],
    [picture, /^image\//],
    [font, /font|octet-stream/, (body) => body.subarray(0, 4).toString() === 'wOF2'],
  ];
  for (const [path, type, right] of checks) {
    if (!path) continue;
    const { status, type: sent, body } = await get(path).catch((error: Error) => ({ status: 0, type: error.message, body: Buffer.alloc(0) }));
    if (status !== 200) problems.push(`${path}: yanıt ${status}, 200 olmalı`);
    else if (!type.test(sent)) problems.push(`${path}: türü ${sent}`);
    else if (!body.length || !(right?.(body) ?? true)) problems.push(`${path}: açılıyor ama içeriği beklenen değil`);
    else console.log(`✓ ${path} (${(body.length / 1024).toFixed(0)} KB)`);
  }
}

// İnen dosya açılan sayfa demek değildir: ziyaretçinin gördüğü üç kapı tarayıcıda açılır.
const browser = await launch(base);
/** Öneriler kendi dalında durur; dal varsa sayfası da yayındadır. */
const proposals = execFileSync('git', ['ls-remote', '--heads', 'origin', 'oneriler']).toString().trim() !== '';
const doors: [name: string, path: string, words: string][] = [
  ['Kitap', '', 'TofyGo Design System'],
  ['Storybook', 'storybook/', 'TofyGo Design System'],
  ['React Native önizlemesi', 'native/?path=/story/ekranlar-soru--default', 'What is the talk about?'],
  ...(proposals ? [['Öneriler', 'oneriler/', 'Öneriler'] satisfies [string, string, string]] : []),
];
const looks = [{ width: 1280, height: 900, colorScheme: 'light' }, { width: 390, height: 844, colorScheme: 'dark' }] as const;
for (const [door, path, words] of doors) for (const { width, height, colorScheme } of looks) {
  const name = `${door}, ${width} px, ${colorScheme === 'dark' ? 'koyu' : 'açık'}`;
  const page = await browser.newPage({ viewport: { width, height }, colorScheme });
  const broken = new Set<string>();
  page.on('pageerror', (error) => broken.add(error.message));
  page.on('response', (response) => { if (response.status() >= 400) broken.add(`${response.status()} ${response.url()}`); });
  try {
    // Storybook'ta menü dışarıda, sayfanın kendisi çerçevenin içindedir. Temasını cihazdan değil, kitaptaki bağlantı gibi adresten alır.
    const storybook = /^(?:storybook|native)\//.test(path);
    await page.goto(`${base}/${path}${storybook ? `${path.includes('?') ? '&' : '?'}globals=theme:${colorScheme}` : ''}`);
    await (storybook ? page.frameLocator('#storybook-preview-iframe') : page).getByText(words, { exact: true }).first().waitFor({ timeout: 60_000 });
    // Telefon eninde menü bir çekmecededir.
    if (storybook && width > 600) await page.locator('#storybook-explorer-tree [data-item-id]').first().waitFor({ timeout: 30_000 });
    // Yinelenen istek sürerken karar verilmez: gelmeyen dosya da burada görünür.
    await page.waitForLoadState('networkidle', { timeout: 60_000 });
    const inside = storybook ? page.frames().find((frame) => frame.name() === 'storybook-preview-iframe')! : page.mainFrame();
    const { ground, empty, fonts } = await inside.evaluate(async () => {
      await document.fonts.ready;
      // Zemin, ekranın ortasından yukarı doğru ilk boyalı kutudur.
      let element = document.elementFromPoint(4, innerHeight / 2);
      while (element && getComputedStyle(element).backgroundColor === 'rgba(0, 0, 0, 0)') element = element.parentElement;
      return {
        ground: (getComputedStyle(element ?? document.body).backgroundColor.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number),
        empty: [...document.images].filter((image) => image.complete && !image.naturalWidth && image.checkVisibility()).map((image) => image.currentSrc || image.src),
        fonts: [...document.fonts].filter(({ status }) => status === 'loaded').length,
      };
    });
    const bright = ground.length === 3 && ground.reduce((sum, value) => sum + value, 0) > 384;
    if (bright !== (colorScheme === 'light')) problems.push(`${name}: zemin rgb(${ground.join(', ')}), cihazın temasına uymuyor`);
    if (!fonts) problems.push(`${name}: hiçbir font yüklenmedi`);
    for (const address of empty) problems.push(`${name}: görsel boş: ${address}`);
    console.log(`✓ ${name} tarayıcıda açılıyor: "${words}"`);
  } catch (error) {
    problems.push(`${name} tarayıcıda açılmadı: ${(error as Error).message.split('\n')[0]}`);
  }
  for (const what of broken) problems.push(`${name}: ${what}`);
  await page.close();
}
await browser.close();

for (const problem of problems) console.log(`✗ ${problem}`);
console.log(problems.length ? `${base}: ${problems.length} sorun.` : `${base}: yayındaki site bu gönderim, denenen her adres açılıyor.`);
process.exitCode = problems.length ? 1 : 0;
