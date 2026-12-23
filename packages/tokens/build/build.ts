// `pnpm tokens`: kaynak → CSS, TypeScript, React Native, Figma, belge listesi.
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { loadTokens, packageDir, TokenError } from './load.ts';
import { assertBrand } from './brand.ts';
import { assertContrast } from './contrast.ts';
import { buildCss } from './css.ts';
import { buildModes, buildNative, buildWeb } from './js.ts';
import { buildFigma, buildMeta } from './meta.ts';

const dist = new URL('dist/', packageDir);
/** Token CSS'i için sınır, gzip düzey 9 (karar 0004). */
const LIMIT = 15 * 1024;

export async function outputs(): Promise<{ files: Record<string, string>; summary: string }> {
  const table = await loadTokens({ writeResolver: true });
  assertBrand(table);
  const pairs = assertContrast(table);
  const css = buildCss(table);
  const size = gzipSync(css, { level: 9 }).length;
  if (size > LIMIT) throw new TokenError(`tokens.css ${size} bayt. Sınır ${LIMIT}.`);
  const web = buildWeb(table);
  const native = buildNative(table);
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

/** Önce geçici dosyaya yazar, sonra adını değiştirir: aynı anda okuyan bir araç yarım dosya görmez. */
function write(name: string, content: string): boolean {
  const target = new URL(name, dist);
  if (existsSync(target) && readFileSync(target, 'utf8') === content) return false;
  const temp = new URL(`${name}.${process.pid}.tmp`, dist);
  writeFileSync(temp, content);
  renameSync(temp, target);
  return true;
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  try {
    mkdirSync(dist, { recursive: true });
    const { files, summary } = await outputs();
    const changed = Object.entries(files).filter(([name, content]) => write(name, content)).map(([name]) => name);
    console.log(`${summary}. ${changed.length > 0 ? `Yazıldı: ${changed.join(', ')}` : 'Değişen dosya yok.'}`);
  } catch (error) {
    console.error(`Token derlemesi durdu.\n${(error as Error).message}`);
    process.exit(1);
  }
}
