// Bir bileşenin Figma'daki belge sayfası ve Dev Mode notları. Metin derlenmiş Storybook sayfasından, örnekler sahneden gelir.
//   node scripts/figma/belge.ts --storybook <klasör> Button Text … [--eski]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import type { Capture } from '../../apps/docs/figma/tip.ts';
import type { Combo } from '../../apps/docs/figma/spec.ts';
import { serve } from '../lib/serve.ts';
import { convert, keyOf, type Derived, type Node } from './agac.ts';
import { readPage, type Block, type PageText, type Rich, type SectionText } from './belge-oku.ts';
import { box, cover, drawText, hashOf, nothing, paper, round, text, tokenValues, v, width, wordsOf } from './belge-sablon.ts';
import { bookIdOf, idOf, idsOf, knownIn, state, usedIn } from './durum.ts';
import { capture, openStage } from './sahne.ts';
import { digest, outDir, root, writePayload } from './yuk.ts';

/** Sayfada çizilen örnek: gerçek bileşenlerden kurulu ağaç. */
function sample(tree: Node, pad: string): Node {
  return box('ornek', 'V', { fill: 'surface/canvas', rad: round('radius.inner'), pad, cross: 'CENTER', clip: 1 }, [{ ...tree, n: 'ornek-cizim', sh: 'FIXED', sv: 'HUG', sample: 1 }]);
}
/**
 * Parça numaraları çizimin dışında durur, ince çizgi parçanın kenarına iner. Kenar, başka parçayı en az kesen ve en yakın olandır.
 */
function numbers(tree: Node, parts: Capture['parts']): Node {
  const [size, room, thin] = [tokenValues.get('space.md')!, tokenValues.get('space.xs')!, 2];
  const [, , wide, high] = tree.b;
  const known = (parts ?? []).flatMap((at, i) => (at ? [{ i, at }] : []));
  const inside = (a: number[], b: number[]) => a[0]! >= b[0]! - 1 && a[1]! >= b[1]! - 1 && a[0]! + a[2]! <= b[0]! + b[2]! + 1 && a[1]! + a[3]! <= b[1]! + b[3]! + 1;
  const sides = (['left', 'right', 'top', 'bottom'] as const).map((side) => ({ side, flat: side === 'left' || side === 'right', before: side === 'left' || side === 'top' }));
  const placed = known.map(({ i, at }) => {
    const middle = [at[0] + at[2] / 2, at[1] + at[3] / 2] as const;
    const best = sides.map((side) => {
      const along = side.flat ? 0 : 1;
      const cross = 1 - along;
      const end = side.before ? at[along]! : at[along]! + at[along + 2]!;
      const away = side.before ? end : (side.flat ? wide : high) - end;
      const hits = known.filter((other) => other.i !== i && !inside(at, other.at) && !inside(other.at, at) && other.at[cross]! < middle[cross]! && other.at[cross]! + other.at[cross + 2]! > middle[cross]! && (side.before ? other.at[along]! < end : other.at[along]! + other.at[along + 2]! > end)).length;
      return { ...side, along, cross, end, cost: hits * 10_000 + away + (side.flat ? 0 : 40) };
    }).sort((a, b) => a.cost - b.cost)[0]!;
    return { i, at, ...best, line: middle[best.cross]!, spot: middle[best.cross]! };
  });
  // Aynı kenardaki numaralar üst üste binmez: sıraları korunur, araları açılır.
  for (const { side } of sides) {
    const row = placed.filter((part) => part.side === side).sort((a, b) => a.spot - b.spot || a.i - b.i);
    for (let turn = 0; turn < 20; turn++) for (const [k, part] of row.entries()) {
      const next = row[k + 1];
      const push = next ? size + 4 - (next.spot - part.spot) : 0;
      if (next && push > 0) { part.spot -= push / 2; next.spot += push / 2; }
    }
  }
  const bar = (part: (typeof placed)[number], from: number, to: number, at: number): Node => {
    const [low, length] = [Math.min(from, to), Math.max(Math.abs(to - from), thin)];
    return { t: 'R', n: 'çizgi', b: part.along === 0 ? [low, at - thin / 2, length, thin] : [at - thin / 2, low, thin, length], abs: ['MIN', 'MIN'], fill: 'fill/primary/default' };
  };
  const across = (part: (typeof placed)[number], from: number, to: number, at: number) => bar({ ...part, along: 1 - part.along }, from, to, at);
  const lines = placed.flatMap((part): Node[] => {
    const edge = part.before ? -room : (part.flat ? wide : high) + room;
    const [start, span] = [part.at[part.cross]!, part.at[part.cross + 2]!];
    // Numara parçanın hizasındaysa çizgi düzdür, değilse numaranın önünde bir kez kırılır.
    const line = part.spot > start + 2 && part.spot < start + span - 2 ? part.spot : part.line;
    const bend = edge + (part.before ? 1 : -1) * 2;
    return [across(part, start, start + span, part.end), bar(part, edge, part.end, line), ...(Math.abs(line - part.spot) > size / 2 - 4 ? [across(part, line, part.spot, bend)] : [])];
  });
  const badges = placed.map((part): Node => {
    const out = part.before ? -room - size : (part.flat ? wide : high) + room;
    const at = part.along === 0 ? [out, part.spot - size / 2] : [part.spot - size / 2, out];
    return { t: 'F', n: 'numara', b: [at[0]!, at[1]!, size, size], lay: 'H', main: 'CENTER', cross: 'CENTER', abs: ['MIN', 'MIN'], sh: 'FIXED', sv: 'FIXED', w: v('space.md'), h: v('space.md'), fill: 'fill/primary/default', rad: round('radius.full'), k: [{ t: 'T', n: 'sayi', b: [at[0]! + size / 2 - 4, at[1]! + size / 2 - 12, 8, 24], text: String(part.i + 1), style: 'label', fill: 'text/on-primary', sh: 'HUG', sv: 'HUG' }] };
  });
  return { ...tree, k: [...(tree.k ?? []), ...lines, ...badges] };
}


