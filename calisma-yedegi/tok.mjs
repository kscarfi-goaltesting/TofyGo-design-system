import fs from 'node:fs';
const m = JSON.parse(fs.readFileSync('/home/user/tofygo-design-system/packages/tokens/dist/meta.json', 'utf8'));
const re = new RegExp(process.argv[2] ?? '.');
for (const t of m) {
  if (!re.test(t.id)) continue;
  const v = typeof t.value === 'object' ? Object.entries(t.value).map(([k, x]) => `${k}=${typeof x === 'object' ? JSON.stringify(x) : x}`).join(' ') : t.value;
  console.log(t.id.padEnd(38), v, '  <', t.chain.join(' < '), t.description ? `(${t.description})` : '');
}
