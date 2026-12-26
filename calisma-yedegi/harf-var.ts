import { readFileSync } from 'node:fs';
import { readFont } from '/home/user/tofygo-design-system/packages/brand/build/sfnt.ts';
const letters = 'İıŞşĞğÇçÖöÜüâîûéñß“”’…–×ąćęłńśźżčěřšůžőűățșāēīūģķļņ';
for (const file of process.argv.slice(2)) {
  const font = readFont(readFileSync(file));
  console.log(file.split('/').slice(-2).join('/'), font.codepoints.size, 'harf; eksik:', [...letters].filter((l) => !font.codepoints.has(l.codePointAt(0)!)).join('') || 'yok');
}
