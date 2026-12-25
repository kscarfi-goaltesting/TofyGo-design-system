// İkonları kurallara göre denetler.
// pnpm icons:check                 bütün ikonlar, varsayılan markanın çizimleriyle
// pnpm icons:check --marka <ad>    başka bir markanın çizimleriyle
// pnpm icons:check emblem-trail    tek ikon; en yakın 12 Solar ikonuyla sheets/emblem-trail.png basar
// pnpm icons:check slow --solar turtle,scooter   karşılaştırmaya bu Solar ikonlarını da koyar
// pnpm icons:check --ayrinti       marka ve Solar ikonlarının uyarılarını da yazar
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { defaultBrand } from '../../brand/build/read.ts';
import { loadTokens } from '../../tokens/build/load.ts';
import { lookOf } from './generate.ts';
import { launch, pageColors } from './lib/browser.ts';
import { brandOf, help, tryArgs } from './lib/entry.ts';
import { buildIcon, iconKit, readManifest, root, type BuiltIcon } from './lib/icons.ts';
import { inkRatio } from './lib/raster.ts';
import { inspect, maskOf, weakSpots, type Finding, type Metrics } from './lib/rules.ts';
import { nearestSolar, solarSet, solarSvg } from './lib/solar.ts';
import { staticSvg } from './lib/svg.ts';
import { untouched } from './lib/template.ts';

const comma = (n: number, digits = 1) => n.toFixed(digits).replace('.', ',');
const mean = (list: readonly number[]) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0);
const sourceName = { brand: 'Marka', solar: 'Solar', new: 'Yeni çizim' } as const;

const line = (name: string, f: Finding) =>
  `  ${f.level === 'error' ? 'HATA ' : 'uyarı'}  ${name.padEnd(18)} ${f.message}`;

/** Zayıf yerleri renkli karelerle gösterir: turuncu ince çizgi, mavi dar boşluk. */
function spotsSvg(icon: BuiltIcon): string {
  const mask = maskOf(icon);
  const { ink, gap } = weakSpots(mask);
  const cell = (color: string) => (p: number) =>
    `<rect x="${(p % mask.size) / mask.scale}" y="${Math.floor(p / mask.size) / mask.scale}" width=".07" height=".07" fill="${color}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${ink
    .flatMap((r) => r.pixels.map(cell('#E8590C')))
    .join('')}${gap.flatMap((r) => r.pixels.map(cell('#1C7ED6'))).join('')}</svg>`;
}

