/**
 * Her çizimi tek sayfada gösterir. Çizimleri paketin kendi işlevleriyle yükler; yani burada görünen,
 * bileşenlerin alacağı şeydir.
 *
 *   pnpm --filter @brand/tofygo-tools sheet
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  arrowNames,
  arrows,
  cities,
  cityNames,
  loadCityView,
  loadEmblemWindow,
  loadLockup,
  loadNeighbour,
  loadPattern,
  loadPose,
  loadPrintedStamp,
  loadScene,
  loadStamp,
  loadTeachingPicture,
  loadWord,
  lockupNames,
  logoNames,
  logos,
  neighbourNames,
  patternNames,
  poseNames,
  sceneNames,
  svgToUrl,
  teachingNames,
  windowNames,
  wordNames,
  words,
  type SvgText,
} from '../../../../packages/art/src/index.ts';
import { fileUri, openBrowser, svgUri } from '../../../../packages/brand/build/canvas.ts';
import { emblemShape } from '../../../../packages/brand/src/index.ts';
import { brand, iconFiles } from './kit.ts';
import { toeEllipse, windowSvg } from './window.ts';

const [passport, dark, paper, dusk] = ['#8350DA', '#3A2462', '#FFF4E0', '#B596E9'];

interface Item {
  label: string;
  url: string;
  surface?: string;
}

const card = ({ label, url, surface = '#FFFFFF' }: Item, height: number): string => `<figure>
  <div style="height:${height}px;background:${surface}"><img src="${url}" alt=""></div>
  <figcaption>${label}</figcaption>
</figure>`;

const section = (title: string, items: readonly Item[], columns: number, height: number): string =>
  `<h2>${title}</h2><div class="grid" style="grid-template-columns:repeat(${columns},1fr)">${items.map((item) => card(item, height)).join('')}</div>`;

const collect = <N extends string>(names: readonly N[], make: (name: N) => Promise<Item>): Promise<Item[]> => Promise.all(names.map(make));

const giant = `<svg viewBox="${emblemShape.viewBox}" fill="#7345C4"><path d="${emblemShape.base}"/>${emblemShape.segments.map((toe) => toeEllipse(toe)).join('')}</svg>`;

/** Dünya haritasında şehirlerin yeri. */
const mapSvg: SvgText = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900.5"><image href="${svgToUrl(await loadScene('world-map'))}" width="1600" height="900.5"/>${cityNames
  .map((name) => {
    const { x, y } = cities[name].map;
    return `<circle cx="${x * 1600}" cy="${y * 900.5}" r="9" fill="${dark}" stroke="${paper}" stroke-width="4"/>`;
  })
  .join('')}</svg>`;

const file = (path: string): Buffer => readFileSync(brand.path(path));

const sections = [
  section(
    'Logo',
    logoNames.map((name) => ({ label: name, url: svgToUrl(logos[name]), surface: name === 'on-dark' ? dark : name === 'mono-light' ? passport : paper })),
    4,
    110,
  ),
  section(
    'İkonlu logo ve uygulama simgesi',
    await collect(lockupNames, async (name) => ({ label: name, url: svgToUrl(await loadLockup(name)), surface: name.endsWith('on-dark') ? dark : paper })),
    5,
    150,
  ),
  section('Damga (240 px altı)', await collect(cityNames, async (name) => ({ label: `${name} · ${cities[name].nameTr}`, url: svgToUrl(await loadStamp(name)) })), 8, 170),
  section('Damga, koyu zeminde', await collect(cityNames, async (name) => ({ label: name, url: svgToUrl(await loadStamp(name, 'dark')), surface: dark })), 8, 170),
  section('Baskı dokulu damga (240 px ve üstü)', await collect(cityNames, async (name) => ({ label: name, url: svgToUrl(await loadPrintedStamp(name)), surface: paper })), 4, 330),
  section('Şehir sahnesi, gece treni, dünya haritası', await collect(sceneNames, async (name) => ({ label: name, url: svgToUrl(await loadScene(name)) })), 3, 300),
  section('Pati penceresi parmağı için kesit', await collect(cityNames, async (name) => ({ label: name, url: svgToUrl(await loadCityView(name)) })), 8, 210),
  section(
    'Parçalardan kurulan pati penceresi ve haritada şehirlerin yeri',
    [
      { label: 'İstanbul, London, New York, Tokyo', url: svgUri(windowSvg(['istanbul', 'london', 'new-york', 'tokyo'])), surface: paper },
      { label: 'Lizbon, Kahire, Rio, Seul', url: svgUri(windowSvg(['lisbon', 'cairo', 'rio', 'seoul'])), surface: paper },
      { label: 'cities[…].map', url: svgToUrl(mapSvg) },
    ],
    3,
    330,
  ),
  section('Kelime çizimleri', await collect(wordNames, async (name) => ({ label: `${words[name].en} · ${words[name].tr}`, url: svgToUrl(await loadWord(name)) })), 8, 170),
  section('Komşular', await collect(neighbourNames, async (name) => ({ label: name, url: svgToUrl(await loadNeighbour(name)) })), 8, 270),
  section('Tofy’nin pozları', await collect(poseNames, async (name) => ({ label: name, url: svgToUrl(await loadPose(name)) })), 4, 270),
  section('Pati penceresi', await collect(windowNames, async (name) => ({ label: name, url: await loadEmblemWindow(name), surface: name === 'tofy-light-pad' ? dark : paper })), 3, 360),
  section('Örnek öğretim çizimleri', await collect(teachingNames, async (name) => ({ label: name, url: await loadTeachingPicture(name) })), 5, 220),
  section('Desen', await collect(patternNames, async (name) => ({ label: name, url: svgToUrl(await loadPattern(name)) })), 4, 260),
  section('Öğretim oku', arrowNames.map((name) => ({ label: name, url: svgToUrl(arrows[name]) })), 6, 90),
  section(
    'Uygulama ve site simgeleri',
    Object.keys(iconFiles).map((name) => ({
      label: name,
      url: fileUri(file(`app-icon/${name}`), name.endsWith('.svg') ? 'image/svg+xml' : name.endsWith('.ico') ? 'image/x-icon' : 'image/png'),
      surface: dusk,
    })),
    7,
    120,
  ),
];

const css = file('fonts/fonts.css').toString('utf8').replace(/url\("\.\/([^"]+)"\)/g, (_, name: string) => `url("${fileUri(file(`fonts/${name}`), 'font/woff2')}")`);

const html = `<!doctype html><html lang="tr"><meta charset="utf-8"><style>${css}
body{margin:0;padding:32px;width:1536px;background:#F7F5FF;color:${dark};font:400 15px/1.4 "Atkinson Hyperlegible Next","Atkinson Hyperlegible Next Fallback"}
h1,h2{font-family:"Baloo 2","Baloo 2 Fallback";margin:28px 0 10px;line-height:1.1}h1{font-size:44px;margin-top:0}h2{font-size:26px}
.grid{display:grid;gap:12px}figure{margin:0;min-width:0}figure div{display:flex;align-items:center;justify-content:center;padding:10px;border-radius:16px;overflow:hidden}
img{max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain}figcaption{margin-top:4px;text-align:center;overflow-wrap:anywhere}
.type p{margin:4px 0}.giant{position:relative;height:300px;border-radius:24px;background:${passport};overflow:hidden}.giant svg{position:absolute;width:1000px;left:250px;top:-110px;transform:rotate(16deg)}
</style>
<h1>TofyGo çizimleri</h1>
<div class="type"><p style="font:700 40px/1.2 'Baloo 2'">Baloo 2: İstanbul, Ağır, Şehir, Çığ, Ömür, Üzüm</p>
<p style="font-size:28px">Atkinson 400: Işıl’ın “ılık” çayı – şöyle böyle… â î û é ñ ß ₺ × 0123456789</p>
<p style="font-size:28px;font-weight:700">Atkinson 700: Işıl’ın “ılık” çayı – şöyle böyle… â î û é ñ ß ₺ × 0123456789</p>
<p style="font-size:28px">Ek Latin: Łódź, Čeština, Őrség, București, Rīga</p></div>
<h2>Dev iz</h2><div class="giant">${giant}</div>
${sections.join('')}
</html>`;

const { browser, pages: [page] } = await openBrowser();
await page.setViewportSize({ width: 1600, height: 1000 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map((image) => image.decode()));
});
const path = join(import.meta.dirname, 'contact-sheet.png');
await page.screenshot({ path, fullPage: true });
await browser.close();
console.log(`${path} yazıldı.`);
