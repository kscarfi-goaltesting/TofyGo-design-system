// Solar'dan bir Bold ikon ekler.
// pnpm icons:add bell-bing Reminder --kategori device --tr "hatırlatma" --en "reminder" [--hareket select] [--yetiskin]
import { rmSync, writeFileSync } from 'node:fs';
import { write } from './generate.ts';
import { checkName, entryFrom, fail, guard, help, readArgs } from './lib/entry.ts';
import { buildIcon, exportNameOf, readManifest, root, writeManifest } from './lib/icons.ts';
import { inspect } from './lib/rules.ts';
import { searchSolar, solarSet, solarSource } from './lib/solar.ts';

const usage = 'pnpm icons:add bell-bing Reminder --kategori device --tr "hatırlatma" --en "reminder"';
help(import.meta.url);
const { values, positionals } = readArgs();
const [asked, as] = positionals;
if (!asked) fail(`Solar kimliğini yaz.\nKullanım: ${usage}`);

const bare = asked.replace(/^solar:/, '');
if (/-(linear|outline|broken|line-duotone|bold-duotone)$/.test(bare)) fail('yalnızca Bold stili alınır. Çizgi ikonu markada yok.');
const solarId = bare.endsWith('-bold') ? bare : `${bare}-bold`;
const found = solarSet()[solarId];
if (!found) {
  const near = searchSolar(bare.split('-')).slice(0, 12);
  fail(`Solar Bold içinde "${bare}" yok.${near.length ? ` Benzerleri: ${near.join(', ')}` : ''}`);
}

const manifest = readManifest();
const twin = manifest.icons.find((i) => i.solarId === solarId);
if (twin) fail(`bu çizim zaten var: ${exportNameOf(twin.name)}`);
const name = checkName(as ?? bare.replace(/-bold$/, ''), manifest, usage);
const entry = entryFrom(values, manifest, { name, source: 'solar', solarId });

const file = new URL(`source/solar/${name}.svg`, root);
writeFileSync(file, solarSource(found.body), { flag: 'wx' });
const { findings } = inspect(await buildIcon(entry));
const errors = findings.filter((f) => f.level === 'error' && f.rule !== 'text');
if (errors.length) {
  rmSync(file);
  fail(`${solarId} kurallara uymuyor:\n${errors.map((e) => `  - ${e.message}`).join('\n')}`);
}
for (const f of findings) console.log(`Uyarı: ${f.message}`);
writeManifest({ ...manifest, icons: [...manifest.icons, entry] });
await guard(write());
console.log(`Eklendi: import { ${exportNameOf(name)} } from '@tofygo/icons'`);
if (entry.tags.tr[0] === 'TODO') console.log('Arama kelimelerini source/icons.json içine yaz; yazılana kadar denetim geçmez.');
