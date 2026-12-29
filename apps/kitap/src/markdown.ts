// GitBook Markdown'ını HTML'e çevirir: bloklar, kart tablosu, görseller, kod.
import { existsSync, readFileSync } from 'node:fs';
import manifest from '@ds/motion/manifest.json' with { type: 'json' };
import MarkdownIt from 'markdown-it';
import { createCssVariablesTheme, createHighlighter } from 'shiki';
import { root } from '../../../scripts/lib/components.ts';
import { fold } from '../../../scripts/lib/fold.ts';
import { pngBox } from './png8.ts';
import { address, type Tone } from './sayfalar.ts';
import { isLit } from './sema.ts';

export interface Page {
  /** `kitap/` altındaki yol: `bilesenler/button.md` */
  path: string;
  /** Sitedeki yol: `bilesenler/button/`, kökte boş. */
  slug: string;
  /** Menüdeki adı. */
  title: string;
  group: string;
  parent: string | undefined;
  description: string;
  /** GitBook'taki ikon. */
  icon: string;
  /** Sayfanın kendi ikonu: başında ve kartında damga biçiminde, aramada küçük durur. */
  sign: string;
  tone: Tone;
  generated: boolean;
  /** Listesi süzülen sayfada alanın içindeki örnek. */
  filter: string | undefined;
  keywords: string[];
  /** Ön bilgisiz gövde. */
  source: string;
}
export interface Heading {
  id: string;
  text: string;
  /** Bölümden önce gelen adımın numarası. */
  step?: number;
}
export interface Rendered {
  /** Bölüm bölüm: ilk parça başlıktan öncesidir. */
  html: string;
  headings: Heading[];
  /** Açılıp kapanan sorular. İçindekilerde durmaz, aramada bulunur. */
  questions: Heading[];
}

const assets = `${root}kitap/.gitbook/assets/`;
const attribute = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const plain = (html: string) => html.replace(/<[^>]+>/g, '').replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');

// ─── Bloklar ───────────────────────────────────────────────────────

export interface Block {
  tag: string;
  attributes: Record<string, string>;
  children: Node[];
}
export type Node = string | Block;
/** Kapanışı olmayan tek blok. */
const single = new Set(['embed']);

