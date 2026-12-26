import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = '/home/user/tofygo-design-system/kitap/.gitbook/assets';
const by = {};
const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else if (p.endsWith('.png')) { const b = readFileSync(p); const n = b.readUInt32BE(33) / 3; const k = n > 128 ? '129-255' : n > 64 ? '65-128' : n > 48 ? '49-64' : '1-48'; by[k] ??= [0, 0]; by[k][0]++; by[k][1] += b.length; } } };
walk(root); console.log(by);
