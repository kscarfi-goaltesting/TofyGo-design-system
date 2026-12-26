import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
const css = readFileSync('/home/user/tofygo-design-system/packages/react/dist/styles.css', 'utf8');
const gz = (t) => gzipSync(t, { level: 9 }).length;
console.log('toplam', gz(css), (gz(css) / 1024).toFixed(2), 'ham', css.length);
// Her üst düzey kural çıkarılınca kaç bayt kazanılır? Yalnızca en pahalı bileşenler.
const rules = []; let depth = 0, start = 0;
for (let i = 0; i < css.length; i++) { if (css[i] === '{') depth++; else if (css[i] === '}') { depth--; if (depth === 0) { rules.push(css.slice(start, i + 1)); start = i + 1; } } }
const groups = new Map();
for (const r of rules) { const name = /\.ds-([a-z]+(?:-[a-z]+)*)(?:__|\b)/.exec(r)?.[1] ?? r.slice(0, 30); groups.set(name, [...(groups.get(name) ?? []), r]); }
const cost = [...groups].map(([name, list]) => [name, list.join('').length, list.length]).sort((a, b) => b[1] - a[1]);
console.log(cost.slice(0, 60).map(([n, s, c]) => `${s} ${n} (${c})`).join(' | '));
const whole = gz(css);
const saved = [...groups].map(([name, list]) => { const set = new Set(list); return [name, whole - gz(rules.filter((r) => !set.has(r)).join('')), list.join('').length]; }).sort((a, b) => b[1] - a[1]);
console.log('\nçıkarılınca (gzip / ham):', saved.slice(0, 40).map(([n, g, r]) => `${g}/${r} ${n}`).join(' | '));
// Tek tek kural: en pahalı 40 kural
const one = rules.slice(2).map((r) => [whole - gz(css.replace(r, '')), r]).sort((a, b) => b[0] - a[0]);
console.log('\n' + one.slice(0, 45).map(([g, r]) => `${g} ${r.slice(0, 230)}`).join('\n'));
