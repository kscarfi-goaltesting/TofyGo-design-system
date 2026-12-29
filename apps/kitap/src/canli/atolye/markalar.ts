// Öbür markanın butonu: kendi token'ları yalnızca `[data-marka]` kutusunun içinde geçer, sayfanın geri kalanı değişmez.
import { readFileSync } from 'node:fs';
import postcss from 'postcss';
import { outputOf } from '../../../../../packages/brand/build/write.ts';
import { prune } from '../../token.ts';
import { small } from '../paket.ts';

/** Kökteki değerler kutuya, moda göre değişenler kutunun içindeki kapsama yazılır. */
export function scoped(css: string, id: string): string {
  const sheet = postcss.parse(css);
  const box = `[data-marka='${id}']`;
  sheet.walkRules((rule) => {
    rule.selectors = rule.selectors.map((selector) => (selector.includes(':root') ? selector.replace(':root', box) : `${box} ${selector}`));
  });
  return sheet.toString();
}

/** `readers`: kartın kullandığı stil. Font dosyaları stilin yanına kopyalanır; yazı gerekince iner. */
export async function brandStyle(id: string, readers: string): Promise<{ css: string; fonts: { name: string; from: string }[] }> {
  const folder = `${outputOf(id, 'art')}/assets/font/`;
  const faces = readFileSync(`${folder}fonts.css`, 'utf8').replaceAll('url("./', 'url("');
  const tokens = readFileSync(`${outputOf(id, 'tokens')}/tokens.css`, 'utf8');
  return {
    css: (await small(faces)) + scoped(prune(tokens, readers), id),
    fonts: [...faces.matchAll(/url\("([^"]+)"\)/g)].map(([, name]) => ({ name: name!, from: folder + name })),
  };
}
