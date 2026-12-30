// Örnek ekranları Figma'ya taşır: ekranın kendisi kendi cihazının boyunda ve bileşen kopyalarıyla, metni belge sayfasında.
//   node scripts/figma/ekran.ts --storybook <klasör> Question Answer [--eski]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Capture } from '../../apps/docs/figma/sahne.tsx';
import type { ScreenDoc } from '../../apps/docs/src/doc.ts';
import { serve } from '../lib/serve.ts';
import { convert, type Derived, type Node } from './agac.ts';
import { box, cover, drawText, hashOf, paper, round, text, v, wordsOf } from './belge-sablon.ts';
import { readPage, type PageText } from './belge-oku.ts';
import { idsOf, knownIn, state, usedIn } from './durum.ts';
import { capture, openStage } from './sahne.ts';
import { outDir, root, writePayload } from './yuk.ts';

const args = process.argv.slice(2);
const at = args.indexOf('--storybook');
const old = args.includes('--eski');
const storybook = at >= 0 ? args.splice(at, 2)[1]! : undefined;
const names = args.filter((arg) => !arg.startsWith('--'));
const sizes = { phone: [390, 844], tablet: [834, 1112], desktop: [1280, 800] } as const;
const source = (name: string, file: string) => new URL(`apps/docs/src/screens/${name}/${name}${file}`, root);
/** Hikâye dosyasındaki sayfa kimliği. */
const pageId = (name: string) => /id: '(ekranlar-[\w-]+)'/.exec(readFileSync(source(name, '.stories.tsx'), 'utf8'))![1]!;
const docOf = async (name: string) => ((await import(source(name, '.doc.ts').href)) as { default: ScreenDoc }).default;
const read = <T,>(file: string) => JSON.parse(readFileSync(new URL(file, outDir), 'utf8')) as T;
mkdirSync(outDir, { recursive: true });
if (!old) {
  if (!storybook) throw new Error('Derlenmiş Storybook gerekir: --storybook <klasör>');
  const [stage, server] = [await openStage(), await serve(storybook)];
  try {
    await stage.page.route(/\/figma\/(cizim|hareket|ikon)\//, (route) => route.fulfill({ path: join(storybook, new URL(route.request().url()).pathname.replace('/figma/', '')) }));
    const page = await stage.browser.newPage({ viewport: { width: 1400, height: 1000 } });
    for (const name of names) {
      const id = pageId(name);
      const doc = await docOf(name);
      writeFileSync(new URL(`ekran-metin-${name}.json`, outDir), JSON.stringify(await readPage(page, `${server.url}/iframe.html?viewMode=docs&id=${id}--belge`, '.doc-section')));
      const [width, height] = sizes[doc.device];
      await stage.page.setViewportSize({ width, height });
      for (const { story } of doc.views ?? [{ story: 'Default' }]) writeFileSync(new URL(`ekran-${name}-${story}.json`, outDir), JSON.stringify(await capture(stage, name, [], { ekran: story })));
    }
  } finally {
    await stage.close();
    server.close();
  }
}
const known = knownIn(state.bilesenler);
for (const name of names) {
  const doc = await docOf(name);
  const page = read<PageText>(`ekran-metin-${name}.json`);
  if (page.missing.length) throw new Error(`${name}: okunmayan metin: ${page.missing.join(', ')}`);
  const [width, height] = sizes[doc.device];
  const derived = new Map<string, Derived>();
  const kinds = new Map<string, number>();
  const screens = (doc.views ?? [{ story: 'Default', label: page.title }]).map(({ story, label }): Node => {
    const { trees, derived: own, problems } = convert(read<Capture>(`ekran-${name}-${story}.json`), `ekran-${name.toLowerCase()}`, known);
    for (const one of own) derived.set(one.name, one);
    for (const { what } of problems) { const kind = what.replace(/-?[\d.]+/g, '#').replace(/:.*/, ''); kinds.set(kind, (kinds.get(kind) ?? 0) + 1); }
    return box(`ekran/${label}`, 'V', { wide: width, gap: v('space.sm') }, [
      text(label, 'label'),
      // Cihazın boyu token değildir.
      { ...trees[0]!, n: 'ornek-ekran', sh: 'FIXED', w: [width], sv: 'FIXED', h: [height], b: [0, 0, width, height], clip: 1, rad: round('radius.card'), sample: 1 },
    ]);
  });
  const sections = [cover(page), ...page.sections.map(({ id, title, blocks }) => ({ tree: paper(id, title, blocks.map((block) => { if (block.k === 'rule') throw new Error(`${name}: ekran sayfasında kural bloğu`); return drawText(block); })), hash: hashOf([title, ...blocks.flatMap(wordsOf)]) }))];
  const used = usedIn([...sections.map(({ tree }) => tree), ...screens]);
  const absent = [...used.arts].filter((art) => !state.cizimler[art]);
  if (absent.length) {
    console.log(`${name}: çizim eksik: ${absent.join(', ')}. Önce cizimler.ts`);
    continue;
  }
  const { files, bytes } = writePayload(`belge-ekran-${name.toLowerCase()}`, ['kur', 'belge'], { name: `ekran-${name.toLowerCase()}`, page: `Ekran: ${page.title}`, derived: [...derived.values()], ...idsOf(name, used), sections, screens });
  console.log(`${name}: ${screens.length} ekran, ${sections.length} bölüm, ${files.length} parça, ${Math.round(bytes / 1024)} KB`, [...kinds].map(([k, n]) => `${n} ${k}`).join(' | '));
}
