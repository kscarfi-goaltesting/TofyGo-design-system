// Bütün kümelerin dar kap denemesi için yük üretir. Kümeler yeniden kurulunca yeniden koşar: node scripts/figma/esnek.ts [Ad …]
import { readFileSync } from 'node:fs';
import { root, writePayload } from './yuk.ts';

const only = process.argv.slice(2);
const { bilesenler } = JSON.parse(readFileSync(new URL('docs/figma/durum.json', root), 'utf8')) as { bilesenler: Record<string, { id: string }> };
const sets = Object.entries(bilesenler).filter(([name]) => !only.length || only.includes(name)).map(([, { id }]) => id);
console.log(sets.length, writePayload('esnek', ['esnek'], { sets }).bytes);
