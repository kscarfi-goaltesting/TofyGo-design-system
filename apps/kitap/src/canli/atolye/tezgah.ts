// Ana sayfadaki "Kendiniz deneyin" listesi kart olur. Listenin kendisi `kitap/README.md` içindedir: betik yoksa altı bağlantı durur.
import { icon } from '../../markdown.ts';
import type { BrandFacts } from './veri.ts';

/** `[Ses](…temel-ses--belge)\` ve altındaki söz. */
const item = /^<a href="([^"]*storybook\/\?path=\/docs\/temel-([\w-]+)--belge)"[^>]*>(.*?)<\/a><br>\s*(.*)$/s;

/** Markanın vermediği şeyin kartı çıkmaz: sesi yoksa Ses kartı, tek markası varsa sıradaki markaya geçen söz. */
function sentence(tool: string, text: string, { sounds, brands }: BrandFacts): string | undefined {
  if (tool === 'ses' && !sounds) return undefined;
  return tool === 'markalar' && brands.length === 1 ? `${brands[0]!.name} butonu böyle görünür.` : text;
}

/** `sheet`: kartlar ekrana yaklaşınca inen stil. `script`: onu bekleyen küçük betik. */
export function bench(html: string, facts: BrandFacts, { sheet, script }: { sheet: string; script: string }): string {
  const [list] = /<ul>(?:(?!<\/ul>).)*temel-[\w-]+--belge.*?<\/ul>/s.exec(html) ?? [];
  if (!list) throw new Error('kitap/README.md: "Kendiniz deneyin" listesi bulunamadı');
  const cards = [...list.matchAll(/<li>(.*?)<\/li>/gs)].flatMap(([, line]) => {
    const [, href, tool, name, text] = item.exec(line!.trim()) ?? [];
    if (!tool) throw new Error(`kitap/README.md: araç satırı okunamadı: ${line}`);
    const say = sentence(tool, text!, facts);
    return say ? [`<li class="alet"><h3><a href="${href}" data-disari>${name}${icon('arrow-right')}</a></h3><p>${say}</p><div class="alet__sahne yalniz-js" data-alet="${tool}"></div></li>`] : [];
  });
  return html.replace(list, () => `<ul class="tezgah" data-stil="${sheet}">${cards.join('')}</ul><script type="module" src="${script}"></script>`);
}

/** Metin kartı geniş ekranda uzundur: yan yana duran küçük çiftin yerini üst üste duran büyük çift alır. */
export const tallText = (html: string, up: string) =>
  html.replace(/(<a class="kart"[^>]* href="[^"]*metin\/">)/, `$1<span class="kart__soz" aria-hidden="true"><span lang="en">Ready for Istanbul?</span><img src="${up}gorsel/tofy/speak.svg" alt="" width="512" height="512" loading="lazy" decoding="async"></span>`);
