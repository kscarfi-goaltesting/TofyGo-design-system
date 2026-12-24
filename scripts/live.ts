// Yayından sonra açık siteyi dener: sayfalar, listeler, görsel ve font iniyor mu, ana sayfa gerçekten bu gönderim mi?
//   node scripts/live.ts --commit <sha>      başka adres: --base http://…      bekleme sınırı: --minutes 6
// GitHub Pages yeni dosyaları birkaç dakikada dağıtır. Bu yüzden önce kimliğin değişmesi beklenir, sonra ötekilere bakılır.
import { parseArgs } from 'node:util';
import { site } from './lib/site.ts';

const { values } = parseArgs({ options: { base: { type: 'string', default: site }, commit: { type: 'string', default: process.env.GITHUB_SHA ?? '' }, minutes: { type: 'string', default: '6' } } });
if (!/^[0-9a-f]{40}$/.test(values.commit)) throw new Error('Beklenen gönderim gerekli: --commit <40 haneli sha>');
const base = values.base.replace(/\/$/, '');
const until = Date.now() + Number(values.minutes) * 60_000;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Adresin sonundaki kimlik, aradaki önbellekte duran eski kopyayı atlar. */
const get = async (path: string) => {
  const response = await fetch(`${base}/${path}?gonderim=${values.commit.slice(0, 12)}-${Date.now()}`, { signal: AbortSignal.timeout(20_000) });
  return { status: response.status, type: response.headers.get('content-type') ?? '', body: Buffer.from(await response.arrayBuffer()) };
};

let home = '';
let seen = '';
do {
  if (home || seen) await wait(10_000);
  const found = await get('').catch((error: Error) => ({ status: 0, type: '', body: Buffer.from(error.message) }));
  home = found.status === 200 ? found.body.toString() : '';
  seen = /<meta name="tofygo-build" content="([0-9a-f]+)">/.exec(home)?.[1] ?? `kimlik yok (yanıt ${found.status})`;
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
for (const problem of problems) console.log(`✗ ${problem}`);
console.log(problems.length ? `${base}: ${problems.length} sorun.` : `${base}: yayındaki site bu gönderim, denenen her adres açılıyor.`);
process.exitCode = problems.length ? 1 : 0;
