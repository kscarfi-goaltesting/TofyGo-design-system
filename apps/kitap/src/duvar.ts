// Bileşenler sayfasının önizleme duvarı: bölüm bölüm her bileşenin tanınan kesiti ve adı. GitBook'ta yerinde bölümlerin kartları durur.
import { components, type Component } from '../../../scripts/lib/components.ts';
import { signOf } from './isaret.ts';
import { cropOf } from './kesimler.ts';
import { slugFor } from './kitap.ts';
import { icon, stamp } from './markdown.ts';
import { groupPath, groups } from './sayfalar.ts';

export const wallPage = 'bilesenler/README.md';

/** Kitlenin adresteki adı: `?kitle=cocuk`. */
const audienceKeys = { child: 'cocuk', adult: 'yetiskin' } as const;
const audienceOf = ({ audience }: Component) => audience.map((kind) => audienceKeys[kind]).join(' ');
const choices = [{ key: '', name: 'Hepsi' }, { key: 'cocuk', name: 'Çocuk' }, { key: 'yetiskin', name: 'Yetişkin' }];

/** Görselin içinden kesim. İki temanın görseli de yazılır, görünmeyen inmez. Kesimi olmayanın yerinde bölümünün damgası durur. */
export function cutOut(up: string, component: Component): string {
  const { icon: sign, tone } = groups.find(({ name }) => name === component.group)!;
  const crop = cropOf(component);
  if (!crop) return `<span class="kesim kesim--damga">${stamp(signOf(sign), tone)}</span>`;
  const { picture: path, box: [width, height], scale, x, y, ground } = crop;
  const image = (ending: string, theme: string) => `<img class="${theme}" src="${up}gorsel/${path}${ending}.png" alt="" width="${width}" height="${height}" loading="lazy" decoding="async">`;
  return `<span class="kesim"${ground ? ` data-ton="${ground}"` : ''} style="--en:${scale.toFixed(3)};--x:${x.toFixed(3)};--y:${y.toFixed(3)}">${image('', 'acik')}${image('-koyu', 'koyu')}</span>`;
}

/** Betikten önce adresteki seçimi yerine koyar: süzülen duvar önce bütün hâliyle görünüp zıplamaz. Aranan söz arama listesini bekler. */
const early = `<script>(q=>{const d=document.documentElement.dataset;d.kitle=q.get('kitle')||'';d.gorunum=q.get('gorunum')||'';if(q.get('ara'))d.bekliyor=''})(new URLSearchParams(location.search))</script>`;

function wall(up: string, table: string): string {
  const parts = groups.map(({ name, tone, icon: sign }) => {
    const members = components.filter(({ group }) => group === name);
    const cards = members.map((component) => `<li data-id="${component.id}" data-kitle="${audienceOf(component)}"><a class="oge" href="${up}bilesenler/${component.id}/">${cutOut(up, component)}<strong>${component.name.replace(/(?<=[a-z])(?=[A-Z])/g, '<wbr>')}</strong></a></li>`);
    return `<section class="duvar__grup"><h2><a href="${up}${slugFor(groupPath(name))}">${stamp(signOf(sign), tone)}<span>${name} <span class="duvar__sayi">${members.length}</span></span>${icon('chevron-right')}</a></h2><ul class="duvar__izgara">${cards.join('')}</ul></section>`;
  });
  const audience = choices.map(({ key, name }) => `<button type="button" data-kitle-sec="${key}" aria-pressed="${key === ''}">${name} <span class="duvar__sayi">${components.filter((component) => audienceOf(component).includes(key)).length}</span></button>`);
  return `${early}<div class="duvar"><div class="duvar__ust yalniz-js"><div class="duvar__ara">${icon('search')}<input type="search" aria-label="Bileşen ara" placeholder="Bileşen ara" autocomplete="off" spellcheck="false" enterkeyhint="search"></div><div class="duvar__kitle" role="group" aria-label="Kimin ekranında">${audience.join('')}</div><button type="button" class="dugme duvar__liste" aria-pressed="false">${icon('list')}<span>Liste</span></button></div><p class="duvar__soz" role="status"></p><div class="duvar__gruplar">${parts.join('')}</div>${table}</div>`;
}

/** Bölüm sayfasının kartı da duvardaki kesimi taşır: kapalı duran parça (Dialog, Sheet) açık hâliyle görünür. */
export const withCuts = (html: string, up: string): string =>
  html.replace(/(<a class="kart"[^>]* href="[^"]*bilesenler\/([\w-]+)\/">)<span class="kart__resim">.*?<\/span>/gs, (all, open: string, id: string) => {
    const component = components.find((one) => one.id === id);
    return component ? open + cutOut(up, component) : all;
  });

/** Kartların yerine duvar girer. Alttaki tablo “Liste” görünümüdür: satırları aynı süzgeci izler. */
export function withWall(html: string, up: string): string {
  const [before, rest] = html.split(/<ul class="kartlar">.*?<\/ul>/s);
  if (!rest) throw new Error(`${wallPage}: duvarın gireceği kart tablosu yok`);
  const table = rest.replace(/<tr>(?=\s*<th scope="row"><a href="[^"]*?([\w-]+)\/")/g, (_, id: string) => `<tr data-id="${id}" data-kitle="${audienceOf(components.find((component) => component.id === id)!)}">`);
  return before + wall(up, table);
}
