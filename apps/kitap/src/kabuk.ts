// Sayfanın kabuğu: baş, menü, kapak, içindekiler, önceki ve sonraki.
import { emblemShape } from '@ds/brand';
import { atelierPath, doors, twinOf } from './canli/es.ts';
import { baseMarkup, segmentMarkup } from './amblem.ts';
import { chapterSign, poseOf } from './isaret.ts';
import { icon, stamp, type Heading, type Page } from './markdown.ts';
import type { Tone } from './sayfalar.ts';

export interface Shell {
  page: Page;
  up: string;
  body: string;
  headings: Heading[];
  pages: Page[];
  previous: Page | undefined;
  next: Page | undefined;
  /** Derlenen dosyaların adları. */
  css: string;
  js: string;
}
const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
/** Bu yüzeylerin üstünde metin açık renktir; sarının üstünde her temada koyudur. */
const themeOf = (tone: Tone) => (tone === 'brand' || tone === 'finale' ? ' data-theme="dark"' : tone === 'accent' ? ' data-theme="light"' : '');
const link = (up: string, page: Page) => `${up}${page.slug || './'}`;
/** İlk çizimden önce koşar: tema ve platform seçimi yanıp sönmeden yerindedir. */
const early = `(d=>{d.classList.add('js');try{d.dataset.theme=localStorage.tofygoTema||'auto';d.dataset.platform=localStorage.tofygoPlatform||'react'}catch{}})(document.documentElement)`;
/** Yumuşak geçişin izni stil dosyasını beklemez: yavaş ağda tarayıcı sayfayı izni görmeden açıyor, geçişi bırakıp konsola hata yazıyordu. */
const passage = '@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}';

/** Mor kapakta logo tek renk beyazdır: "Go"nun lilası orada okunmaz. */
const logo = (up: string, mono: boolean) => mono ? `<img src="${up}varlik/logo-beyaz.svg" alt="TofyGo" width="98" height="32">` : `<img class="acik" src="${up}varlik/logo.svg" alt="TofyGo" width="139" height="32"><img class="koyu" src="${up}varlik/logo-koyu.svg" alt="TofyGo" width="139" height="32">`;

function head({ page, up, css, js }: Shell, title: string): string {
  const font = (name: string) => `<link rel="preload" href="${up}varlik/${name}.woff2" as="font" type="font/woff2" crossorigin>`;
  return `<meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title}</title><meta name="description" content="${escape(page.description)}"><meta name="color-scheme" content="light dark"><script>${early}</script><style>${passage}</style>${['Baloo2-Bold', 'AtkinsonNext-Regular'].map(font).join('')}<link rel="stylesheet" href="${up}varlik/${css}"><script type="module" src="${up}varlik/${js}" data-kok="${up}"></script><link rel="icon" href="${up}varlik/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${up}varlik/apple-touch-icon.png">${page.path === '404.md' ? '' : `<link rel="alternate" type="text/markdown" href="${up}${page.path}">`}<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"selector_matches":"[data-disari],[href$='.md']"}}]},"eagerness":"moderate"}]}</script>`;
}

const header = ({ page, pages, up }: Shell, onSurface: string) => `<a class="atla" href="#icerik">İçeriğe geç</a><header class="ust"${onSurface}><button type="button" class="dugme dugme--ikon ust__menu" popovertarget="menu" aria-label="Menü">${icon('menu')}</button><a class="ust__logo" href="${up || './'}">${logo(up, onSurface !== '')}<span class="ust__ad">Design System</span></a>${doors(up + atelierPath(page, pages))}<button type="button" class="ust__ara yalniz-js" data-ara aria-haspopup="dialog" aria-label="Kitapta ara">${icon('search')}<span>Kitapta ara</span><kbd aria-hidden="true">/</kbd></button><button type="button" class="dugme dugme--ikon yalniz-js" data-tema aria-label="Tema: cihazla aynı">${icon('sun')}${icon('moon')}${icon('contrast')}</button></header>`;

