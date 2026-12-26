import { readLinks } from '/home/user/tofygo-design-system/apps/docs/src/doc/links.ts';
import { ways } from '/home/user/tofygo-design-system/apps/docs/src/doc/screen-ways.ts';
import { readFileSync } from 'node:fs';
const links = await readLinks();
const by = new Map(links.pieces.map((piece) => [piece.id, piece]));
const reached = new Set<string>();
const walk = (id: string) => { for (const next of by.get(id)?.uses ?? []) if (!reached.has(next)) { reached.add(next); walk(next); } };
for (const piece of links.pieces) if (piece.layer === 'screen') walk(piece.id);
const rows = JSON.parse(readFileSync('/home/user/tofygo-design-system/docs/bilesen-matrisi.json', 'utf8'));
const list = (Array.isArray(rows) ? rows : rows.components ?? rows.bilesenler) as { name?: string; ad?: string; group?: string; grup?: string }[];
const groups = new Map<string, string[]>();
let count = 0;
for (const row of list) { const name = (row.name ?? row.ad)!; const group = row.group ?? row.grup ?? '?'; if (reached.has(name) || ways[name]?.screen) continue; count++; groups.set(group, [...(groups.get(group) ?? []), name]); }
for (const [group, names] of groups) console.log(`${group}: ${names.join(', ')}`);
console.log(count);
