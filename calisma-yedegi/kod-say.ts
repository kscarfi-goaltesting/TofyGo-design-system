import { globSync, readFileSync } from 'node:fs';
const root = '/home/user/tofygo-design-system/';
let n = 0, own = 0; const mods = new Map<string, Set<string>>();
for (const file of globSync('kitap/**/*.md', { cwd: root })) {
  const text = readFileSync(root + file, 'utf8');
  for (const match of text.matchAll(/^```(tsx|ts|jsx)\n([\s\S]*?)\n```/gm)) {
    n++; if (!file.startsWith('kitap/bilesenler/')) own++;
    const tab = [...text.slice(0, match.index).matchAll(/\{% (?:tab title="([^"]+)"|endtab) %\}/g)].at(-1)?.[1] ?? '-';
    for (const [, m] of match[2]!.matchAll(/from '([^']+)'/g)) { const key = `${m}`; (mods.get(key) ?? mods.set(key, new Set()).get(key)!).add(tab); }
  }
}
console.log(n, own); for (const [m, tabs] of [...mods].sort()) console.log(m, [...tabs].join(' | '));