async function comparison(
  icon: BuiltIcon,
  metrics: Metrics,
  findings: readonly Finding[],
  asked: readonly string[],
  solarInk: number,
): Promise<string> {
  const tokens = await loadTokens({ brand: values.marka });
  const svg = staticSvg(icon.data, lookOf(tokens));
  const [light, dark] = [pageColors(tokens, 'light'), pageColors(tokens, 'dark')];
  const set = solarSet();
  const wanted = asked.map((id) => {
    const body = set[`${id}-bold`]?.body;
    if (!body) throw new Error(`Solar Bold içinde yok: ${id}`);
    return { label: id, note: 'istenen', svg: solarSvg(body) };
  });
  const near = nearestSolar(maskOf(icon, 12), 12 - wanted.length);
  const cells = [
    { label: icon.entry.name, note: 'bu ikon', svg },
    ...wanted,
    ...near.map((n) => ({ label: n.id.replace(/-bold$/, ''), note: `%${Math.round(n.similarity * 100)}`, svg: solarSvg(n.body) })),
  ];
  const row = ([label, value, limit]: [string, string, string]) =>
    `<tr><th>${label}</th><td>${value}</td><td>${limit}</td></tr>`;
  const html = `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:32px;width:1216px;background:${light.ground};color:${light.text};font:15px/1.45 system-ui,sans-serif}
    h1{font-size:26px;margin:0 0 20px} h2{font-size:17px;margin:32px 0 12px}
    .top{display:flex;gap:40px;align-items:flex-start}
    .grid{position:relative;width:288px;height:288px;flex:none;background-image:linear-gradient(${light.line} 1px,transparent 1px),linear-gradient(90deg,${light.line} 1px,transparent 1px);background-size:12px 12px}
    .grid>svg,.grid>span svg{position:absolute;inset:0;width:288px;height:288px}
    .grid::after{content:"";position:absolute;inset:24px;border:1px dashed ${light.mark}}
    .sizes{display:flex;gap:20px;align-items:flex-end;padding:20px;border-radius:16px}
    .dark{background:${dark.ground};color:${dark.text};margin-top:12px}
    table{border-collapse:collapse;font-size:15px} th,td{text-align:left;padding:4px 20px 4px 0;font-weight:400} td{font-variant-numeric:tabular-nums} td+td{color:${light.soft}}
    .row{display:grid;grid-template-columns:repeat(13,1fr);gap:16px 6px}
    .cell{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;font-size:12px;line-height:1.25;overflow-wrap:anywhere}
    .cell:first-child{font-weight:700} .cell small{color:${light.soft};font-weight:400}
    .px24 svg{width:24px;height:24px;display:block} canvas{width:72px;height:72px;image-rendering:pixelated}
    ul{margin:12px 0 0;padding-left:20px}
  </style>
  <h1>${icon.entry.name}</h1>
  <div class="top">
    <div class="grid"><span style="opacity:.85">${svg}</span>${spotsSvg(icon)}</div>
    <div>
      <div class="sizes">${[24, 32, 40, 48, 64].map((s) => svg.replace('<svg', `<svg width="${s}" height="${s}"`)).join('')}</div>
      <div class="sizes dark">${[24, 32, 40, 48, 64].map((s) => svg.replace('<svg', `<svg width="${s}" height="${s}"`)).join('')}</div>
    </div>
    <div>
      <table>${(
        [
          ['Mürekkep', `%${comma(metrics.ink)}`, `Solar ortalaması %${comma(solarInk, 0)}`],
          ['Gövde kalınlığı', comma(metrics.body), 'birim'],
          ['Kenar payı', comma(metrics.padding, 2), 'en az 2 birim'],
          ['2 birimden ince yer', `%${comma(metrics.thin)}`, 'turuncu'],
          ['1,5 birimden dar boşluk', comma(metrics.tight), 'mavi, birim kare'],
          ['Boyut', `${metrics.bytes} bayt`, 'gzip, sınır 1024'],
        ] as [string, string, string][]
      )
        .map(row)
        .join('')}</table>
      <ul>${findings.length ? findings.map((f) => `<li>${f.level === 'error' ? 'Hata' : 'Uyarı'}: ${f.message}</li>`).join('') : '<li>Hata ve uyarı yok.</li>'}</ul>
    </div>
  </div>
  <h2>24 px'te en yakın 12 Solar Bold ikonu</h2>
  <div class="row px24">${cells.map((c) => `<div class="cell">${c.svg}<span>${c.label}<br><small>${c.note}</small></span></div>`).join('')}</div>
  <h2>Aynı sıra, yoğunluğu 1 olan ekrandaki pikselleriyle (3 kat büyük)</h2>
  <div class="row">${cells.map((_, i) => `<div class="cell"><canvas width="24" height="24" data-i="${i}"></canvas></div>`).join('')}</div>`;

  const dir = new URL('sheets/', root);
  mkdirSync(dir, { recursive: true });
  const browser = await launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 400 }, deviceScaleFactor: 2 });
  await page.setContent(html);
  await page.evaluate(async ({ list, color }) => {
    await Promise.all(
      list.map(async (text, i) => {
        const img = new Image();
        img.width = img.height = 24;
        const sized = text.replace('<svg', `<svg width="24" height="24" color="${color}"`);
        img.src = `data:image/svg+xml,${encodeURIComponent(sized)}`;
        await img.decode();
        document.querySelector<HTMLCanvasElement>(`canvas[data-i="${i}"]`)!.getContext('2d')!.drawImage(img, 0, 0, 24, 24);
      }),
    );
  }, { list: cells.map((c) => c.svg), color: light.text });
  const path = fileURLToPath(new URL(`${icon.entry.name}.png`, dir));
  await page.screenshot({ path, fullPage: true });
  await browser.close();
  return path;
}