/** Menüde yalnızca bulunulan bölüm açılır: her sayfa hafif kalır. Ötekiler kapağına götürür. Storybook bağlantısı bulunulan sayfanın oradaki eşini açar. */
function menu({ page, pages, up }: Shell): string {
  const item = (entry: Page) => `<a href="${link(up, entry)}"${entry === page ? ' aria-current="page"' : ''}>${entry.title}</a>`;
  const chapters = [...new Set(pages.map(({ group }) => group))].filter(Boolean).map((group) => {
    const inside = pages.filter((entry) => entry.group === group);
    const [first] = inside as [Page, ...Page[]];
    // Kapağı olmayan bölümün (“Birlikte çalışmak”) ilk sayfası da listede kendi adıyla durur.
    const rest = first.title === group ? inside.slice(1) : inside;
    const open = group === page.group;
    const top = rest.filter(({ parent }) => !parent);
    const list = top.map((entry) => {
      const children = rest.filter(({ parent }) => parent === entry.path);
      const active = entry === page || children.includes(page);
      return `<li>${item(entry)}${active && children.length ? `<ul>${children.map((child) => `<li>${item(child)}</li>`).join('')}</ul>` : ''}</li>`;
    });
    return `<li data-ton="${first.tone}"${open ? ' data-acik' : ''}><a class="menu__bolum" href="${link(up, first)}"${first === page && first.title === group ? ' aria-current="page"' : ''}>${stamp(chapterSign(group, first.sign), first.tone)}${group}</a>${open && list.length ? `<ul>${list.join('')}</ul>` : ''}</li>`;
  });
  return `<nav class="menu" id="menu" popover aria-label="Kitap"><div class="menu__ust">${doors(up + atelierPath(page, pages))}<strong>Kitap</strong><button type="button" class="dugme dugme--ikon" popovertarget="menu" popovertargetaction="hide" aria-label="Menüyü kapat">${icon('close')}</button></div><ul class="menu__liste">${chapters.join('')}</ul><p class="menu__alt"><a href="${up}${twinOf(page) ?? 'storybook/'}" data-disari>${twinOf(page) ? 'Bu sayfa Storybook’ta' : 'Storybook'}</a><a href="${up}native/" data-disari>React Native önizlemesi</a></p></nav>`;
}

const contents = (headings: Heading[]) =>
  headings.length < 2
    ? ''
    : `<nav class="icindekiler" id="icindekiler" popover aria-labelledby="icindekiler-ad"><p class="icindekiler__ad" id="icindekiler-ad">Bu sayfada</p><ol>${headings.map(({ id, text, step }) => `<li><a href="#${id}">${step ? `${step}. ` : ''}${escape(text)}</a></li>`).join('')}</ol></nav><button type="button" class="dugme icindekiler__ac" popovertarget="icindekiler">${icon('list')} Bu sayfada</button>`;

/** Bileşen sayfasının künyesi: ilk tablodan okunur, kapağa çıkar. Grubu üstündeki yol söyler. İki platformda da olanı sekmeler gösterir, dar kapakta yer tutmaz. */
function facts(body: string): [string, string] {
  const table = /^\s*<div class="tablo"[^>]*><table[^>]*><thead>\s*<tr>(.*?)<\/tr>\s*<\/thead>\s*<tbody>\s*<tr>(.*?)<\/tr>\s*<\/tbody>\s*<\/table><\/div>/s.exec(body);
  if (!table || !table[1]!.includes('Platform')) return ['', body];
  const names = [...table[1]!.matchAll(/<th[^>]*>(.*?)<\/th>/g)].map(([, text]) => text);
  const values = [...table[2]!.matchAll(/<t[hd][^>]*>(.*?)<\/t[hd]>/g)].map(([, text]) => text);
  const items = names.flatMap((name, index) => (name === 'Grup' ? [] : [`<div${values[index] === 'React ve React Native' ? ' data-iki' : ''}><dt>${name}</dt><dd>${values[index]}</dd></div>`]));
  return [`<dl class="kunye">${items.join('')}</dl>`, body.slice(table[0].length)];
}

/** Storybook'taki eşine götüren ilk satır kapağa çıkar: bağlantı her sayfada aynı yerdedir. */
function twin(body: string): [string, string] {
  const first = /^\s*<p>(.*?)<\/p>/s.exec(body);
  return first?.[1]!.includes('storybook/?path=/docs/') ? [`<p class="yuz__es">${first[1]}</p>`, body.slice(first[0].length)] : ['', body];
}

const footer = ({ up, pages }: Shell) => {
  const chapters = pages.filter((entry, index) => entry.group && pages.findIndex(({ group }) => group === entry.group) === index);
  return `<footer class="alt" data-theme="dark"><div class="alt__ic"><div class="alt__soz"><img src="${up}varlik/logo-koyu.svg" alt="TofyGo" width="139" height="32" loading="lazy"><p>Çocuk bir izi takip eder. Bu kitap o izi herkes için aynı tutar.</p></div><ul>${chapters.map((entry) => `<li><a href="${link(up, entry)}">${entry.group}</a></li>`).join('')}<li><a href="${up}storybook/" data-disari>Storybook</a></li><li><a href="${up}llms.txt" data-disari>llms.txt</a></li></ul></div></footer>`;
};

/** Kapağın dev patisi: dört parmak sırayla basar. Her parmak bir beceridir. */
function steps(): string {
  const marks = ['reading', 'listening', 'speaking', 'writing'].map((name, index) => {
    const { cx, cy } = emblemShape.segments[index]!;
    return `<g class="iz__parmak">${segmentMarkup(index)}${icon(name).replace('<svg class="ikon"', `<svg x="${cx - 20}" y="${cy - 20}" width="40" height="40"`)}</g>`;
  });
  return `<svg class="iz" viewBox="${emblemShape.viewBox}" aria-hidden="true"><g class="iz__taban">${baseMarkup()}</g>${marks.join('')}</svg>`;
}

