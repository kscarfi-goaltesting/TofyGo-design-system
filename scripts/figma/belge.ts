// Bir bileşenin Figma'daki belge sayfası ve Dev Mode notları. Metin derlenmiş Storybook sayfasından, örnekler sahneden gelir.
//   node scripts/figma/belge.ts --storybook <klasör> Button Text … [--eski]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import type { Capture } from '../../apps/docs/figma/sahne.tsx';
import type { Combo } from '../../apps/docs/figma/spec.ts';
import { serve } from '../lib/serve.ts';
import { convert, keyOf, type Bound, type Derived, type Node } from './agac.ts';
import { readPage, type Block, type PageText, type Rich, type SectionText } from './belge-oku.ts';
import { idOf, idsOf, knownIn, state, usedIn } from './durum.ts';
import { capture, openStage } from './sahne.ts';
import { digest, outDir, root, writePayload } from './yuk.ts';

// Şablon: sayfa 1200, bölüm kâğıdı 1104, içi 1056. Doğru ile yanlış yan yana 516 + 24 + 516; sahnenin içi 484 (`apps/docs/figma/belge.tsx`).
const width = { page: 1200, paper: 1104, half: 516, name: 240, types: 320 };
const tones: Record<string, [tone: string, mode?: 'light' | 'dark']> = { 'Yazı ve düzen': ['record'], Eylem: ['accent', 'light'], Form: ['calm'], Gezinme: ['success'], 'Açılır katman': ['welcome'], 'Veri ve içerik': ['notice'], Soru: ['brand', 'dark'], 'Ses ve konuşma': ['play'], Oyun: ['success'], Yolculuk: ['finale', 'dark'], Tofy: ['calm'], Durum: ['record'], Rapor: ['notice'] };
const tokenValues = new Map((JSON.parse(readFileSync(new URL('packages/tokens/dist/meta.json', root), 'utf8')) as { id: string; value: unknown }[]).map(({ id, value }) => [id, parseFloat(String(value))]));
const v = (id: string): Bound => [tokenValues.get(id)!, id.replaceAll('.', '/')];
const nothing: Bound = [0];

type Box = Partial<Omit<Node, 't' | 'n' | 'k' | 'pad'>> & { pad?: string | [string, string]; wide?: number };
/** Kutu. `wide`: sabit en; verilmezse kabını doldurur. */
function box(name: string, lay: 'H' | 'V', { pad, wide, gap, ...rest }: Box, kids: Node[]): Node {
  const [y, x] = Array.isArray(pad) ? pad : [pad, pad];
  const side = (id: string | undefined) => (id ? v(id) : nothing);
  return { t: 'F', n: name, b: [0, 0, wide ?? 100, 10], lay, sh: wide ? 'FIXED' : 'FILL', sv: 'HUG', ...(gap ? { gap } : {}), ...(pad ? { pad: [side(y), side(x), side(y), side(x)] } : {}), ...rest, k: kids };
}
const round = (id: string): Bound[] => [v(id), v(id), v(id), v(id)];
/** Ters tırnak arasındaki sözcük koddur. */
function plain(rich: Rich): { text: string; codes: [number, number][] } {
  const codes: [number, number][] = [];
  let text = '';
  for (const [i, part] of rich.split('`').entries()) {
    if (i % 2 && part) codes.push([text.length, text.length + part.length]);
    text += part;
  }
  return { text, codes };
}
function text(rich: Rich, style: string, fill = 'text/default', rest: Partial<Node> = {}): Node {
  const { text: shown, codes } = plain(rich);
  return { t: 'T', n: 'metin', b: [0, 0, 100, 10], text: shown, style, fill, sh: 'FILL', sv: 'HUG', ...(codes.length ? { codes } : {}), ...rest };
}
const fixedText = (rich: Rich, style: string, wide: number, fill?: string): Node => box('ad', 'V', { wide }, [text(rich, style, fill)]);