help(import.meta.url);
const { values, positionals } = tryArgs(() =>
  parseArgs({
    allowPositionals: true,
    options: {
      ayrinti: { type: 'boolean', default: false },
      goruntu: { type: 'boolean', default: true },
      solar: { type: 'string', default: '' },
      marka: { type: 'string', default: defaultBrand },
    },
    allowNegative: true,
  }),
);
// Çizilemeyen ikon kendi satırında yazılır, ötekilerin denetimini durdurmaz.
const { icons: entries } = readManifest();
const kit = iconKit(brandOf(values.marka));
const broken: { name: string; message: string }[] = [];
const icons: BuiltIcon[] = [];
for (const entry of entries) await buildIcon(entry, kit).then((icon) => icons.push(icon), (error: Error) => broken.push({ name: entry.name, message: error.message }));
const missing = positionals.filter((n) => !entries.some(({ name }) => name === n));
if (missing.length) {
  console.error(`Listede yok: ${missing.join(', ')}. Adlar source/icons.json içinde.`);
  process.exit(1);
}
const chosen = positionals.length ? icons.filter((i) => positionals.includes(i.entry.name)) : icons;
const results = chosen.map((icon) => {
  const { metrics, findings } = inspect(icon);
  const blank: Finding[] = untouched(icon.entry) ? [{ level: 'error', rule: 'template', message: 'Şablon duruyor: çizimi yap.' }] : [];
  return { icon, metrics, findings: [...blank, ...findings] };
});
const unbuilt = broken.filter(({ name }) => !positionals.length || positionals.includes(name));
for (const { name, message } of unbuilt) console.log(`  HATA   ${name.padEnd(18)} ${message.replace(`${name}: `, '')}`);

let hidden = 0;
for (const { icon, findings } of results)
  for (const f of findings) {
    const quiet = f.level === 'warning' && icon.source !== 'new' && !values.ayrinti && !positionals.length;
    if (quiet) hidden++;
    else console.log(line(icon.entry.name, f));
  }

if (positionals.length) {
  const asked = values.solar.split(',').filter(Boolean);
  const solarInk = mean(icons.filter((i) => i.source === 'solar').map((i) => inkRatio(maskOf(i, 4)) * 100));
  for (const { icon, metrics: m, findings } of results) {
    console.log(
      `  ${icon.entry.name}: mürekkep %${comma(m.ink)}, gövde ${comma(m.body)}, pay ${comma(m.padding, 2)}, ${m.bytes} bayt`,
    );
    if (values.goruntu) console.log(`  görüntü: ${await comparison(icon, m, findings, asked, solarInk)}`);
  }
} else {
  console.log('\n  Kaynak       Adet  Mürekkep  Gövde  Kenar payı');
  for (const source of ['brand', 'solar', 'new'] as const) {
    const of = results.filter((r) => r.icon.source === source);
    console.log(
      `  ${sourceName[source].padEnd(11)} ${String(of.length).padStart(5)}  ${`%${comma(mean(of.map((r) => r.metrics.ink)))}`.padStart(8)}  ${comma(mean(of.map((r) => r.metrics.body))).padStart(5)}  ${comma(mean(of.map((r) => r.metrics.padding)), 2).padStart(10)}`,
    );
  }
  if (hidden) console.log(`\n  Marka ve Solar ikonlarında ${hidden} uyarı var; görmek için --ayrinti ekle.`);
}

const errors = unbuilt.length + results.flatMap((r) => r.findings).filter((f) => f.level === 'error').length;
const warnings = results.flatMap((r) => r.findings).filter((f) => f.level === 'warning').length;
console.log(`\n  ${results.length + unbuilt.length} ikon, ${errors} hata, ${warnings} uyarı.`);
process.exit(errors ? 1 : 0);
