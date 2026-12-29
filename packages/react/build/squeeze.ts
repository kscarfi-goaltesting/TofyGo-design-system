// Stil dosyasını anlamını değiştirmeden sıkışır hâle getirir. Üç adım da sonucu kendisi denetler; tek kural oynarsa derleme durur.
//   node build/squeeze.ts --ara 120   özelliklerin sırasını 120 saniye arar, daha iyisini bulursa `property-order.json` dosyasına yazar

import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { constants, gzipSync } from 'node:zlib';

const orderFile = new URL('./property-order.json', import.meta.url);

/** Satır yönüne bağlı olmayan kenar ve boyların kısa adı. Yazı hep yatay aktığı için ikisi aynı yeri gösterir. */
const shortNames: readonly (readonly [RegExp, string])[] = [
  [/^((?:min-|max-)?)inline-size$/, '$1width'],
  [/^((?:min-|max-)?)block-size$/, '$1height'],
  [/^inset-block-start$/, 'top'],
  [/^inset-block-end$/, 'bottom'],
  [/^((?:scroll-)?(?:margin|padding))-block-start$/, '$1-top'],
  [/^((?:scroll-)?(?:margin|padding))-block-end$/, '$1-bottom'],
  [/^border-block-start((?:-(?:color|width|style))?)$/, 'border-top$1'],
  [/^border-block-end((?:-(?:color|width|style))?)$/, 'border-bottom$1'],
];
const shortName = (property: string) => shortNames.reduce((name, [from, to]) => name.replace(from, to), property);

/** `{ … }` içindeki bildirimler. Parantezin ve tırnağın içindeki noktalı virgül ayırmaz. */
function declarations(body: string): string[] {
  const found: string[] = [];
  let depth = 0;
  let quote = '';
  let start = 0;
  for (let at = 0; at <= body.length; at++) {
    const letter = body[at];
    if (quote) {
      if (letter === quote) quote = '';
    } else if (letter === '"' || letter === "'") quote = letter;
    else if (letter === '(') depth++;
    else if (letter === ')') depth--;
    else if ((letter === ';' && depth === 0) || letter === undefined) {
      if (at > start) found.push(body.slice(start, at));
      start = at + 1;
    }
  }
  return found;
}
/** Dosyanın yerel değişkenleri tek özellik sayılır: kendi aralarındaki sıra hiç değişmez. */
const own = '--';
const propertyOf = (declaration: string) => (declaration.startsWith(own) ? own : declaration.slice(0, declaration.indexOf(':')));

/** Birbirinin üstüne yazabilen özellikler aynı kümededir: `inset` ile `top`, `font` ile `line-height`. */
function family(property: string): string | null {
  if (/^(?:top|bottom|left|right|inset.*)$/.test(property)) return 'inset';
  if (/^border-.*radius$/.test(property)) return 'radius';
  if (/^(?:row-|column-)?gap$/.test(property)) return 'gap';
  if (/^(?:font.*|line-height)$/.test(property)) return 'font';
  return /^(?:margin|padding|border|flex|grid)(?=-|$)/.exec(property)?.[0] ?? null;
}
/** Sırası değişirse sonuç değişebilir mi? Kuşkuda "evet" der. */
function clash(a: string, b: string): boolean {
  const [one, other] = [a.replace(/^-webkit-/, ''), b.replace(/^-webkit-/, '')];
  if (one === other || one.startsWith(`${other}-`) || other.startsWith(`${one}-`)) return true;
  const [first, second] = [/^(place|align|justify)-(.+)$/.exec(one), /^(place|align|justify)-(.+)$/.exec(other)];
  if (first && second) return first[2] === second[2] && (first[1] === 'place' || second[1] === 'place');
  return family(one) !== null && family(one) === family(other);
}

interface Block {
  before: string;
  items: string[];
  names: string[];
  /** Her bildirimden önce gelmesi gerekenler. */
  after: number[][];
}
/** En içteki bloklar. `@font-face` ve tek bildirimli bloklar olduğu gibi kalır. */
function blocksOf(css: string): { blocks: Block[]; rest: string } {
  const blocks: Block[] = [];
  let last = 0;
  for (const match of css.matchAll(/\{([^{}]*)\}/g)) {
    const items = declarations(match[1]!);
    const names = items.map(propertyOf);
    if (new Set(names).size < 2 || names.includes('src')) continue;
    blocks.push({ before: css.slice(last, match.index + 1), items, names, after: names.map((name, at) => names.slice(0, at).flatMap((earlier, index) => (clash(name, earlier) ? [index] : []))) });
    last = match.index + match[0].length - 1;
  }
  return { blocks, rest: css.slice(last) };
}

