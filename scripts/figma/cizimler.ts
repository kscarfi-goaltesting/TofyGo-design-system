// Kelime çizimleri, Tofy ve logo: Figma yükü.
//   node scripts/figma/cizimler.ts
import { readFileSync, readdirSync } from 'node:fs';
import { artNames, folders } from './cizim-adlari.ts';
import { outDir, root, writePayload } from './yuk.ts';

const brand = new URL('brands/tofygo/', root);
const read = (path: string) => readFileSync(new URL(path, brand), 'utf8');
const pictures = JSON.parse(read('pictures/pictures.json')) as { words: Record<string, { en: string; alt: string }> };
const tofy = JSON.parse(read('character/character.json')) as { motions: Record<string, { alt: { en: string } }>; poses: Record<string, { alt: string; file: string }> };
const svgs = (folder: string) => readdirSync(new URL(folder, brand)).filter((file) => file.endsWith('.svg')).map((file) => file.slice(0, -4)).sort();

function item(name: string, path: string, size: number, description: string) {
  const svg = read(path).replace(/<title>[^<]*<\/title>/, '');
  const [, , w, h] = /viewBox="([\d.-]+) ([\d.-]+) ([\d.]+) ([\d.]+)"/.exec(svg)!.slice(1).map(Number) as [number, number, number, number];
  const scale = size / Math.max(w, h);
  return { name, svg: svg.replace('<svg ', `<svg width="${w}" height="${h}" `), width: +(w * scale).toFixed(3), height: +(h * scale).toFixed(3), description };
}
const from = (path: string) => `Kaynak: brands/tofygo/${path}`;
const payloads = {
  kelimeler: { page: 'Çizimler', cell: 240, items: svgs('pictures/word').map((word) => item(`word/${word}`, `pictures/word/${word}.svg`, 240, `${pictures.words[word]!.alt} ${from(`pictures/word/${word}.svg`)}`)) },
  tofy: {
    page: 'Tofy',
    cell: 256,
    items: [
      ...svgs('character/still').map((motion) => item(`tofy/${motion}`, `character/still/${motion}.svg`, 256, `${tofy.motions[motion]!.alt.en} ${from(`character/still/${motion}.svg`)}`)),
      ...svgs('character/pose').map((file) => item(`tofy-pose/${file}`, `character/pose/${file}.svg`, 256, `${Object.values(tofy.poses).find((pose) => pose.file === file)?.alt ?? ''} ${from(`character/pose/${file}.svg`)}`)),
    ],
  },
  logo: {
    page: 'Logo',
    cell: 320,
    items: (['logo', 'logo/lockup', 'app-icon'] as const).flatMap((folder) => svgs(folder).map((file) => item(`${folders[folder]}/${file}`, `${folder}/${file}.svg`, 320, from(`${folder}/${file}.svg`)))),
  },
  sehirler: {
    page: 'Çizimler',
    cell: 320,
    top: 1200,
    items: (['pictures/stamp', 'pictures/printed-stamp', 'pictures/city-view', 'pictures/neighbour', 'pictures/scene', 'pictures/arrow', 'pictures/pattern'] as const).flatMap((folder) => svgs(folder).map((file) => item(`${folders[folder]}/${file}`, `${folder}/${file}.svg`, 320, from(`${folder}/${file}.svg`)))),
  },
  sekiller: { page: 'Çizimler', cell: 320, top: 4800, items: shapes() },
};
/** Dosyası olmayan şekiller (balonun ucu, karekod, yıldız): bileşenin çizdiği SVG, `bilesenler.ts` okurken saklar. */
function shapes() {
  const found = new Map<string, { svg: string; by: Set<string> }>();
  for (const file of readdirSync(outDir).filter((name) => /^([A-Z]\w+|(?:sayfa|ekran)-(?!metin)[\w-]+)\.json$/.test(name.replace(/^belge-/, '')))) {
    const { drawings = {} } = JSON.parse(readFileSync(new URL(file, outDir), 'utf8')) as { drawings?: Record<string, string> };
    for (const [key, svg] of Object.entries(drawings)) {
      if (artNames.has(key)) continue;
      if (!found.has(key)) found.set(key, { svg: svg.replace(/calc\(([\d.]+px)\)/g, '$1'), by: new Set() });
      found.get(key)!.by.add(file.slice(0, -5).replace(/^belge-/, ''));
    }
  }
  return [...found].map(([key, { svg, by }]) => {
    const [w, h] = [/ width="([\d.]+)"/, / height="([\d.]+)"/].map((pattern) => Number(pattern.exec(svg)![1]));
    return { name: `sekil/${key.slice(2)}`, svg, width: w!, height: h!, description: `${[...by].sort().join(', ')} bileşeninin çizdiği şekil.` };
  });
}
for (const [name, data] of Object.entries(payloads)) {
  const { files, bytes } = writePayload(name, ['cizimler'], data);
  console.log(name, data.items.length, files.length, `${Math.round(bytes / 1024)} KB`);
}
