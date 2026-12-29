// Ana sayfadaki "Kendiniz deneyin" listesi kart olur. Listenin kendisi `kitap/README.md` içindedir: betik yoksa altı bağlantı durur.
import { icon, marginOf } from '../../markdown.ts';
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
    // Parçanın sözü parçayla birlikte açılır: inmeyen parçaya “basın” denmez. Dar kartta virgüle kadar olan yarısı okunur.
    return say ? [`<li class="alet"><h3><a href="${href}" data-disari>${name}${icon('arrow-right')}</a></h3><p>Storybook’ta deneyin.</p><p hidden>${say.replace(/, .*(?=\.$)/, '<span>$&</span>')}</p><div class="alet__sahne yalniz-js" data-alet="${tool}"></div></li>`] : [];
  });
  return html.replace(list, () => `<ul class="tezgah" data-stil="${sheet}">${cards.join('')}</ul><script type="module" src="${script}"></script>`);
}

/** Metin kartında konuşan karakter büyüktür ve ayağı kartın kenarına basar, balonu üstündedir. Küçük çiftin resmi yalnız GitBook'ta durur. */
export const tallText = (html: string, up: string) =>
  html.replace(/(<a class="kart"[^>]* href="[^"]*metin\/">)<span class="kart__resim">.*?<\/span>/s, `$1<span class="kart__soz"${marginOf('tofy/speak.svg')} aria-hidden="true"><span lang="en">Ready for Istanbul?</span><img src="${up}gorsel/tofy/speak.svg" alt="" width="512" height="512" loading="lazy" decoding="async"></span>`);
