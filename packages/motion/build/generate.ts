import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { soundFiles, soundNames, tofyMotionFiles, tofyMotionNames } from '@tofygo/core';
import { toLottie } from './lottie.ts';
import { stillSvg } from './svg.ts';
import { buildTofy } from './tofy.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const brand = process.env['TOFYGO_BRAND'] ?? join(root, '../../../tofygo-branding-website');
const write = (path: string, content: string | Uint8Array): void => {
  const target = join(root, path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
};
const header = '// Bu dosya üretilir: pnpm --filter @tofygo/motion generate\n';
/** Tek tırnaklı dizgi. JSON.parse, büyük veride nesne yazımından daha hızlı ayrıştırılır. */
const quote = (text: string): string => `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const dataModule = (json: string): string => `${header}export default JSON.parse(${quote(json)}) as object;\n`;
const textModule = (text: string): string => `${header}export default ${quote(text)};\n`;

for (const name of tofyMotionNames) {
  const motion = buildTofy(name, name, tofyMotionFiles[name]);
  const json = JSON.stringify(toLottie(motion));
  write(`assets/lottie/${name}.json`, json);
  write(`src/data/lottie/${name}.ts`, dataModule(json));
  const still = stillSvg(motion);
  write(`assets/still/${name}.svg`, still);
  write(`src/data/still/${name}.ts`, textModule(still));
}

// Sesler: m4a (AAC) iOS, Android ve bütün tarayıcılarda çalar.
if (existsSync(join(brand, 'site/kit/ses'))) {
  rmSync(join(root, 'assets/sound'), { recursive: true, force: true });
  const families = readdirSync(join(brand, 'site/kit/ses/m4a'));
  for (const file of soundNames.flatMap((n) => [...soundFiles[n]])) {
    const family = families.find((f) => existsSync(join(brand, 'site/kit/ses/m4a', f, `TofyGo-ses-${file}.m4a`)));
    if (!family) throw new Error(`Ses yok: ${file}`);
    const bytes = readFileSync(join(brand, 'site/kit/ses/m4a', family, `TofyGo-ses-${file}.m4a`));
    write(`assets/sound/${file}.m4a`, bytes);
    write(`src/data/sound/${file}.ts`, `${header}export default 'data:audio/mp4;base64,${bytes.toString('base64')}';\n`);
  }
}

const entry = (name: string, folder: string, file: string): string =>
  `  ${/^[a-z]+$/.test(name) ? name : `'${name}'`}: () => import('./data/${folder}/${file}.ts'),`;
const paws = ['paw-fill', 'paw-loading', 'stamp-press'];
write(
  'src/loaders.ts',
  `${header}import type { SoundName, TofyMotion } from '@tofygo/core';
import type { PawMotion } from './types.ts';

type Loader<T> = () => Promise<{ default: T }>;

export const tofyLoaders: Record<TofyMotion, Loader<object>> = {
${tofyMotionNames.map((n) => entry(n, 'lottie', n)).join('\n')}
};

export const stillLoaders: Record<TofyMotion, Loader<string>> = {
${tofyMotionNames.map((n) => entry(n, 'still', n)).join('\n')}
};

export const pawLoaders: Record<PawMotion, Loader<object>> = {
${paws.map((n) => entry(n, 'lottie', n)).join('\n')}
};

export const soundLoaders: Record<SoundName, readonly Loader<string>[]> = {
${soundNames
  .map((n) => `  ${/^[a-z]+$/.test(n) ? n : `'${n}'`}: [${soundFiles[n].map((f) => `() => import('./data/sound/${f}.ts')`).join(', ')}],`)
  .join('\n')}
};
`,
);
