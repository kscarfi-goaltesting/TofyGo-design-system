import { pages } from '/home/user/tofygo-design-system/scripts/kitap.ts';
const book = await pages();
const text = book.get('bilesenler/button.md')!;
console.log([...text.matchAll(/var\(--(\w+)-motion-[\w-]+/g)].map(([m]) => m), text.split('## Hareket').length, text.split('## Hareket')[1]!.slice(0, 900));
