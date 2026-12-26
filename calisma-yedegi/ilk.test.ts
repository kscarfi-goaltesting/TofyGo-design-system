import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { packs } from '/home/user/tofygo-design-system/packages/art/test/packs.ts';
const strip = (file: string) => readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/^\s+/gm, '');
for (const { name, web } of packs) for (const file of web.files) if (!file.includes('/data/')) console.log(name, file.replace('/home/user/tofygo-design-system/', ''), strip(file).length, gzipSync(strip(file), { level: 9 }).length);