function draw(block: Block, doc: Doc): Node {
  switch (block.k) {
    case 'rule': {
      const id = doc.rules[doc.nextRule++]!;
      const side = (which: 'do' | 'dont', [word, sentence]: [string, Rich]): Node => {
        const tree = doc.examples.get(`${id}.${which}`);
        const icon: Node = { t: 'I', n: 'isaret', b: [0, 0, 24, 24], of: which === 'do' ? 'check-circle' : 'close-circle', w: v('size.icon.sm'), h: v('size.icon.sm'), fill: which === 'do' ? 'icon/correct' : 'icon/not-yet' };
        return box(which === 'do' ? 'dogru' : 'yanlis', 'V', { gap: v('space.sm'), ...(block.wide ? {} : { wide: width.half }) }, [
          ...(tree ? [sample(tree, block.wide ? 'space.md' : 'space.sm')] : []),
          box('soz', 'V', { gap: v('space.xs') }, [box('kelime', 'H', { gap: v('space.xs'), cross: 'CENTER' }, [icon, text(word, 'body-strong')]), text(sentence, 'body')]),
        ]);
      };
      return box(`kural-${id}`, 'V', { gap: v('space.md') }, [box('cift', block.wide ? 'V' : 'H', { gap: v('space.md') }, [side('do', block.do), side('dont', block.dont)]), text(block.why, 'body', 'text/soft')]);
    }
    default: return drawText(block);
  }
}

