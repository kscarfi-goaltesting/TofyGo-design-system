// Son turun tablolarını ve matrisin biçim sütununu denetler.
//   node scripts/tables.ts      docs/son-tur içindeki tabloda boş hücre, eksik bileşen ya da matriste yanlış yazılmış biçim varsa durur
import { readdirSync, readFileSync } from 'node:fs';
import { readApi } from './lib/api.ts';
import { components, root } from './lib/components.ts';

const problems: string[] = [];
const folder = `${root}docs/son-tur/`;
let rows = 0;

/** `|` ile ayrılmış satırın hücreleri. Kod içindeki `\\|` hücre sınırı değildir. */
const cells = (line: string) => line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((cell) => cell.trim());

for (const file of readdirSync(folder).filter((name) => name.endsWith('.md'))) {
  let columns = 0;
  for (const [index, line] of readFileSync(folder + file, 'utf8').split('\n').entries()) {
    if (!line.startsWith('|')) {
      columns = 0;
      continue;
    }
    const row = cells(line);
    if (!columns) columns = row.length;
    else if (!row.every((cell) => /^:?-+:?$/.test(cell))) {
      rows += 1;
      if (row.length !== columns) problems.push(`${file}:${index + 1}: ${columns} sütun yerine ${row.length} hücre var`);
      const empty = row.findIndex((cell) => cell === '' || cell === '-' || cell === '?');
      if (empty >= 0) problems.push(`${file}:${index + 1}: ${empty + 1}. hücre boş (${row[0]})`);
    }
  }
}

// Karne her bileşeni sayar: yeni eklenen bileşen karnesiz kalmaz.
const card = readdirSync(folder).includes('bilesen-karnesi.md') ? readFileSync(`${folder}bilesen-karnesi.md`, 'utf8') : undefined;
if (card) for (const { name } of components) if (!new RegExp(`^\\| (?:\\*\\*|\\[)?${name}\\b`, 'm').test(card)) problems.push(`bilesen-karnesi.md: ${name} satırı yok`);

// Matristeki biçim sütunu ile prop tipi aynı şeyi söyler.
const api = readApi();
const shapes = (JSON.parse(readFileSync(`${root}docs/bilesen-matrisi.json`, 'utf8')) as { components: { name: string; shapes?: string[] }[] }).components;
for (const { name, shapes: listed = [] } of shapes) {
  const part = api[name]?.parts.find((entry) => entry.name === name) ?? api[name]?.parts[0];
  if (!part) continue;
  const values = (part.props.find((prop) => prop.name === 'shape')?.values ?? []).map((value) => value.replaceAll("'", ''));
  const [has, says] = [values.includes('pill'), listed.includes('pill')];
  if (has !== says) problems.push(`docs/bilesen-matrisi.json: ${name} ${has ? '`shape="pill"` kabul ediyor, matriste yazmıyor' : 'için `pill` yazılmış, bileşen kabul etmiyor'}`);
}

for (const problem of problems) console.error(`✗ ${problem}`);
if (problems.length) process.exitCode = 1;
else console.log(`✓ ${rows} tablo satırında boş hücre yok, ${shapes.filter((component) => component.shapes?.includes('pill')).length} bileşenin hap biçimi matrisle aynı`);