/** Sayfada çizilen örnek: gerçek bileşenlerden kurulu ağaç. */
function sample(tree: Node, pad: string): Node {
  return box('ornek', 'V', { fill: 'surface/canvas', rad: round('radius.inner'), pad, cross: 'CENTER' }, [{ ...tree, n: 'ornek-cizim', sh: 'FIXED', sv: 'HUG', sample: 1 }]);
}
function numbers(tree: Node, parts: Capture['parts']): Node {
  const size = tokenValues.get('space.md')!;
  const badges = (parts ?? []).flatMap((at, i): Node[] => at ? [{ t: 'F', n: 'numara', b: [at[0] - size / 2, at[1] - size / 2, size, size], lay: 'H', main: 'CENTER', cross: 'CENTER', abs: ['MIN', 'MIN'], sh: 'FIXED', sv: 'FIXED', w: v('space.md'), h: v('space.md'), fill: 'fill/primary/default', rad: round('radius.full'), k: [{ t: 'T', n: 'sayi', b: [0, 0, 8, 10], text: String(i + 1), style: 'label', fill: 'text/on-primary', sh: 'HUG', sv: 'HUG' }] }] : []);
  return { ...tree, k: [...(tree.k ?? []), ...badges] };
}

/** Bir bloğun sayfadaki sırasıyla bütün sözleri. Figma'dan okunan metinle karşılaştırılır. */
const wordsOf = (block: Block): string[] => {
  switch (block.k) {
    case 'list': return block.items;
    case 'pairs': return block.rows.flat();
    case 'table': return [block.caption ?? '', ...(block.head ?? []), ...block.rows.flat()];
    case 'code': return [block.title, block.text];
    case 'rule': return [...block.do, ...block.dont, block.why];
    default: return [block.text];
  }
};
const hashOf = (words: string[]) => digest(words.map((word) => word.replaceAll('`', '')).join('').replace(/\s+/g, ''));

const line = { stroke: 'border/divider', sw: [nothing, nothing, v('line-width.divider'), nothing] };
function row(cells: Rich[], head = false): Node {
  const widths = cells.length === 2 ? [width.name] : cells.length === 3 ? [width.name, undefined, width.types] : [];
  return box('satir', 'H', { gap: v('space.md'), pad: ['space.xs', 'space.none'], ...line }, cells.map((cell, i) => {
    const [style, fill] = head ? ['label', 'text/soft'] : ['helper', 'text/default'];
    return widths[i] ? fixedText(cell, style!, widths[i], fill) : text(cell, style!, fill);
  }));
}
function draw(block: Block, doc: Doc): Node {
  switch (block.k) {
    case 'h': return text(block.text, block.small ? 'label' : 'card/wide/child');
    case 'p': return text(block.text, 'body');
    case 'note': return text(block.text, 'body', 'text/soft');
    // Maddenin içindeki satır sonu yeni madde açmaz.
    case 'list': return text(block.items.map((item) => item.replaceAll('\n', '\u2028')).join('\n'), 'body', 'text/default', { list: block.mark === 'number' ? 'ORDERED' : 'UNORDERED', gap: v('space.xs') });
    case 'pairs': return box('ciftler', 'V', {}, block.rows.map(([name, value]) => box('satir', 'H', { gap: v('space.md'), pad: ['space.sm', 'space.none'], ...line }, [fixedText(name, 'body-strong', width.name), text(value, 'body')])));
    case 'table': return box('tablo', 'V', {}, [...(block.caption ? [text(block.caption, 'body')] : []), ...(block.head ? [row(block.head, true)] : []), ...block.rows.map((cells) => row(cells))]);
    case 'code': return box('kod', 'V', { fill: 'surface/sunken', rad: round('radius.inner'), pad: 'space.sm', gap: v('space.xs') }, [...(block.title ? [text(block.title, 'label', 'text/soft')] : []), { ...text('', 'helper'), text: block.text }]);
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
  }
}