interface Doc { name: string; page: PageText; rules: string[]; nextRule: number; examples: Map<string, Node>; parts: Capture['parts']; component: Capture | undefined }
/** Hâl tablosunun sütunu, bileşenin hangi varyantıdır? */
const stateNames: Record<string, Combo> = { Duran: {}, Üzerinde: { state: 'hover' }, Basılı: { state: 'pressed' }, Odaklı: { state: 'focus' }, Kapalı: { disabled: true }, Bekleyen: { loading: true } };
type Table = Extract<Block, { k: 'table' }>;
const bare = (name: string) => name.replaceAll('`', '');
/** Seçenek tablosunun sütunları: hâl adları ya da bir özelliğin değerleri. `varsayılan` bileşenin ilk hâlidir. */
const columnsOf = (block: Block, { component }: Doc): { names: string[]; combos: Combo[]; key?: string } | undefined => {
  const names = block.k === 'table' && block.rows[0]?.length === 1 ? block.rows[0][0]!.split(' · ') : [];
  if (names.length < 2 || !component) return undefined;
  if (names[0] === 'Duran') return { names, combos: names.map((name) => stateNames[name] ?? {}), key: 'state' };
  const { axes = {} } = component.spec;
  const values = names.map(bare);
  const own = values.filter((value) => value !== 'varsayılan');
  const key = Object.keys(axes).find((each) => own.every((value) => axes[each]!.some((x) => x === value)));
  if (key) return { names, key, combos: values.map((value) => (value === 'varsayılan' ? {} : { [key]: value })) };
  return own.every((value) => axes[value]?.includes(true)) ? { names, combos: values.map((value) => (value === 'varsayılan' ? {} : { [value]: true })), ...(own.length === 1 ? { key: own[0]! } : {}) } : undefined;
};
/** Sayfada canlı bileşenlerle duran hâl tablosu. Hücreler kümenin varyantlarıdır; küçük bileşen sütun sütun, büyüğü alt alta dizilir. */
/** Adın altındaki pay. Yukarı taşan parçası olan bileşende (çubuğun arkasından çıkan karakter) ad örtülmez. */
function named(tag: string, name: Node, kids: Node[], { plain }: Capture): Node {
  // Kapalı listenin kaydırılmış satırları binlerce piksel yukarıda okunur, onlar görünmez.
  const over = Math.max(0, ...plain.flatMap((raw) => (raw.kids ?? []).map((kid) => raw.box[1] - kid.box[1])).filter((up) => up < 400));
  const bare = [name, ...kids];
  // Bir boşluk token'ı yetmez: ad ile örnek arasına en büyük boşluk iki kez girer.
  return over <= 16 ? box(tag, 'V', { gap: v('space.xs'), sh: 'HUG' }, bare) : box(tag, 'V', { gap: v('space.2xl'), sh: 'HUG' }, [{ ...box('ad-payi', 'V', { sh: 'HUG' }, [name]), pad: [nothing, nothing, v('space.xl'), nothing] }, ...kids]);
}
const apart = (a: Combo, b: Combo) => Object.keys(b).filter((key) => a[key] !== b[key]).length;
function matrix(block: Table, { names, combos }: { names: string[]; combos: Combo[] }, doc: Doc): { tree: Node; words: string[] } | undefined {
  const { name, component } = doc;
  if (!component) return undefined;
  const { axes = {} } = component.spec;
  // Hâller yalnız başka bir özellikle varsa (basılabilen kart, sıralanan tablo) duran hâl de o özelliğiyle gösterilir.
  const lively = combos.some((column) => column.state === 'hover') ? component.combos.filter((one) => one.state === 'hover').sort((a, b) => apart(a, component.combos[0]!) - apart(b, component.combos[0]!))[0] : undefined;
  const base = { ...(lively ?? component.combos[0]!), ...(component.combos[0]!.state ? { state: component.combos[0]!.state } : {}) };
  const known = new Set(component.combos.map(keyOf));
  // Canlı örneğin kendi yazıları (takvimin günleri) tablonun satırı değildir.
  const rows = block.rows.slice(1).filter((cells) => cells.length === 1 && /^`/.test(cells[0]!)).map(([cell]) => cell!);
  const own = (cell: string): Combo => {
    const value = /^`([^`]+)`/.exec(cell)?.[1] ?? '';
    const key = Object.keys(axes).find((each) => axes[each]!.some((x) => x === value));
    return key ? { [key]: value } : axes[value]?.includes(true) ? { [value]: true } : {};
  };
  // Kodda ayrı görünüşü olmayan hâlde duran hâl gösterilir: kümede öyle bir varyant yoktur. Alanın durum rengi de üstüne gelince değişmez.
  const plainLook = (row: Combo, { state }: Combo) => state !== undefined && state !== 'default' && (!component.spec.states?.includes(state as never) || (state === 'hover' && 'status' in row && row.status !== 'default' && /field|input/.test(component.spec.target ?? '')));
  const cellsOf = (cell: string) => combos.map((asked) => {
    const column = plainLook(own(cell), asked) ? { ...asked, state: 'default' } : asked;
    const combo = { ...base, ...own(cell), ...column };
    // Hâl yalnız başka bir özellikle görünüyorsa (sıralanan tablonun başlığı) ona en yakın varyant gösterilir.
    const want = Object.entries({ ...own(cell), ...column });
    const near = known.has(keyOf(combo)) ? combo : component.combos.filter((one) => want.every(([key, value]) => one[key] === value)).sort((a, b) => apart(a, combo) - apart(b, combo))[0] ?? combo;
    const variant = keyOf(near);
    return known.has(variant) ? [{ t: 'C', n: name, b: [0, 0, 0, 10], of: name, variant, sh: 'FIXED', sv: 'HUG', ...(variant.includes('loading=true') ? {} : slotsOf(doc)) } satisfies Node] : [];
  });
  const list = rows.length ? rows : [''];
  const small = component.plain[0]!.box[2] <= 176;
  const line = { stroke: 'border/divider', sw: [nothing, nothing, v('line-width.divider'), nothing] };
  const label = (column: string): Node => ({ ...text(column, 'label', 'text/soft'), sh: 'HUG' });
  const tree = small
    ? box('haller', 'V', {}, [
        box('satir', 'H', { gap: v('space.md'), pad: ['space.xs', 'space.none'], ...line }, [...(rows.length ? [box('ad', 'V', { wide: 112 }, [])] : []), ...names.map((state) => box('sutun', 'V', { cross: 'CENTER' }, [label(state)]))]),
        ...list.map((cell) => box('satir', 'H', { gap: v('space.md'), cross: 'CENTER', pad: ['space.sm', 'space.none'], ...line }, [...(cell ? [box('ad', 'V', { wide: 112 }, [text(cell, 'helper')])] : []), ...cellsOf(cell).map((kids) => box('ornek-hal', 'V', { cross: 'CENTER' }, kids))])),
      ])
    : box('haller', 'V', { gap: v('space.md') }, list.map((cell, i) => box('satir', 'V', { gap: v('space.sm') }, [
        ...(cell ? [text(cell, 'helper')] : []),
        box(i ? 'ornek-satir' : 'satir', 'H', { gap: v('space.md'), wrap: 1, cgap: v('space.md') }, cellsOf(cell).map((kids, n) => named('hal', label(names[n]!), kids, component))),
      ])));
  // Büyük bileşende sütun adları ilk satırın içindedir: okunuş sırası ad, sonra hâller.
  return { tree, words: small ? [...names, ...rows] : [rows[0] ?? '', ...names, ...rows.slice(1)] };
}
/** Yuvası boş çizilen bileşenin (ActionBar, Card) örneği, belgenin kendi örneğindeki içerikle dolar. */
function slotsOf(doc: Doc): { slots?: Record<string, Node[]> } {
  const find = (node: Node): Record<string, Node[]> | undefined => {
    const own = (node as { of?: string }).of === doc.name ? (node as { slots?: Record<string, Node[]> }).slots : undefined;
    if (own && Object.keys(own).length) return own;
    for (const kid of (node as { k?: Node[] }).k ?? []) {
      const found = find(kid);
      if (found) return found;
    }
    return undefined;
  };
  for (const key of ['anatomi', 'genel']) {
    const tree = doc.examples.get(key);
    const slots = tree && find(tree);
    if (slots) return { slots };
  }
  return {};
}
/** Görünüş özelliklerinin her değeri: bileşenin kendi varyantları, adı ve değeriyle. */
function gallery(doc: Doc, tabled: Set<string>): Node[] {
  const { name, component } = doc;
  if (!component) return [];
  const { axes = {}, states: all = [] } = component.spec;
  // Kendi tablosu olan özellik orada durur.
  const states = tabled.has('state') ? [] : all;
  const base = component.combos[0]!;
  const heights = new Map(component.combos.map((combo, i) => [keyOf(combo), component.heights?.[i]]));
  const lines = [...Object.entries(axes), ...(states.length ? [['state', ['default', ...states]] as const] : [])].filter(([key, values]) => values.length > 1 && key !== 'kap' && !tabled.has(key));
  return lines.flatMap(([key, values]) => {
    const shown = values.map((value) => ({ value, variant: keyOf({ ...base, [key]: value }) })).filter(({ variant }) => heights.has(variant));
    if (shown.length < 2) return [];
    return [box(`ornek-${key}`, 'H', { gap: v('space.md'), wrap: 1, cgap: v('space.md'), fill: 'surface/canvas', rad: round('radius.inner'), pad: 'space.md' }, shown.map(({ value, variant }): Node =>
      named('ornek-deger', { t: 'T', n: 'ad', b: [0, 0, 100, 10], text: `${key}: ${String(value)}`, style: 'label', fill: 'text/soft', sh: 'HUG', sv: 'HUG' }, [{ t: 'C', n: name, b: [0, 0, 0, 10], of: name, variant, sh: 'FIXED', sv: 'HUG', ...(variant.includes('loading=true') ? {} : slotsOf(doc)) }], component)))];
  });
}
function section({ id, title, blocks }: SectionText, doc: Doc) {
  const first: Node[] = [];
  if (id === 'ornek' && doc.component) first.push(box('ornek', 'V', { fill: 'surface/canvas', rad: round('radius.inner'), pad: 'space.md', cross: 'CENTER' }, [{ t: 'C', n: doc.name, b: [0, 0, 0, 10], of: doc.name, variant: keyOf(doc.component.combos[0]!), sh: 'FIXED', sv: 'HUG', ...slotsOf(doc) }]));
  const anatomy = doc.examples.get('anatomi');
  if (id === 'parcalar' && anatomy) first.push(sample(numbers(anatomy, doc.parts), 'space.xl'));
  if (id !== 'cesitler') return { tree: paper(id, title, [...first, ...blocks.map((block) => draw(block, doc))]), hash: hashOf([title, ...blocks.flatMap(wordsOf)]) };
  const drawn = blocks.map((block) => {
    const columns = columnsOf(block, doc);
    return (columns && matrix(block as Table, columns, doc)) || { tree: draw(block, doc), words: wordsOf(block) };
  });
  const whole = doc.examples.get('genel');
  const tree = paper(id, title, [...gallery(doc, new Set(blocks.flatMap((block) => columnsOf(block, doc)?.key ?? []))), ...drawn.map((each) => each.tree), ...(whole ? [sample(whole, 'space.md')] : [])]);
  return { tree, hash: hashOf([title, ...drawn.flatMap((each) => each.words)]) };
}

const { site } = JSON.parse(readFileSync(new URL('docs/yayin.json', root), 'utf8')) as { site: string };
const find = (page: PageText, id: string) => page.sections.find((part) => part.id === id)?.blocks ?? [];
/** Bloğun Markdown hâli. Dev Mode notu bundan kurulur. */
function markdown(block: Block): string {
  const cell = (rich: Rich) => rich.replaceAll('\n', ', ');
  switch (block.k) {
    case 'h': return `**${block.text}**`;
    case 'list': return block.items.map((item) => `- ${cell(item)}`).join('\n');
    case 'pairs': return block.rows.map(([name, value]) => `- **${name}:** ${value}`).join('\n');
    case 'table': if (block.head?.[0] === '') return block.rows.map(([who, ...cells]) => `- ${who}. ${cells.map((text, i) => `${block.head![i + 1]}: ${text}`).join(' · ')}`).join('\n');
      return [...(block.caption ? [block.caption] : []), ...block.rows.map((cells) => `- ${cells.map(cell).reduce((line, next) => (/[.!?:]$/.test(line) ? `${line} ${next}` : `${line}: ${next}`))}`)].join('\n');
    case 'code': return `**${block.title}**\n\`\`\`tsx\n${block.text}\n\`\`\``;
    case 'rule': return `- ${block.do.join(': ')} ${block.dont.join(': ')} ${block.why}`;
    default: return block.text;
  }
}
/** Kodun başlığı kodla birlikte gider: Dev Mode'da kod kutusu notun sonunda durmalıdır. */
const ofCode = (blocks: Block[], i: number) => blocks[i]!.k === 'code' || (blocks[i]!.k === 'h' && blocks[i + 1]?.k === 'code');
const noCode = (blocks: Block[]) => blocks.filter((_, i) => !ofCode(blocks, i));
const onlyCode = (blocks: Block[]) => blocks.filter((_, i) => ofCode(blocks, i));
// Native Storybook'ta belge sayfası yoktur, bağlantı ilk hikâyeyi açar. Kimlikler derlenmiş dizinden gelir: `pnpm --filter ./apps/docs-native build`.
const nativeIds = Object.keys((JSON.parse(readFileSync(new URL('apps/docs-native/storybook-static/index.json', root), 'utf8')) as { entries: object }).entries);
const nativeStory = (id: string) => nativeIds.find((each) => each === `${id}--default`) ?? nativeIds.find((each) => each.startsWith(`${id}--`));
function notes(doc: Doc, trees: Node[] | undefined) {
  const { page, name, component } = doc;
  const id = bookIdOf(name);
  const web = `${site}/storybook/?path=/docs/${id}--belge`;
  const part = (section: string, blocks = find(page, section)) => `**${page.sections.find((each) => each.id === section)!.title}**\n${noCode(blocks).map(markdown).join('\n')}`;
  const story = nativeStory(id);
  const links = [`[Storybook, web](${web})`, ...(story ? [`[Storybook, React Native](${site}/native/?path=/story/${story})`] : [])].join('\n');
  const codes = find(page, 'kod').filter((block) => block.k === 'code');
  const annotations = [
    { categoryId: '1:0', labelMarkdown: [part('ne-zaman'), part('proplar'), links, ...codes.map(markdown)].join('\n\n') },
    { categoryId: '1:1', labelMarkdown: [part('davranis'), part('hareket'), ...onlyCode(find(page, 'hareket')).map(markdown)].join('\n\n') },
    { categoryId: '1:2', labelMarkdown: part('erisilebilirlik') },
    { categoryId: '1:3', labelMarkdown: part('metin') },
  ];
  for (const { labelMarkdown } of annotations) if (labelMarkdown.length > 20_000) console.error(`${name}: not ${labelMarkdown.length} karakter`);
  return { set: state.bilesenler[name]!.id, annotations, summary: page.summary.join(' '), link: web, variants: component && trees && component.combos.length > 1 ? variantNotes(page, component, trees) : {} };
}
/** Varyantı ayıran prop, token ve kısıt. Varsayılanla aynı olan yazılmaz. */
function variantNotes(page: PageText, component: Capture, trees: Node[]): Record<string, string> {
  const about = new Map(find(page, 'proplar').flatMap((block) => (block.k === 'table' ? block.rows.map((cells) => [/`(\w+)`/.exec(cells[0]!)?.[1] ?? '', cells[1] ?? ''] as const) : [])));
  const tokensOf = (tree: Node) => {
    const found = new Set<string>();
    JSON.stringify(tree, (key, value: unknown) => {
      if (['fill', 'stroke', 'style'].includes(key) && typeof value === 'string') found.add(value);
      if (Array.isArray(value) && typeof value[0] === 'number' && typeof value[1] === 'string') found.add(value[1]);
      return value;
    });
    return found;
  };
  const base = component.combos[0]!;
  const common = tokensOf(trees[0]!);
  return Object.fromEntries(component.combos.map((combo, i) => {
    const own = Object.entries(combo).filter(([key, value]) => value !== base[key]);
    const code = own.filter(([key]) => key !== 'state' && key !== 'kap').map(([key, value]) => (value === true ? key : typeof value === 'string' && value !== 'undefined' ? `${key}="${value}"` : `${key}={${String(value)}}`));
    const limits = own.flatMap(([key, value]) => (about.get(key) ?? '').split(/(?<=[.!?])\s+/).filter((sentence) => sentence.includes(`\`${String(value)}\``)));
    const tokens = [...tokensOf(trees[i]!)].filter((token) => !common.has(token) && !token.startsWith('olculen/')).map((token) => (token.startsWith('hesap/') ? token.slice(6) : token).replaceAll('/', '.'));
    const lines = [
      ...(code.length ? [`Prop: \`${code.join(' ')}\``] : []),
      ...(combo.state && combo.state !== 'default' ? [`Durum: \`${String(combo.state)}\``] : []),
      ...(combo.kap ? [`Kap: \`${String(combo.kap)}\``] : []),
      ...(tokens.length ? [`Token: ${tokens.map((token) => `\`${token}\``).join(', ')}`] : []),
      ...(limits.length ? [`Kısıt: ${limits.join(' ')}`] : []),
    ];
    return [keyOf(combo), lines.length ? lines.join('\n\n') : 'Varsayılan görünüş.'];
  }));
}

const option = process.argv.indexOf('--storybook');
if (option < 0) throw new Error('Derlenmiş Storybook gerekir: --storybook <klasör>');
const storybook = process.argv[option + 1]!;
const names = process.argv.slice(2).filter((arg, i) => !arg.startsWith('--') && i + 2 !== option + 1);
const old = process.argv.includes('--eski');
mkdirSync(outDir, { recursive: true });
const known = knownIn(state.bilesenler);
const cached = <T>(file: string) => JSON.parse(readFileSync(new URL(file, outDir), 'utf8')) as T;
if (!old) {
  const stage = await openStage();
  const server = await serve(storybook);
  try {
    // Metin ve örnekler birbirini beklemez.
    await Promise.all([
      (async () => {
        for (const name of names) writeFileSync(new URL(`belge-${name}.json`, outDir), JSON.stringify(await capture(stage, name, [], true)));
      })(),
      (async () => {
        const pages = await Promise.all([0, 1, 2].map(() => stage.browser.newPage({ viewport: { width: 1400, height: 1000 } })));
        const queue = [...names];
        await Promise.all(pages.map(async (page) => {
          for (let name = queue.shift(); name; name = queue.shift()) writeFileSync(new URL(`metin-${name}.json`, outDir), JSON.stringify(await readPage(page, `${server.url}/iframe.html?viewMode=docs&id=${bookIdOf(name)}--belge`)));
        }));
      })(),
    ]);
  } finally {
    await stage.close();
    server.close();
  }
}
for (const name of names) {
  const shot = cached<Capture>(`belge-${name}.json`);
  const page = cached<PageText>(`metin-${name}.json`);
  if (page.missing.length) throw new Error(`${name}: okunmayan metin: ${page.missing.join(', ')}`);
  const own = new URL(`${name}.json`, outDir);
  const component = state.bilesenler[name] && existsSync(own) ? cached<Capture>(`${name}.json`) : undefined;
  const { trees, derived, problems } = convert(shot, idOf(name), known);
  const parts: Derived[] = derived;
  const examples = new Map(shot.combos.map((combo, i) => [String((combo as Combo).ornek), trees[i]!]));
  const rules = [...new Set([...examples.keys()].filter((key) => key !== 'anatomi' && key !== 'genel').map((key) => key.replace(/\.(do|dont)$/, '')))];
  const doc: Doc = { name, page, rules: shot.rules ?? rules, nextRule: 0, examples, parts: shot.parts, component };
  // Kod bloğunda ters tırnak kodun kendisidir: özete olduğu gibi girer.
  const sections = [cover(page), ...page.sections.map((each) => {
    const built = section(each, doc);
    if (!each.blocks.some(({ k }) => k === 'code')) return built;
    const words = [each.title, ...each.blocks.flatMap((block) => (block.k === 'code' ? [block.title, block.text.replaceAll('`', '\0')] : wordsOf(block)))];
    return { ...built, hash: digest(words.map((word) => word.replaceAll('`', '').replaceAll('\0', '`')).join('').replace(/\s+/g, '')) };
  })];
  const data = {
    name: idOf(name),
    page: name,
    derived: parts,
    ...idsOf(name, usedIn(sections.map(({ tree }) => tree))),
    sections,
    ...(component ? { notes: notes(doc, convert(component, idOf(name), known).trees) } : {}),
  };
  const { files, bytes } = writePayload(`belge-${idOf(name)}`, ['kur', 'belge'], data);
  console.log(`${name}: ${sections.length} bölüm, ${files.length} parça, ${Math.round(bytes / 1024)} KB, sorun ${problems.length}`, [...new Set(problems.map(({ path, what }) => `${path}: ${what}`))].slice(0, 6));
}
