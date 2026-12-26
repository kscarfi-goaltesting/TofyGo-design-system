import { readFileSync } from 'node:fs';
import { readFont } from '/home/user/tofygo-design-system/packages/brand/build/sfnt.ts';
const groups: Record<string,string> = { narrow: 'ijlı.,!’\'', slim: 'frtIİ1', wide: 'mwMW', digit: '023456789', small: 'abcdeghknopqsuvxyzçğöşü', capital: 'ABCDEFGHJKLNOPQRSTUVXYZÇĞÖŞÜ' };
for (const file of process.argv.slice(2)) {
  const font = readFont(new Uint8Array(readFileSync(file)));
  const max = (letters: string) => { let best = 0; let who = ''; for (const l of letters) { const a = font.advance(l.codePointAt(0)!) ?? 0; if (a > best) { best = a; who = l; } } return [best, who] as const; };
  const small = max(groups.small!)[0];
  console.log(file.split('/').pop(), Object.entries(groups).map(([name, letters]) => { const [a, who] = max(letters); return `${name} ${a.toFixed(3)} (${who}, ×${(a / small).toFixed(3)})`; }).join('  '), 'b', font.advance(98)?.toFixed(3));
}
