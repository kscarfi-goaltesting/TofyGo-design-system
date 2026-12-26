import { gzipSync } from 'node:zlib'; import { readFileSync } from 'node:fs';
import { packs } from '/home/user/tofygo-design-system/packages/art/test/packs.ts';
const strip = (f: string) => readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/^\s+/gm, '');
for (const { name, web } of packs) { const files = [...web.files]; console.log(name, gzipSync(files.map(strip).join(''), { level: 9 }).length, files.map((f) => `${f.split('/').slice(-3).join('/')} ${gzipSync(strip(f), { level: 9 }).length}`).join(' | ')); }
