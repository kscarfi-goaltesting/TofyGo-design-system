// Kelime çizimleri, Tofy ve logo: Figma yükü.
//   node scripts/figma/cizimler.ts
import { readFileSync, readdirSync } from 'node:fs';
import { root, writePayload } from './yuk.ts';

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
  logo: { page: 'Logo', cell: 320, items: svgs('logo').map((file) => item(`logo/${file}`, `logo/${file}.svg`, 320, from(`logo/${file}.svg`))) },
};
for (const [name, data] of Object.entries(payloads)) {
  const { files, bytes } = writePayload(name, ['cizimler'], data);
  console.log(name, data.items.length, files.length, `${Math.round(bytes / 1024)} KB`);
}
