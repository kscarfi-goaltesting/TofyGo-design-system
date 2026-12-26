import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { baseCharacters, extendedCharacters } from '/home/user/tofygo-design-system/packages/brand/build/fonts.ts';
import { readFont } from '/home/user/tofygo-design-system/packages/brand/build/sfnt.ts';
const subset = createRequire('/home/user/tofygo-design-system/packages/brand/build/fonts.ts')('subset-font');
const f = '/tmp/claude-0/s/845220281294/scratchpad/font-ara/', R = '/home/user/tofygo-design-system/brands/';
const features = ['kern', 'liga', 'ccmp', 'locl', 'mark', 'mkmk', 'tnum', 'pnum', 'frac', 'numr', 'dnom', 'case'];
await Promise.all(([['Archivo 700', R + 'kerte/fonts/source/Archivo.ttf', { wght: 700, wdth: 100 }], ['Archivo 400', R + 'kerte/fonts/source/Archivo.ttf', { wght: 400, wdth: 100 }], ['Nunito 400', R + 'pirpir/fonts/source/Nunito.ttf', { wght: 400 }], ['Nunito 700', R + 'pirpir/fonts/source/Nunito.ttf', { wght: 700 }], ['Gabarito 800', f + 'Gabarito.ttf', { wght: 800 }]] as const).map(async ([name, file, axes]) => {
  const bytes = readFileSync(file); const all = [...readFont(bytes).codepoints];
  const latin = (c: number) => c < 0x250 || (c >= 0x2b0 && c < 0x370) || (c >= 0x1e00 && c < 0x1f00) || (c >= 0x2000 && c < 0xa000);
  const sets = { simdi: all.filter((c) => c < 0x900 || (c >= 0x1e00 && c < 0xa000)), latin: all.filter(latin), arayuz: all.filter((c) => (baseCharacters + extendedCharacters).includes(String.fromCodePoint(c)) || (c >= 0x300 && c < 0x370)) };
  const out = [];
  for (const [key, codes] of Object.entries(sets)) out.push(`${key} ${codes.length} harf ${((await subset(bytes, String.fromCodePoint(...codes), { targetFormat: 'sfnt', keepFeatures: features, preserveNameIds: [0, 13, 14], variationAxes: axes })).length / 1000).toFixed(1)} KB`);
  const web = await subset(bytes, baseCharacters, { targetFormat: 'woff2', keepFeatures: features, preserveNameIds: [0, 13, 14], variationAxes: axes });
  console.log(name, '|', out.join(' | '), '| web', (web.length / 1000).toFixed(1));
}));