interface Doc { name: string; page: PageText; rules: string[]; nextRule: number; examples: Map<string, Node>; parts: Capture['parts']; component: Capture | undefined }
/** Görünüş özelliklerinin her değeri: bileşenin kendi varyantları, adı ve değeriyle. */
function gallery({ name, component }: Doc): Node[] {
  if (!component) return [];
  const { axes = {}, states = [] } = component.spec;
  const base = component.combos[0]!;
  const all = new Map(component.combos.map((combo, i) => [keyOf(combo), component.heights?.[i]]));
  const lines = [...Object.entries(axes), ...(states.length ? [['state', ['default', ...states]] as const] : [])].filter(([key, values]) => values.length > 1 && key !== 'kap');
  return lines.flatMap(([key, values]) => {
    const shown = values.map((value) => ({ value, variant: keyOf({ ...base, [key]: value }) })).filter(({ variant }) => all.has(variant));
    if (shown.length < 2) return [];
    return [box(`ornek-${key}`, 'H', { gap: v('space.md'), wrap: 1, cgap: v('space.md'), fill: 'surface/canvas', rad: round('radius.inner'), pad: 'space.md' }, shown.map(({ value, variant }): Node =>
      box('ornek-deger', 'V', { gap: v('space.xs'), sh: 'HUG' }, [{ t: 'T', n: 'ad', b: [0, 0, 100, 10], text: `${key}: ${String(value)}`, style: 'label', fill: 'text/soft', sh: 'HUG', sv: 'HUG' }, { t: 'C', n: name, b: [0, 0, 0, 10], of: name, variant, sh: 'FIXED', sv: 'HUG' }])))];
  });
}
function section({ id, title, blocks }: SectionText, doc: Doc) {
  const first: Node[] = [];
  if (id === 'ornek' && doc.component) first.push(box('ornek', 'V', { fill: 'surface/canvas', rad: round('radius.inner'), pad: 'space.md', cross: 'CENTER' }, [{ t: 'C', n: doc.name, b: [0, 0, 0, 10], of: doc.name, variant: keyOf(doc.component.combos[0]!), sh: 'FIXED', sv: 'HUG' }]));
  const anatomy = doc.examples.get('anatomi');
  if (id === 'parcalar' && anatomy) first.push(sample(numbers(anatomy, doc.parts), 'space.lg'));
  if (id === 'cesitler') first.push(...gallery(doc));
  const tree = box(`bolum/${id}`, 'V', { wide: width.paper, fill: 'surface/raised', rad: round('radius.card'), pad: 'space.md', gap: v('space.md') }, [text(title, 'title/wide/child'), ...first, ...blocks.map((block) => draw(block, doc))]);
  return { tree, hash: hashOf([title, ...blocks.flatMap(wordsOf)]) };
}
function cover({ group, title, summary }: PageText) {
  const [tone, mode] = tones[group.split(',')[0]!] ?? ['record'];
  const tree = box('bolum/kapak', 'V', { fill: `tone/${tone}/surface`, pad: 'space.xl', gap: v('space.xs'), ...(mode ? { mode } : {}) }, [text(group, 'label'), text(title, 'display/wide/child'), ...summary.map((words) => text(words, 'body'))]);
  return { tree, hash: hashOf([group, title, ...summary]) };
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
    case 'table': return [...(block.caption ? [block.caption] : []), ...block.rows.map((cells) => `- ${cells.map(cell).reduce((line, next) => (/[.!?:]$/.test(line) ? `${line} ${next}` : `${line}: ${next}`))}`)].join('\n');
    case 'code': return `**${block.title}**\n\`\`\`tsx\n${block.text}\n\`\`\``;
    case 'rule': return `- ${block.do.join(': ')} ${block.dont.join(': ')} ${block.why}`;
    default: return block.text;
  }
}
const noCode = (blocks: Block[]) => blocks.filter((block) => block.k !== 'code' && !(block.k === 'h' && /^Kodu/.test(block.text)));
function notes(doc: Doc, trees: Node[] | undefined) {
  const { page, name, component } = doc;
  const id = idOf(name);
  const web = `${site}/storybook/?path=/docs/${id}--belge`;
  const part = (section: string, blocks = find(page, section)) => `**${page.sections.find((each) => each.id === section)!.title}**\n${noCode(blocks).map(markdown).join('\n')}`;
  const links = [`[Storybook, web](${web})`, `[Storybook, React Native](${site}/native/?path=/docs/${id}--belge)`].join('\n');
  const codes = find(page, 'kod').filter((block) => block.k === 'code');
  const annotations = [
    { categoryId: '1:0', labelMarkdown: [part('ne-zaman'), part('proplar'), links, ...codes.map(markdown)].join('\n\n') },
    { categoryId: '1:1', labelMarkdown: [part('davranis'), part('hareket')].join('\n\n') },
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
          for (let name = queue.shift(); name; name = queue.shift()) writeFileSync(new URL(`metin-${name}.json`, outDir), JSON.stringify(await readPage(page, `${server.url}/iframe.html?viewMode=docs&id=${idOf(name)}--belge`)));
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
  const rules = [...new Set([...examples.keys()].filter((key) => key !== 'anatomi').map((key) => key.replace(/\.(do|dont)$/, '')))];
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
