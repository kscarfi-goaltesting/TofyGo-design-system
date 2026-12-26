import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
const css = readFileSync('/home/user/tofygo-design-system/packages/react/dist/styles.css', 'utf8');
const gz = (t) => gzipSync(t, { level: 9 }).length;
const own = /--_[a-z0-9-]+/g;
const count = new Map(), first = new Map(), last = new Map();
for (const m of css.matchAll(own)) { count.set(m[0], (count.get(m[0]) ?? 0) + 1); if (!first.has(m[0])) first.set(m[0], m.index); last.set(m[0], m.index); }
// Kısaltılmış adlar: en çok iki üç harfli olanlar. Kodun verdiği adlar uzundur, onlara dokunulmaz.
const free = [...count.keys()].filter((n) => /^--_[a-z][a-z0-9]{0,1}$/.test(n));
console.log('ad', free.length, 'bugün', gz(css));
const apply = (order, name) => { const map = new Map(order.map((n, i) => [n, name(i)])); return css.replace(own, (n) => map.get(n) ?? n); };
const taken = new Set([...count.keys()].filter((n) => !free.includes(n)));
const b36 = (chars) => (i) => { const out = []; let k = i; if (k < 26) return '--_' + String.fromCharCode(97 + k); k -= 26; return '--_' + String.fromCharCode(97 + Math.floor(k / chars.length)) + chars[k % chars.length]; };
const letters = 'abcdefghijklmnopqrstuvwxyz', digits = '0123456789', both = letters + digits;
const byCount = [...free].sort((a, b) => count.get(b) - count.get(a) || (a < b ? -1 : 1));
const report = (label, order, chars = both) => { const out = apply(order, b36(chars)); console.log(label, gz(out), 'ham', out.length); };
report('sıklık', byCount);
for (const top of [0, 26, 40, 60]) {
  const head = byCount.slice(0, Math.max(26, top)).slice(0, top);
  const rest = free.filter((n) => !head.includes(n)).sort((a, b) => first.get(a) - first.get(b));
  report(`ilk ${top} sıklık, kalanı görünme sırası`, [...head, ...rest]);
  report(`  aynı, rakamlar önde`, [...head, ...rest], digits + letters);
}
// En sık 26'nın kendi içindeki sırası sonucu değiştirir mi?
const rest = free.filter((n) => !byCount.slice(0, 26).includes(n)).sort((a, b) => last.get(a) - last.get(b));
report('26 sıklık, kalanı son görünme', [...byCount.slice(0, 26), ...rest]);
import { globSync } from 'node:fs';
const frames = [...new Set([...css.matchAll(/@keyframes ([a-z0-9-]+)/g)].map((m) => m[1]))];
const packages = '/home/user/tofygo-design-system/packages/';
const code = globSync('{react,core,icons,art,motion,player,brand}/src/**/*.{ts,tsx}', { cwd: packages }).filter((f) => !f.includes('.test.')).map((f) => readFileSync(packages + f, 'utf8')).join('\n');
const inCode = frames.filter((f) => code.includes(f));
console.log('kare adı', frames.length, 'kodda geçen', inCode);
const mine = frames.filter((f) => !inCode.includes(f)).sort((a, b) => b.length - a.length);
const pattern = new RegExp(`(?<![\\w.-])(?:${mine.join('|')})(?![\\w-])`, 'g');
const map = new Map(mine.map((n, i) => [n, 'ds-' + (10 + i).toString(36)]));
const shorter = css.replace(pattern, (n) => map.get(n));
console.log('kare adları kısalınca', gz(shorter), 'ham', shorter.length);
