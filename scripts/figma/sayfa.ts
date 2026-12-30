// Temel belge sayfalarını Figma'ya taşır: Storybook'un çizdiği bölümler gerçek düğümlere çevrilir.
//   node scripts/figma/sayfa.ts --storybook <klasör> temel-renk temel-yazi [--eski]
// Metin sayfanın kendisinden gelir; ağaca girmeyen kelime `eksik` diye yazılır.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Capture } from '../../apps/docs/figma/sahne.tsx';
import { serve } from '../lib/serve.ts';
import { convert, type Node } from './agac.ts';
import { cover, paper, wordsOf } from './belge-sablon.ts';
import { readPage, type PageText } from './belge-oku.ts';
import { idsOf, knownIn, state, usedIn } from './durum.ts';
import { capture, openStage } from './sahne.ts';
import { digest, outDir, writePayload } from './yuk.ts';

const args = process.argv.slice(2);
const at = args.indexOf('--storybook');
const old = args.includes('--eski');
const storybook = at >= 0 ? args.splice(at, 2)[1]! : undefined;
const ids = args.filter((arg) => !arg.startsWith('--'));
mkdirSync(outDir, { recursive: true });
if (!old) {
  if (!storybook) throw new Error('Derlenmiş Storybook gerekir: --storybook <klasör>');
  const [stage, server] = [await openStage(), await serve(storybook)];
  try {
    // Belgenin durağan dosyaları derlenmiş Storybook'tan gelir.
    await stage.page.route(/\/figma\/(cizim|hareket|ikon)\//, (route) => route.fulfill({ path: join(storybook, new URL(route.request().url()).pathname.replace('/figma/', '')) }));
    const page = await stage.browser.newPage({ viewport: { width: 1400, height: 1000 } });
    for (const id of ids) {
      const text = await readPage(page, `${server.url}/iframe.html?viewMode=docs&id=${id}--belge`, '.doc-section');
      writeFileSync(new URL(`sayfa-metin-${id}.json`, outDir), JSON.stringify(text));
      writeFileSync(new URL(`sayfa-${id}.json`, outDir), JSON.stringify(await capture(stage, id, [], text.sections.map((section) => section.id))));
    }
  } finally {
    await stage.close();
    server.close();
  }
}
const known = knownIn(state.bilesenler);
const textsOf = (node: Node): string[] => [...(node.t === 'T' ? [String(node.text ?? '')] : []), ...(node.k ?? []).flatMap(textsOf)];
/** Bileşen kopyalarının yazıları: sayfanın metni eksik mi diye bakılırken sayılır, özete girmez. */
const copied = (node: Node): string[] => [...Object.values(node.texts ?? {}).map(String), ...Object.values(node.slots ?? {}).flat().flatMap((kid) => [...textsOf(kid), ...copied(kid)]), ...(node.k ?? []).flatMap(copied)];
const read = <T,>(file: string) => JSON.parse(readFileSync(new URL(file, outDir), 'utf8')) as T;
for (const id of ids) {
  const text = read<PageText>(`sayfa-metin-${id}.json`);
  const shot = read<Capture>(`sayfa-${id}.json`);
  const { trees, derived, problems } = convert(shot, id, known);
  const missing: string[] = [];
  const sections = [cover(text), ...text.sections.map(({ id: part, title, blocks }, i) => {
    const drawn = trees[i]!;
    const words = [title, ...textsOf(drawn)];
    const all = words.join(' ').replace(/\s+/g, '');
    const shown = all + copied(drawn).join('');
    for (const rich of blocks.flatMap(wordsOf)) for (const word of rich.replaceAll('`', ' ').split(/\s+/)) if (word && !shown.includes(word)) missing.push(`${part}: ${word}`);
    return { tree: paper(part, title, [{ ...drawn, n: 'sayfa', sh: 'FIXED', sv: 'HUG', sample: 1 }]), hash: digest(all) };
  })];
  const used = usedIn(sections.map(({ tree }) => tree));
  const absent = [...used.arts].filter((art) => !state.cizimler[art]);
  if (absent.length) {
    console.log(`${id}: çizim eksik: ${absent.join(', ')}. Önce cizimler.ts`);
    continue;
  }
  const { files, bytes } = writePayload(`belge-${id}`, ['kur', 'belge'], { name: id, page: text.title, derived, ...idsOf(id, used), sections });
  const kinds = new Map<string, number>();
  for (const { what } of problems) { const kind = what.replace(/-?[\d.]+/g, '#').replace(/:.*/, ''); kinds.set(kind, (kinds.get(kind) ?? 0) + 1); }
  console.log(`${id}: ${sections.length} bölüm, ${files.length} parça, ${Math.round(bytes / 1024)} KB, eksik ${missing.length}`, missing.slice(0, 6), [...kinds].map(([k, n]) => `${n} ${k}`).join(' | '));
}
