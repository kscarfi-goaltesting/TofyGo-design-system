// Yalnız token çıktısı: kaynak → CSS, TypeScript, React Native, Figma, belge listesi. Her marka için ayrı çıktı.
//   node build/build.ts            bütün markalar
//   node build/build.ts <marka>    tek marka
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { brandIds, defaultBrand, readBrand } from '../../brand/build/read.ts';
import { fontLine } from '../../brand/build/sfnt.ts';
import { outputOf, writeFiles } from '../../brand/build/write.ts';
import { assertBrand } from './brand.ts';
import { assertContrast } from './contrast.ts';
import { buildCss } from './css.ts';
import { buildModes, buildNative, buildWeb } from './js.ts';
import { loadTokens, TokenError } from './load.ts';
import { buildFigma, buildMeta } from './meta.ts';
import { assertSurfaces } from './surfaces.ts';

/** Token CSS'i için sınır, gzip düzey 9 (karar 0004). Her marka kendi başına bu sınırın altındadır. */
const LIMIT = 15 * 1024;

export async function outputs(brand = defaultBrand): Promise<{ files: Record<string, string>; summary: string }> {
  const table = await loadTokens({ brand, writeResolver: true });
  assertBrand(table, brand);
  const pairs = assertContrast(table);
  assertSurfaces(table);
  const css = buildCss(table);
  const size = gzipSync(css, { level: 9 }).length;
  if (size > LIMIT) throw new TokenError(`tokens.css ${size} bayt. Sınır ${LIMIT}.`);
  const web = buildWeb(table);
  const { fonts, path } = readBrand(brand);
  const native = buildNative(table, fonts.faces, Object.fromEntries(fonts.faces.map(({ file }) => [file, fontLine(readFileSync(path('fonts', `${file}.ttf`)))])));
  const modes = buildModes();
  return {
    files: {
      'tokens.css': css,
      'index.js': web.js,
      'index.d.ts': web.dts,
      'native.js': native.js,
      'native.d.ts': native.dts,
      'modes.js': modes.js,
      'modes.d.ts': modes.dts,
      'meta.json': `${JSON.stringify(buildMeta(table), null, 1)}\n`,
      'figma.json': `${JSON.stringify(buildFigma(table), null, 1)}\n`,
      'contrast.json': `${JSON.stringify(pairs.map((p) => ({ ...p, ratio: +p.ratio.toFixed(2) })), null, 1)}\n`,
    },
    summary: `${table.tokens.length} token, ${pairs.length} kontrast ölçümü, tokens.css ${(size / 1024).toFixed(1)} KB (sınır ${LIMIT / 1024} KB)`,
  };
}

export async function buildTokens(brand: string): Promise<string> {
  const { files, summary } = await outputs(brand);
  const changed = writeFiles(outputOf(brand, 'tokens'), new Map(Object.entries(files)));
  return `${summary}. ${changed ? `${changed} dosya yazıldı.` : 'Değişen dosya yok.'}`;
}

if (import.meta.main) {
  const wanted = process.argv.slice(2);
  for (const brand of wanted.length ? wanted : brandIds())
    await buildTokens(brand).then(
      (summary) => console.log(`${brand}: ${summary}`),
      (error: Error) => {
        console.error(`${brand}: token derlemesi durdu.\n${error.message}`);
        process.exitCode = 1;
      },
    );
}