/** Bildirimler listedeki sıraya dizilir, üst üste yazabilenler yazıldığı sırada kalır. */
function sorted({ items, names, after }: Block, rank: ReadonlyMap<string, number>): string {
  const left = items.map((_, index) => index).sort((a, b) => (rank.get(names[a]!) ?? rank.size) - (rank.get(names[b]!) ?? rank.size) || a - b);
  const placed = new Set<number>();
  while (left.length > 0) {
    const next = left.findIndex((index) => after[index]!.every((earlier) => placed.has(earlier)));
    placed.add(left.splice(next, 1)[0]!);
  }
  return [...placed].map((index) => items[index]).join(';');
}

const rankOf = (order: readonly string[]) => new Map(order.map((name, index) => [name, index]));
const readOrder = () => JSON.parse(readFileSync(orderFile, 'utf8')) as string[];

/** Uzun kenar adları kısalır. */
function shortSides(css: string): string {
  assert.ok(!css.includes('writing-mode'), 'Yazı yönü değişen kural var: kenarların kısa adı aynı yeri göstermez.');
  return css.replace(/\{([^{}]*)\}/g, (_, body: string) => `{${declarations(body).map((item) => `${shortName(item.slice(0, item.indexOf(':')))}${item.slice(item.indexOf(':'))}`).join(';')}}`);
}

/** Hareket kareleri dosyanın sonunda yan yana durur. Adları tektir, yerleri sonucu değiştirmez. */
function framesLast(css: string): string {
  const frames = [...css.matchAll(/@keyframes ([\w-]+)\{(?:[^{}]*\{[^{}]*\})*\}/g)];
  assert.equal(new Set(frames.map(([, name]) => name)).size, frames.length, 'Aynı adı taşıyan iki hareket var: hangisinin geçtiği yerinden belli olur.');
  return css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, '') + frames.map(([text]) => text).join('');
}

/** Aynı kurallar, aynı sonuç: benzer satırlar benzer sırada durduğu için dosya daha iyi sıkışır. */
export function squeeze(css: string): string {
  const ready = framesLast(shortSides(css));
  const { blocks, rest } = blocksOf(ready);
  const rank = rankOf(readOrder());
  const result = blocks.map((block) => block.before + sorted(block, rank)).join('') + rest;
  const after = blocksOf(result);
  assert.equal(after.blocks.length, blocks.length);
  for (const [index, { before, items, names }] of blocks.entries()) {
    const now = after.blocks[index]!;
    assert.equal(now.before, before);
    assert.deepEqual([...now.items].sort(), [...items].sort());
    const pairs = (list: readonly string[], of: readonly string[]) => of.flatMap((name, at) => of.slice(0, at).flatMap((earlier, place) => (clash(name, earlier) ? [`${list[place]}<${list[at]}`] : []))).sort();
    assert.deepEqual(pairs(now.items, now.names), pairs(items, names), `Üst üste yazan bildirimlerin sırası değişti: ${before.slice(-60)}`);
  }
  assert.equal(after.rest, rest);
  return result;
}

/** Sırayı arar: bir özelliği ya da bir parçayı başka yere taşır, dosya küçülürse kalır. */
function search(css: string, seconds: number): void {
  const { blocks, rest } = blocksOf(framesLast(shortSides(css)));
  const size = (texts: readonly string[]) => gzipSync(blocks.map((block, index) => block.before + texts[index]).join('') + rest, { level: 9, memLevel: constants.Z_MAX_MEMLEVEL }).length;
  const used = new Map<string, number[]>();
  for (const [index, { names }] of blocks.entries()) for (const name of new Set(names)) used.set(name, [...(used.get(name) ?? []), index]);
  let order = [...readOrder().filter((name) => used.has(name)), ...[...used.keys()].filter((name) => !readOrder().includes(name)).sort()];
  let texts = blocks.map((block) => sorted(block, rankOf(order)));
  let best = size(texts);
  console.log(`Başlangıç ${best} bayt, ${order.length} özellik, ${blocks.length} blok`);
  for (const end = Date.now() + seconds * 1000; Date.now() < end; ) {
    const next = [...order];
    const from = Math.floor(Math.random() * next.length);
    const moved = next.splice(from, Math.random() < 0.7 ? 1 : 2 + Math.floor(Math.random() * 7));
    next.splice(Math.floor(Math.random() * (next.length + 1)), 0, ...moved);
    const rank = rankOf(next);
    const changed = [...texts];
    for (const index of new Set(moved.flatMap((name) => used.get(name)!))) changed[index] = sorted(blocks[index]!, rank);
    const now = size(changed);
    if (now > best) continue;
    [best, order, texts] = [now, next, changed];
  }
  writeFileSync(orderFile, `${JSON.stringify(order, null, 2)}\n`);
  console.log(`Son ${best} bayt`);
}

// `css.ts` bu dosyayı da çağırır. Burada beklenirse ikisi birbirini bekler, komut hiçbir şey yapmadan biter.
if (import.meta.main && process.argv[2] === '--ara') void import('./css.ts').then(async ({ minified }) => search(await minified(), Number(process.argv[3] ?? 60)));
