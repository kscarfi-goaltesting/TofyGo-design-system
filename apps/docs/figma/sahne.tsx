// Figma'ya taşınacak bileşenlerin bütün hâlleri, tek sayfada. `scripts/figma/bilesenler.ts` açar ve okur.
import { StrictMode, type CSSProperties } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProvider } from '@ds/react';
import '@ds/art/fonts.css';
import '@ds/react/styles.css';
import { copies, read, tag, untag, type Raw, type Tags } from './oku.ts';
import { combosOf, type Combo, type FigmaSpec } from './spec.ts';

const files = import.meta.glob<FigmaSpec>('./bilesen/*.tsx', { import: 'default' });
const query = new URLSearchParams(location.search);
const name = query.get('bilesen')!;
/** Belge sayfasının örnekleri de aynı sahnede çizilir ve okunur. */
const page = query.has('belge') ? await import('./belge.tsx').then(({ docSpec }) => docSpec(name)) : undefined;
const spec = page?.spec ?? (await files[`./bilesen/${name}.tsx`]!());
// Figma'da kurulmuş bileşenler yeniden çizilmez, kopyası konur.
for (const id of query.get('kopya')?.split(',').filter(Boolean) ?? []) if ((page || id !== name) && files[`./bilesen/${id}.tsx`]) copies.set(id, await files[`./bilesen/${id}.tsx`]!());
const combos = combosOf(spec);
const widthOf = (combo: Combo) => (typeof spec.width === 'function' ? spec.width(combo) : typeof spec.width === 'object' ? spec.width[String(combo.kap)]! : (spec.width ?? 1200));

const slot = (id: string) => {
  const { width, height, fill } = spec.slots![id]!;
  return <div data-figma-slot={id} style={{ inlineSize: fill === false ? width : '100%', blockSize: height }} />;
};
const style = document.createElement('style');
style.textContent = '*,*::before,*::after{transition:none!important;animation-duration:0s!important;animation-delay:0s!important;caret-color:transparent!important}body{margin:0}';
document.head.append(style);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProvider theme={(query.get('tema') ?? 'light') as 'light'} audience="child" contrast="normal" motion="reduce" locale="en" className="figma-scope">
      {combos.map((combo, i) => (
        <div key={i} data-case={i} style={{ inlineSize: `calc(${widthOf(combo)}px + var(--extra, 0px))`, marginBlockEnd: 24, position: 'relative', blockSize: spec.height?.(combo), display: spec.height?.(combo) ? 'grid' : undefined, '--ds-screen-height': '100%' } as CSSProperties}>
          {spec.draw({ ...combo, ...spec.text }, slot)}
        </div>
      ))}
    </AppProvider>
  </StrictMode>,
);

export interface Capture {
  name: string;
  spec: Pick<FigmaSpec, 'axes' | 'states' | 'text' | 'icons' | 'arts' | 'slots' | 'target'> & { kap?: string[] };
  combos: Combo[];
  /** Boyu verilen hâllerde kabın boyu. */
  heights: (number | undefined)[];
  plain: Raw[];
  /** Kap 64 px genişken aynı ağaç: hangi parça büyüyor? */
  wider: Raw[];
  fine: Raw[];
  other: Raw[];
  coarse: Raw[];
  tags: Record<'fine' | 'other' | 'coarse', Tags>;
  /** Belge: numaralı parçaların parça çizimindeki yeri. */
  parts?: (Raw['box'] | null)[];
  rules?: string[];
}
declare global {
  interface Window {
    about: () => Pick<Capture, 'spec' | 'combos'>;
    capture: () => Capture;
    ready: Promise<unknown>;
  }
}
const scope = () => document.querySelector<HTMLElement>('.figma-scope')!;
const all = () => [...document.querySelectorAll('[data-case]')].map((frame) => read(frame.firstElementChild!)!);
const { axes, states, text, icons, arts, slots, target, width } = spec;
const facts = { axes, states, text, icons, arts, slots, target, ...(typeof width === 'object' ? { kap: Object.keys(width) } : {}) };
window.about = () => ({ spec: facts, combos });
window.capture = () => {
  const plain = all();
  scope().style.setProperty('--extra', '64px');
  const wider = all();
  scope().style.removeProperty('--extra');
  const tagged = {} as Record<'fine' | 'other' | 'coarse', Raw[]>;
  const tags = {} as Capture['tags'];
  for (const mode of ['fine', 'other', 'coarse'] as const) {
    tags[mode] = tag(scope(), mode);
    tagged[mode] = all();
    untag(scope());
  }
  const drawing = document.querySelector('[data-case="0"]')?.firstElementChild;
  const parts = page?.parts.map((selector): Raw['box'] | null => {
    const part = [...(drawing?.querySelectorAll(selector) ?? [])].find((element) => element.getClientRects().length > 0);
    if (!part) return null;
    const [at, from] = [part.getBoundingClientRect(), drawing!.getBoundingClientRect()];
    return [at.left - from.left, at.top - from.top, at.width, at.height];
  });
  return { name, ...(parts ? { parts, rules: page!.rules } : {}), spec: facts, combos, heights: combos.map((combo) => spec.height?.(combo)), plain, wider, ...tagged, tags };
};
window.ready = document.fonts.ready;