export function shell(options: Shell): string {
  const { page, up, body, headings, previous, next } = options;
  const landing = page.slug === '' && page.path === 'README.md';
  const title = landing ? 'TofyGo Design System' : `${page.title} | TofyGo Design System`;
  const start = `<!doctype html><html lang="tr" data-theme="auto" data-audience="child"${landing ? ' data-kapak' : ''}><head>${head(options, title)}</head><body>`;
  const last = `<dialog class="ara" aria-label="Kitapta ara"><form method="dialog" class="ara__ust"><button class="dugme dugme--ikon" aria-label="Aramayı kapat">${icon('close')}</button>${icon('search')}<input type="search" role="combobox" aria-haspopup="grid" aria-expanded="false" aria-controls="ara-sonuc" aria-autocomplete="list" aria-label="Kitapta ara" placeholder="Bileşen, renk, ikon, kural…" autocomplete="off" spellcheck="false" enterkeyhint="go" autofocus></form><p class="ara__soz" role="status"></p><div class="ara__sonuc" id="ara-sonuc" role="grid" aria-label="Sonuçlar"></div><p class="gizli" role="status" data-soz></p></dialog><p class="gizli" role="status" data-soz></p></body></html>\n`;
  if (landing) {
    // Kapağın cümlesi README'nin ilk paragrafıdır.
    const [, lead, rest] = /^\s*<p>(.*?)<\/p>([\s\S]*)$/.exec(body)!;
    return `${start}${menu(options)}<main id="icerik"><div class="sahne" data-ton="brand">${header(options, ' data-theme="dark"')}<div class="kapak" data-theme="dark"><div class="kapak__ic"><h1><span>TofyGo</span> <span>Design</span> <span>System</span></h1><div class="kapak__soz"><p>${lead}</p><p class="kapak__is"><a class="dugme dugme--ana" href="${up}baslangic/">Başlayın ${icon('arrow-right')}</a><a class="dugme" href="${up}bilesenler/">Bileşenlere bakın</a></p></div></div><div class="kapak__sahne">${steps()}<img class="kapak__character" src="${up}gorsel/tofy/hello.svg" alt="Tofy gülümseyerek el sallıyor." width="512" height="512" data-canli-resim="${up}varlik/hello.svg" fetchpriority="high"></div></div></div><div class="govde govde--genis">${rest}</div></main>${footer(options)}${last}`;
  }
  const [card, plain] = facts(body);
  const [there, rest] = card ? [card, plain] : twin(plain);
  const parent = options.pages.find(({ path }) => path === page.parent);
  const chapter = options.pages.find(({ group }) => group === page.group && group !== '');
  const trail = [chapter, parent].filter((entry): entry is Page => entry !== undefined && entry !== page);
  const step = (entry: Page | undefined, label: string, side: string) => (entry ? `<a class="sira__yon" data-yon="${side}" data-ton="${entry.tone}" href="${link(up, entry)}"><span>${label}</span><strong>${entry.title}</strong></a>` : '');
  const pose = poseOf(page.path);
  // Künyesi olan sayfa bileşen sayfasıdır: kapağı kısadır, ne zaman kullanıldığı ve örneği ilk ekrana sığar.
  return `${start}${header(options, '')}<div class="duzen">${menu(options)}<main id="icerik"><div class="yuz" data-ton="${page.tone}"${card ? ' data-kisa' : ''}${pose ? ' data-tofy' : ''}${page.path === '404.md' ? ' data-kayip' : ''}>${pose ? `<span class="yuz__tofy"><img src="${up}gorsel/tofy/poz/${pose}.svg" alt="">${pose === 'sign' ? icon(page.sign) : ''}</span>` : stamp(page.sign)}<div class="yuz__ic"${themeOf(page.tone)}>${trail.length ? `<nav class="yol" aria-label="Yol"><ol>${trail.map((entry) => `<li><a href="${link(up, entry)}">${entry === chapter ? entry.group : entry.title}</a></li>`).join('')}</ol></nav>` : ''}<h1${page.title.length > 14 ? ' data-uzun' : ''}>${page.title.replace(/(?<=[a-z])(?=[A-Z])/g, '<wbr>')}</h1><p class="yuz__soz">${escape(page.description)}</p>${there}</div></div><div class="ic"><article class="govde"${card ? ' data-bilesen' : ''}>${rest}${page.path === '404.md' ? '' : `<p class="kaynak yalniz-ekran"><a href="${up}${page.path}" data-disari>Bu sayfanın Markdown hâli</a></p>`}<nav class="sira" aria-label="Önceki ve sonraki">${step(previous, 'Önceki', 'geri')}${step(next, 'Sonraki', 'ileri')}</nav></article>${contents(headings)}</div></main></div>${footer(options)}${last}`;
}

/** 404: Tofy yolu gösterir. Adres nerede olursa olsun bağlantılar kökten yazılır. */
export const missing = (): Page => ({ path: '404.md', slug: '404', title: 'Bu iz burada bitiyor', group: '', parent: undefined, description: 'Aradığınız sayfa taşınmış ya da hiç olmamış olabilir.', icon: 'route', sign: 'my-journey', tone: 'calm', generated: true, filter: undefined, keywords: [], source: '' });
