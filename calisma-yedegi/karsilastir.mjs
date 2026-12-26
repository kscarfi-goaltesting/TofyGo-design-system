import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { createHash } from 'node:crypto';
const old = '/tmp/claude-0/s/845220281294/scratchpad/eski/packages', now = '/home/user/tofygo-design-system/packages';
const list = (d) => existsSync(d) ? readdirSync(d, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => relative(d, join(e.parentPath, e.name))) : [];
const hash = (f) => createHash('sha1').update(readFileSync(f)).digest('hex');
const rename = (s) => s.replaceAll('paw-window', 'emblem-window').replaceAll('paw-fill', 'emblem-fill').replaceAll('paw-loading', 'emblem-loading').replaceAll('tofy-', 'character-');
function compare(label, a, b, map = rename) {
  const before = list(a), after = new Set(list(b)); let same = 0; const diff = [], gone = [];
  for (const f of before) { const g = map(f); if (!after.has(g)) { gone.push(f); continue; } after.delete(g); hash(join(a, f)) === hash(join(b, g)) ? same++ : diff.push(f); }
  console.log(`${label}: ${before.length} eski, aynı ${same}, farklı ${diff.length} ${diff.slice(0, 5)}, yok ${gone.length} ${gone.slice(0, 5)}, yeni ${after.size} ${[...after].slice(0, 5)}`);
}
compare('art/assets', `${old}/art/assets`, `${now}/art/generated/assets`);
compare('motion/assets', `${old}/motion/assets`, `${now}/motion/generated/assets`);
compare('icons/svg', `${old}/icons/svg`, `${now}/icons/generated/svg`, (s) => s.replace(/(^|\/)paw/, '$1emblem'));