/** `{% ad %}` bloklarını ağaca çevirir. Açılıp kapanmayan blok hatadır. */
export function parse(source: string, path: string): Node[] {
  const top: Block = { tag: 'sayfa', attributes: {}, children: [] };
  const open = [top];
  let text: string[] = [];
  let fence = '';
  const flush = () => {
    if (text.some((line) => line.trim())) open.at(-1)!.children.push(text.join('\n'));
    text = [];
  };
  for (const [index, line] of source.split('\n').entries()) {
    const mark = /^\s*(```+|~~~+)/.exec(line)?.[1];
    if (mark && (!fence || mark.startsWith(fence))) fence = fence ? '' : mark;
    const found = fence || mark ? null : /^\s*\{%\s*(\/?[\w-]+)\s*(.*?)\s*%\}\s*$/.exec(line);
    if (!found) {
      if (!fence && !mark && line.includes('{%')) throw new Error(`${path}:${index + 1}: blok kendi satırında durmalı: ${line.trim()}`);
      text.push(line);
      continue;
    }
    flush();
    const tag = found[1]!;
    if (tag.startsWith('end')) {
      const last = open.pop()!;
      if (tag !== `end${last.tag}`) throw new Error(`${path}:${index + 1}: "${last.tag}" açık, "${tag}" kapatmaya çalışıyor`);
      continue;
    }
    const block: Block = { tag, attributes: Object.fromEntries([...found[2]!.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, name, value]) => [name!, value!])), children: [] };
    open.at(-1)!.children.push(block);
    if (!single.has(tag)) open.push(block);
  }
  flush();
  if (open.length > 1) throw new Error(`${path}: "${open.at(-1)!.tag}" bloğu kapanmadı`);
  if (fence) throw new Error(`${path}: kod kutusu kapanmadı`);
  return top.children;
}

// ─── İkon ve damga ─────────────────────────────────────────────────

const iconCache = new Map<string, string>();
export function icon(name: string): string {
  let svg = iconCache.get(name);
  if (!svg) {
    svg = readFileSync(`${root}packages/icons/generated/svg/${name}.svg`, 'utf8').trim().replace(/<style>.*?<\/style>/s, '').replace(' xmlns="http://www.w3.org/2000/svg"', '').replace('<svg', '<svg class="ikon" aria-hidden="true"');
    iconCache.set(name, svg);
  }
  return svg;
}
/** İkon, damga biçiminde. Ton verilirse bulunduğu yüzeyin değil o tonun rengindedir ve koyu temada da açık kalır: menüde ve kartta bölümleri ayıran odur. */
export const stamp = (name: string, tone?: Tone) => `<span class="damga"${tone ? ` data-ton="${tone}"${tone === 'brand' ? '' : ' data-theme="light"'}` : ''} aria-hidden="true">${icon(name)}</span>`;

// ─── Görseller ─────────────────────────────────────────────────────

/** PNG ve SVG'nin doğal boyu: yer baştan ayrılır, sayfa zıplamaz. */
export function sizeOf(file: string): [number, number] {
  const data = readFileSync(file);
  if (file.endsWith('.svg')) {
    const box = /viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"/.exec(data.toString('utf8'));
    if (!box) throw new Error(`${file}: viewBox yok`);
    return [Math.round(Number(box[1])), Math.round(Number(box[2]))];
  }
  return pngBox(data);
}
export interface Context {
  page: Page;
  up: string;
  pages: Map<string, Page>;
}
/** Kitaptaki yolu `kitap/` altındaki yola çevirir. */
export const resolve = (from: string, to: string) => decodeURIComponent(new URL(to, `file:///${from}`).pathname.slice(1));
const assetOf = ({ page }: Context, source: string) => resolve(page.path, source).replace(/^\.gitbook\/assets\//, '');
/** Çalışırken henüz çekilmemiş görseller. Yayın derlemesinde boş kalmak zorundadır: eksik görsel derlemeyi durdurur. */
export const missingPictures = { allowed: false, paths: new Set<string>() };
const boxOf = (path: string): [number, number] => {
  const lost = missingPictures.allowed && !existsSync(assets + path);
  if (lost) missingPictures.paths.add(path);
  return lost ? [640, 360] : sizeOf(assets + path);
};
const image = (up: string, path: string, alt: string, extra = '') => {
  const [width, height] = boxOf(path);
  return `<img src="${up}gorsel/${path}" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async"${extra}>`;
};
/** Koyu hâli varsa ikisi de yazılır; görünmeyen inmez. */
export function pair(up: string, path: string, alt: string, dark = path.replace(/\.png$/, '-koyu.png')): string {
  return path.endsWith('.png') && existsSync(assets + dark) ? image(up, path, alt, ' class="acik"') + image(up, dark, alt, ' class="koyu"') : image(up, path, alt);
}
let drawn = 0;
export const restart = () => {
  drawn = 0;
};
/** Çizimin sınıf ve kare adları sayfadaki öteki çizimlerle karışmasın diye numaralanır. */
function scoped(svg: string, number: number): string {
  const style = /<style>(.*?)<\/style>/s.exec(svg)?.[1];
  if (!style) return svg;
  const frames = [...style.matchAll(/@keyframes (\w+)/g)].map(([, name]) => name!);
  const next = style
    .replace(/@media \(prefers-reduced-motion:reduce\)\{[^{}]*\{[^{}]*\}\}/, '')
    .replace(/\.([a-z]\d?)(?=[\s,{])/g, `.c${number}$1`)
    .replace(new RegExp(`(@keyframes |animation:|,)(${frames.join('|')})(?=[\\s{])`, 'g'), `$1c${number}$2`);
  return svg.replace(style, next).replace(/ class="([a-z]\d?(?: [a-z]\d?)*)"/g, (_, names: string) => ` class="${names.split(' ').map((name) => `c${number}${name}`).join(' ')}"`);
}
const inline = (file: string, name: string) => {
  drawn++;
  return scoped(readFileSync(assets + file, 'utf8').trim().replace(/<title>.*?<\/title>/s, '').replace(' role="img"', ` class="sema__${name}" aria-hidden="true"`).replace(' xmlns="http://www.w3.org/2000/svg"', '').replace(/(id="|url\(#|href="#)([\w-]+)/g, `$1k${drawn}-$2`), drawn);
};
/** Kartta şema kıpırdamaz, son karesinde durur: dokuz kart birden oynamaz. */
const still = (file: string) => inline(file, 'kart').replace(/animation:[^;}]+;?/g, '').replace(/@keyframes \w+\{(?:[^{}]*\{[^{}]*\})*\}/g, '');
/** Şema sayfanın içine çizilir: temayla değişir, telefonda dar hâli görünür. */
function drawing(path: string, alt: string): string {
  const wide = inline(path, 'genis');
  const moves = wide.includes('animation:');
  return `<div class="sema"${moves ? ' data-oynat' : ''}><div class="sema__cizim" role="img" aria-label="${alt}">${wide}${inline(path.replace('.svg', '-dar.svg'), 'dar')}</div>${moves ? `<button type="button" class="dugme dugme--sessiz yalniz-js" data-yeniden>${icon('retry')} Yeniden oynat</button>` : ''}</div>`;
}
const isDrawing = (path: string) => path.startsWith('sema/') && !path.startsWith('sema/kapak/');

/** Karakterin karesindeki saydam pay, o hareketin kendi kaydından. */
export const marginOf = (path: string): string => {
  const { top = 0, bottom = 0, start = 0 } = manifest.motions.find(({ name }) => path === `tofy/${name}.svg`)?.trim ?? {};
  return ` style="--_pay-ust: ${top}; --_pay-alt: ${bottom}; --_pay-bas: ${start}"`;
};

function figure(html: string, context: Context): string {
  const source = /<img src="([^"]+)" alt="([^"]*)"/.exec(html);
  if (!source) throw new Error(`${context.page.path}: figure içinde görsel yok`);
  const [, src, alt] = source as unknown as [string, string, string];
  const path = assetOf(context, src);
  const dark = /<source srcset="([^"]+)"/.exec(html)?.[1];
  const caption = /<figcaption>(?:<p>)?(.*?)(?:<\/p>)?<\/figcaption>/s.exec(html)?.[1];
  const kind = isDrawing(path) ? 'sema' : path.startsWith('tofy/') ? 'tofy' : path.startsWith('cizim/') ? 'cizim' : 'ekran';
  return `<figure class="gorsel" data-tur="${kind}"${kind === 'tofy' ? marginOf(path) : ''}>${isDrawing(path) ? drawing(path, alt) : pair(context.up, path, alt, dark && assetOf(context, dark))}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
}

// ─── Kartlar ───────────────────────────────────────────────────────

/** Bileşen kapağında parçanın çevresindeki pay. Site payı keser, parçalar kendi oranlarıyla yan yana dizilir. */
const edge = 24;
function piece(up: string, path: string): string {
  const [width, height] = boxOf(path);
  const inner = width - 2 * edge;
  return `<span style="--oran:${(inner / (height - 2 * edge)).toFixed(3)};--pay:${((100 * edge) / inner).toFixed(2)}%">${pair(up, path, '')}</span>`;
}
const lit = (tone: Tone) => (isLit(tone) ? ' data-lit' : '');
function cards(html: string, context: Context): string {
  const rows = [...html.matchAll(/<tr><td>(.*?)<\/td><td>(.*?)<\/td><td><a href="([^"]+)">.*?<\/a><\/td><td>((?:<a href="[^"]+">.*?<\/a>)*)<\/td><\/tr>/gs)];
  if (rows.length === 0) throw new Error(`${context.page.path}: kart tablosu okunamadı`);
  const items = rows.map(([, title, text, target, covers]) => {
    const page = pageAt(context, target!);
    // GitBook ilk dosyayı kapak yapar; site birden çok dosyayı yan yana dizer.
    const paths = [...covers!.matchAll(/<a href="([^"]+)"/g)].map(([, file]) => assetOf(context, file!));
    const path = paths[0] ?? '';
    const kind = !path ? 'yazi' : path.startsWith('sema/kapak/') ? 'yuzey' : 'resim';
    const picture = kind === 'yuzey' ? stamp(page.sign, page.tone) : kind === 'resim' ? `<span class="kart__resim">${path.startsWith('sema/') ? still(path.replace('.svg', '-dar.svg')) : paths.length > 1 ? paths.map((file) => piece(context.up, file)).join('') : pair(context.up, path, '')}</span>` : '';
    // Kendi zemini renkli olan kart: iç sayfada damgalı, ilk sayfada görüntülü olan. Ötekiler sayfanın temasındadır.
    const colored = kind === 'yuzey' || (kind === 'resim' && context.page.slug === '');
    return `<li><a class="kart" data-tur="${kind}" data-ton="${page.tone}"${colored ? lit(page.tone) : ''} href="${context.up}${page.slug || './'}">${picture}<span class="kart__yazi"><strong>${title!.replace(/<\/?strong>/g, '')}</strong><span>${text}</span></span></a></li>`;
  });
  return `<ul class="kartlar">${items.join('')}</ul>`;
}

// ─── Markdown ──────────────────────────────────────────────────────

const highlighter = await createHighlighter({ themes: [createCssVariablesTheme({ name: 'tofygo', variablePrefix: '--kod-' })], langs: ['tsx', 'css', 'bash', 'json', 'html', 'js', 'yaml'] });
/** Renk adı yerine kısa sınıf: aynı kod üçte bir daha az yer tutar. */
const shades: Record<string, string> = { 'token-keyword': 'a', 'token-string': 'y', 'token-string-expression': 'y', 'token-comment': 'n', 'token-function': 'f', 'token-constant': 's', 'token-parameter': 'p', 'token-punctuation': 'i', 'token-link': 'y' };
const highlight = (code: string, lang: string) =>
  highlighter
    .codeToHtml(code, { lang: lang || 'text', theme: 'tofygo' })
    .replace(/^<pre[^>]*><code>|<\/code><\/pre>$/g, '')
    .replace(/<span style="color:var\(--kod-([\w-]+)\)">(.*?)<\/span>/g, (_, name: string, text: string) => (shades[name] ? `<span class="k-${shades[name]}">${text}</span>` : text))
    // Satırın girintisi yanında durur: sığmayan satır onun altından sürer. Derin girinti dar ekranda yeri tüketmez.
    .replace(/<span class="line">(.*?)<\/span>(\n|$)/g, (_, line: string, end: string) => {
      const indent = Math.min(textOf(line).search(/\S|$/), 10);
      return `<span class="satir"${indent ? ` style="--g:${indent}"` : ''}>${line}${end}</span>`;
    });

export { fold };
/** `Yazı ve düzen` → `yazi-ve-duzen` */
export const slugOf = (text: string) => fold(text).replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function pageAt(context: Context, href: string): Page {
  const path = resolve(context.page.path, href.split('#')[0]!);
  const page = context.pages.get(path);
  if (!page) throw new Error(`${context.page.path}: "${href}" diye bir sayfa yok`);
  return page;
}
function hrefOf(context: Context, href: string): { href: string; outside: boolean } {
  if (href.startsWith(address)) return { href: context.up + href.slice(address.length), outside: true };
  if (/^[a-z]+:/.test(href)) return { href, outside: true };
  if (href.startsWith('#')) return { href, outside: false };
  const [, hash] = href.split('#');
  return { href: `${context.up}${pageAt(context, href).slug || './'}${hash ? `#${hash}` : ''}`, outside: false };
}

export function render(page: Page, pages: Map<string, Page>, up: string): Rendered {
  restart();
  const context: Context = { page, pages, up };
  const headings: Heading[] = [];
  const questions: Heading[] = [];
  const used = new Map<string, number>();
  let below = '';
  const md = new MarkdownIt({ html: true, linkify: false });
  const idFor = (text: string) => {
    const base = slugOf(text) || 'bolum';
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    return count ? `${base}-${count + 1}` : base;
  };
  md.renderer.rules.heading_open = (tokens, index) => {
    const token = tokens[index]!;
    const text = (tokens[index + 1]!.children ?? []).filter(({ type }) => type === 'text' || type === 'code_inline').map(({ content }) => content).join('');
    const id = idFor(text);
    below = token.tag === 'h3' ? text : '';
    if (token.tag === 'h2') headings.push({ id, text });
    // Bölümden önce gelen adım başlığı sayfa başlığının hemen altındadır: düzeyi h2, görünüşü h3. “Bu sayfada” listesine numarasıyla girer.
    if (token.tag === 'h3' && headings.every(({ step }) => step)) {
      headings.push({ id, text, step: headings.length + 1 });
      token.tag = tokens[index + 2]!.tag = 'h2';
      token.meta = tokens[index + 2]!.meta = { adim: true };
      return `<h2 class="adim" id="${id}"><span>`;
    }
    // Adım başlığı numarasıyla yan yanadır: içindeki kod ayrı sütuna düşmesin diye metni tek parçadır.
    return token.tag === 'h3' ? `<h3 id="${id}"><span>` : `<${token.tag} id="${id}">`;
  };
  md.renderer.rules.heading_close = (tokens, index) => {
    const { tag, meta } = tokens[index]!;
    if (tag === 'h3' || meta) return `</span></${tag}>\n`;
    if (tag !== 'h2') return `</${tag}>\n`;
    const { id, text } = headings.at(-1)!;
    return `<a class="capa" href="#${id}" aria-label="${attribute(text)} bölümüne bağlantı">#</a></${tag}>\n`;
  };
  md.renderer.rules.link_open = (tokens, index, options, _env, self) => {
    const token = tokens[index]!;
    const { href, outside } = hrefOf(context, String(token.attrGet('href')));
    token.attrSet('href', href);
    if (outside) token.attrSet('data-disari', '');
    return self.renderToken(tokens, index, options);
  };
  // Uzun bileşen adı dar ekranda büyük harfinden bölünür: "KeyboardAwareForm" iki kelimedir.
  const words = md.renderer.rules.text!;
  md.renderer.rules.text = (tokens, index, options, env, self) => {
    const text = words(tokens, index, options, env, self);
    return tokens[index - 1]?.type === 'link_open' ? text.replace(/(?<=[a-z])(?=[A-Z])/g, '<wbr>') : text;
  };
  md.renderer.rules.code_inline = (tokens, index) => {
    const { content } = tokens[index]!;
    // Renk değeri yanında kendi kutusuyla durur. Değer token listesinden gelir.
    const chip = /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(content) ? `<i class="renk" style="--renk:${content}"></i>` : '';
    return `<code>${chip}${md.utils.escapeHtml(content)}</code>`;
  };
  md.renderer.rules.fence = (tokens, index) => codeBox(tokens[index]!.content.trimEnd(), tokens[index]!.info.trim());
  const tables = new Map<string, number>();
  md.renderer.rules.table_open = () => {
    const name = `${headings.at(-1)?.text ?? page.title} tablosu`;
    const count = (tables.get(name) ?? 0) + 1;
    tables.set(name, count);
    return `<div class="tablo" tabindex="0" role="region" aria-label="${attribute(name)}${count > 1 ? ` ${count}` : ''}"><table>`;
  };
  md.renderer.rules.table_close = () => '</table></div>\n';
  const text = (source: string) => labelled(md.render(source))
    .replace(/<details>(\s*<summary>([\s\S]*?)<\/summary>)/g, (_, head: string, words: string) => {
      const question = { id: idFor(plain(words)), text: plain(words) };
      questions.push(question);
      return `<details id="${question.id}">${head}`;
    })
    .replace(/<table data-view="cards">[\s\S]*?<\/table>/g, (html) => cards(html, context))
    .replace(/<figure>[\s\S]*?<\/figure>/g, (html) => figure(html, context))
    .replace(/(?:<p>)?((?:\s*<img src="[^"]+" alt="[^"]*" data-size="line">)+)(?:\s*<\/p>)?/g, (_, images: string) => `<ul class="galeri">${[...images.matchAll(/<img src="([^"]+)" alt="([^"]*)"/g)].map(([, src, alt]) => `<li data-lit>${image(up, assetOf(context, src!), alt!)}</li>`).join('')}</ul>`);

  const inner = (children: Node[]) => children.map(node).join('');
  const node = (item: Node): string => {
    if (typeof item === 'string') return text(item);
    const { tag, attributes, children } = item;
    switch (tag) {
      case 'hint': {
        const kind = attributes.style ?? 'info';
        return `<aside class="not" data-tur="${kind}"${kind === 'success' || kind === 'warning' ? ' data-lit' : ''}>${icon({ info: 'info', success: 'check-circle', warning: 'lightbulb', danger: 'close-circle' }[kind] ?? 'info')}<div>${inner(children)}</div></aside>`;
      }
      case 'columns': {
        const parts = children.filter((child): child is Block => typeof child !== 'string');
        const isRule = parts.length === 2 && /\*\*Doğru\.\*\*/.test(raw(parts[0]!)) && /\*\*Yanlış\.\*\*/.test(raw(parts[1]!));
        const sides = isRule ? parts.map((part, index) => ruleSide(part, index === 0)).join('') : '';
        // Farkı geniş kapta görünen kural alt alta durur; dar ekranda çizimi kendi içinde kayar.
        const isWide = Number(/ width="(\d+)"/.exec(sides)?.[1]) > 500;
        return isRule ? `<div class="cift"${isWide ? ' data-genis' : ''}>${isWide ? sides.replace(/<div class="cift__sahne"/g, '<div class="cift__sahne" tabindex="0" role="group" aria-label="Çizim, yana kayar"') : sides}</div>` : `<div class="sutunlar" data-sayi="${parts.length}">${parts.map((part) => `<div>${inner(part.children)}</div>`).join('')}</div>`;
      }
      case 'stepper':
        return `<ol class="adimlar">${children.filter((child): child is Block => typeof child !== 'string').map((step) => `<li>${inner(step.children)}</li>`).join('')}</ol>`;
      case 'tabs':
        return tabs(children.filter((child): child is Block => typeof child !== 'string'));
      case 'code':
        return raw(item).replace(/^\s*```(\w*)\n([\s\S]*?)\n```\s*$/, (_, lang: string, code: string) => codeBox(code, lang, attributes.title));
      case 'content-ref': {
        const target = pageAt(context, attributes.url!);
        return `<a class="git" data-ton="${target.tone}"${lit(target.tone)} href="${up}${target.slug || './'}"><span><strong>${target.title}</strong><span>${target.description}</span></span>${icon('arrow-right')}</a>`;
      }
      case 'embed':
        return live(attributes.url!, '');
      default:
        throw new Error(`${page.path}: "${tag}" bloğu tanınmıyor`);
    }
  };
  /** Doğru ve yanlış: aynı kart, farklı kenar. Renk tek başına anlatmaz; ikon ve kelime de vardır. */
  const ruleSide = (part: Block, good: boolean) => {
    const pictures = part.children.filter((child): child is string => typeof child === 'string');
    const hint = part.children.find((child): child is Block => typeof child !== 'string')!;
    const words = raw(hint).replace(/\*\*(Doğru|Yanlış)\.\*\*/, '').trim();
    return `<div class="cift__yan" data-yan="${good ? 'yap' : 'yapma'}">${pictures.map((picture) => `<div class="cift__sahne">${text(picture)}</div>`).join('')}<div class="cift__soz"><p class="cift__ad">${icon(good ? 'check-circle' : 'close-circle')} ${good ? 'Doğru' : 'Yanlış'}</p>${text(words)}</div></div>`;
  };
  let groups = 0;
  const tabs = (parts: Block[]) => {
    const id = `sekme-${++groups}`;
    const names = parts.map((part) => part.attributes.title!);
    const isPlatform = names.every((name) => name.startsWith('React'));
    const isLive = parts.every(({ children }) => children.length === 1 && typeof children[0] !== 'string' && children[0]!.tag === 'embed');
    const panels = parts.map((part, index) => {
      const body = isLive ? live((part.children[0] as Block).attributes.url!, names[index]!) : inner(part.children);
      return `<div class="sekme__sayfa" id="${id}-${index}" data-ad="${slugOf(names[index]!)}"${parts.length > 1 ? ` role="tabpanel" aria-labelledby="${id}-${index}-ad"` : ''}><p class="sekme__baslik">${names[index]}</p>${body}</div>`;
    });
    const list = parts.length > 1 ? `<div class="sekme__liste yalniz-js" role="tablist" aria-label="${isPlatform ? 'Platform' : 'Seçenekler'}">${names.map((name, index) => `<button type="button" role="tab" id="${id}-${index}-ad" aria-controls="${id}-${index}" aria-selected="${index === 0}"${index ? ' tabindex="-1"' : ''} data-ad="${slugOf(name)}">${name}</button>`).join('')}</div>` : '';
    return `<div class="sekme"${isPlatform && parts.length > 1 ? ' data-platform' : ''}${isLive ? ' data-canli' : ''}>${list}${panels.join('')}</div>`;
  };
  /** Canlı örnek: önce görseli durur, istenince çerçevesi yüklenir. */
  const live = (url: string, platform: string) => {
    const { href } = hrefOf(context, url);
    const { searchParams } = new URL(url);
    const story = searchParams.get('id')!;
    const native = url.includes('/native/');
    // Telefon için çizilen ekran geniş sayfada da telefon genişliğindedir: kullanılmayacağı bir boyda gösterilmez.
    const phone = native || searchParams.get('device') === 'phone';
    // Telefon kapağıyla aynı olan kapak saklanmaz, onun yerine telefon kapağı durur.
    const shot = (ending: string) => pair(up, `kapak/${story}${existsSync(`${assets}kapak/${story}${ending}.png`) ? ending : '-dar'}.png`, '');
    // Çerçeve içindekinin adını taşır: ana sayfadaki soru ekranı “Soru”dur, sitenin adı değil. Kendi sayfasında birkaç hâli olan ekranı üstündeki alt başlık ayırır.
    const [owner] = story.split('--') as [string];
    const shows = pages.get(owner.startsWith('ekranlar-') ? `${owner.replace('-', '/')}.md` : `bilesenler/${owner}.md`) ?? page;
    const name = [shows.title, shows === page ? below : '', platform].filter(Boolean).join(', ');
    const picture = native ? shot('-native') : phone ? shot('-dar') : `<span class="genis">${shot('')}</span><span class="dar">${shot('-dar')}</span>`;
    return `<div class="canli" data-adres="${href.replaceAll('&', '&amp;')}" data-ad="${attribute(name)}"${phone ? ' data-telefon' : ''}><a class="canli__kapak" href="${href.replaceAll('&', '&amp;')}"><span class="canli__resim">${picture}</span><span class="canli__ac">${icon('play')} Canlı aç</span></a></div>`;
  };

  // Süzülen sayfada her satırın kimliği adıdır: arama doğrudan o satıra götürür.
  const drawn = parse(page.source, page.path).map(node).join('');
  const html = page.filter ? drawn.replace(/<tr>(?=\s*<th scope="row"><code>([\w.-]+)<\/code>)/g, '<tr id="$1">') : drawn;
  // Her h2 kendi bölümünü açar.
  const [before, ...rest] = html.split(/(?=<h2 id=)/);
  return { html: before + (page.filter ? filterBox(page.filter) : '') + rest.map((part) => `<section class="bolum">${part}</section>`).join(''), headings, questions };
}

/** Listenin süzgeci. Betik yoksa görünmez, liste açılır bölümleriyle durur. */
const filterBox = (example: string) => `<div class="suzgec yalniz-js"><label for="suzgec">Listede süzün</label><input type="search" id="suzgec" placeholder="${attribute(example)}" aria-describedby="suzgec-soz" autocomplete="off" spellcheck="false"><p id="suzgec-soz" role="status"></p></div>`;

/** Bloğun içindeki düz yazı. */
const raw = (block: Block): string => block.children.map((child) => (typeof child === 'string' ? child : raw(child))).join('\n');

/** Dar ekranda satır karta döner; her hücre sütununun adını taşır. */
const labelled = (html: string) =>
  html.replace(/<table>([\s\S]*?)<\/table>/g, (_, body: string) => {
    const heads = [...body.matchAll(/<th>(.*?)<\/th>/g)].map(([, text]) => plain(text!));
    return `<table data-sutun="${heads.length}"${heads[1] === 'Tip' ? ' data-tur="prop"' : ''}>${body
      .replace(/<th>/g, '<th scope="col">')
      .replace(/<tr>([\s\S]*?)<\/tr>/g, (row: string, cells: string) => {
        if (!cells.includes('<td>')) return row;
        let column = -1;
        return `<tr>${cells.replace(/<td>([\s\S]*?)<\/td>/g, (_, text: string) => (++column === 0 ? `<th scope="row">${text}</th>` : `<td data-ad="${attribute(heads[column] ?? '')}"${text ? '' : ' class="bos"'}>${text}</td>`))}</tr>`;
      })}</table>`;
  });

const langs: Record<string, string> = { tsx: 'TSX', css: 'CSS', bash: 'Terminal', html: 'HTML', js: 'JavaScript', json: 'JSON', yaml: 'YAML', text: 'Metin' };
function codeBox(code: string, lang: string, title?: string): string {
  return `<figure class="kod" data-theme="dark"><figcaption><span>${title ?? langs[lang] ?? lang}</span><button type="button" class="dugme dugme--sessiz yalniz-js" data-kopyala>${icon('copy')}<span>Kopyala</span></button></figcaption><pre><code>${highlight(code, lang)}</code></pre></figure>`;
}
export const textOf = plain;
