import { readdirSync, statSync } from 'node:fs';
import { sizeOf } from '/home/user/tofygo-design-system/apps/kitap/src/markdown.ts';
const root = '/home/user/tofygo-design-system/kitap/.gitbook/assets/';
for (const id of ['ekranlar-karsilama--default', 'ekranlar-soru--default', 'ekranlar-pasaport--default', 'ekranlar-cevap--not-yet', 'ekranlar-cevap--default', 'ekranlar-ogretmen-paneli--default', 'flash-card--default', 'journey-map--default', 'word-card--default', 'stamp--default', 'game-card--default', 'answer-option--default', 'feedback-bar--default'])
  for (const file of readdirSync(root + 'kapak').filter((name) => name.startsWith(id))) console.log(file, sizeOf(root + 'kapak/' + file).join('x'), statSync(root + 'kapak/' + file).size);
let sum = 0; for (const e of readdirSync(root, { recursive: true, withFileTypes: true })) if (e.name.endsWith('.webp')) sum += statSync(`${e.parentPath}/${e.name}`).size; console.log('toplam', (sum / 1e6).toFixed(3));
