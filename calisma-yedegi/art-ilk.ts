import { gzipSync } from 'node:zlib';
import { readFileSync } from 'node:fs';
const { packs } = await import('/tmp/claude-0/s/845220281294/scratchpad/temiz/packages/art/test/packs.ts');
const strip = (file: string) => readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/^\s+/gm, '');
for (const { name, web } of packs) { console.log(name); const files=[...web.files] as string[]; let all=''; for (const f of files) { const t=strip(f); all+=t; console.log(gzipSync(t,{level:9}).length, f.replace('/home/user/tofygo-design-system/','')); } console.log('toplam', gzipSync(all,{level:9}).length); }
