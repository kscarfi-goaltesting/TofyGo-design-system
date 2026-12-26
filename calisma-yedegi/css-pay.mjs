// Her stil dosyası çıkarılınca toplam kaç bayt azalır?
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';
const css = readFileSync('/home/user/tofygo-design-system/packages/react/dist/styles.css', 'utf8');
const g = (s) => gzipSync(s, { level: 9 }).length; const all = g(css);
// kural kural: ilk sınıf adına göre grupla
const groups = {}; let depth = 0, start = 0; const parts = [];
for (let i = 0; i < css.length; i++) { if (css[i] === '{') depth++; if (css[i] === '}') { depth--; if (depth === 0) { parts.push(css.slice(start, i + 1)); start = i + 1; } } }
for (const p of parts) { const m = p.match(/\.ds-([a-z]+(?:-[a-z]+)*)/); const key = m ? m[1].split('__')[0] : 'token'; (groups[key] ??= []).push(p); }
const rows = Object.entries(groups).map(([k, list]) => { const rest = parts.filter((p) => !list.includes(p)).join(''); return [k, all - g(rest), list.join('').length]; }).sort((a, b) => b[1] - a[1]);
console.log(all, rows.slice(0, 40).map(([k, z, r]) => `${k}:${z}(${r})`).join('  '));
