// Figma'ya taşınacak bileşenlerin bütün hâlleri, tek sayfada. `scripts/figma/bilesenler.ts` açar ve okur.
import { StrictMode, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { AppProvider } from '@ds/react';
import '@ds/art/fonts.css';
import '@ds/react/styles.css';
import { narrowScreen } from './istisna.tsx';
import { drawings, read, rootOf, self, tag, untag, type Raw, type Tags } from './oku.ts';
import { combosOf, type Combo, type FigmaSpec } from './spec.ts';

const files = import.meta.glob<FigmaSpec>('./bilesen/*.tsx', { import: 'default' });
const query = new URLSearchParams(location.search);
const name = query.get('bilesen')!;
/** Belge sayfasının örnekleri de aynı sahnede çizilir ve okunur. */
const page = query.has('ekran') ? await import('./ekran.tsx').then(({ screenSpec }) => screenSpec(name, query.get('ekran')!)) : query.has('sayfa') ? await import('./sayfa.tsx').then(({ pageSpec }) => pageSpec(name, query.getAll('bolum'))) : query.has('belge') ? await import('./belge.tsx').then(({ docSpec }) => docSpec(name)) : undefined;
const style = document.createElement('style');
style.textContent = '*,*::before,*::after{transition:none!important;animation-duration:0s!important;animation-delay:0s!important;caret-color:transparent!important}body{margin:0}[data-doc-hidden]{display:none!important}';
document.head.append(style);
if (!page) self.name = name;
if (!page) narrowScreen(name);
const spec = page?.spec ?? (await (files[`./bilesen/${name}.tsx`]?.() ?? import('./oto.tsx').then(({ auto }) => auto(name))).catch((error: unknown) => {
  window.failed = String(error);
  throw error;
}));
const combos = combosOf(spec);
const widthOf = (combo: Combo) => (typeof spec.width === 'function' ? spec.width(combo) : typeof spec.width === 'object' ? spec.width[String(combo.kap)]! : (spec.width ?? 1200));

const slot = (id: string) => {
  const { width, height, fill } = spec.slots![id]!;
  return <div data-figma-slot={id} style={{ inlineSize: fill === false ? width : '100%', blockSize: height }} />;
};
const stage = createRoot(document.getElementById('root')!);
const scene = (theme: 'light' | 'dark', without?: string) => (
  <StrictMode>
    <AppProvider theme={theme} audience="child" contrast="normal" motion="reduce" locale="en" className="figma-scope">
      {combos.map((combo, i) => (
        <div key={i} data-case={i} style={{ containerType: 'inline-size', inlineSize: `calc(${widthOf(combo)}px + var(--extra, 0px))`, marginBlockEnd: 24, position: 'relative', blockSize: spec.height?.(combo), display: spec.height?.(combo) ? 'grid' : spec.fit ? 'flex' : undefined, alignItems: spec.fit ? 'start' : undefined, '--ds-screen-height': '100%' } as CSSProperties}>
          {spec.draw({ ...combo, ...spec.text, ...(without ? { [without]: undefined } : {}) }, (id) => (id === without ? undefined : slot(id)))}
        </div>
      ))}
    </AppProvider>
  </StrictMode>
);
stage.render(scene((query.get('tema') ?? 'light') as 'light'));

export interface Capture {
  name: string;
  spec: Pick<FigmaSpec, 'axes' | 'states' | 'text' | 'icons' | 'arts' | 'slots' | 'target' | 'optionalText' | 'root'> & { kap?: string[]; widths?: Record<string, number> };
  combos: Combo[];
  /** Boyu verilen hâllerde kabın boyu. */
  heights: (number | undefined)[];
  plain: Raw[];
  /** Aynı hâller koyu temada: yalnızca renkleri okunur. */
  dark: Raw[];
  /** Kap 64 px genişken aynı ağaç: hangi parça büyüyor? */
  wider: Raw[];
  fine: Raw[];
  other: Raw[];
  coarse: Raw[];
  tags: Record<'fine' | 'other' | 'coarse', Tags>;
  /** Belge: numaralı parçaların parça çizimindeki yeri. */
  parts?: (Raw['box'] | null)[];
  rules?: string[];
  /** Görülen çizimler: kimliği ve SVG'si */
  drawings: Record<string, string>;
}
declare global {
  interface Window {
    failed?: string;
    about: () => Pick<Capture, 'spec' | 'combos'>;
    capture: () => Capture;
    /** Sahneyi öbür temada yeniden çizer. */
    paint: (theme: 'light' | 'dark') => void;
    ready: Promise<unknown>;
  }
}
const scope = () => document.querySelector<HTMLElement>('.figma-scope')!;
const all = () => [...document.querySelectorAll('[data-case]')].map((frame) => read(rootOf(frame, spec.root)!)!);
const { axes, states, text, optionalText, icons, arts, slots, target, root, width } = spec;
/** Parça çizimi belge sayfasındaki gibidir: tek örnek kalır, eni kabından gelen bileşen (pencere) kabını doldurur. */
const pick = page && 'parts' in page && page.parts.length ? (await import('../src/doc/anatomy.tsx')).keepOne : undefined;
const facts = { axes, states, text, optionalText, root, icons, arts, slots, target, ...(typeof width === 'object' ? { kap: Object.keys(width), widths: width } : {}) };
window.about = () => {
  // Durumlar verilmeden önce: sonradan yeniden çizmek `:has(:focus-visible)` halkasını düşürüyor.
  const drawn = pick && rootOf(document.querySelector('[data-case="0"]'));
  if (pick && drawn) {
    for (let el = drawn as HTMLElement | null | undefined, i = 0; el && i < 6; i++, el = [...el.children].find((kid) => getComputedStyle(kid).display !== 'none') as HTMLElement | undefined) if (el.getBoundingClientRect().width < 20) el.style.inlineSize = '100%';
    pick(drawn as HTMLElement, page.parts);
  }
  lock();
  for (const frame of document.querySelectorAll('[data-case]')) rootOf(frame, spec.root)?.setAttribute('data-figma-root', '');
  return { spec: facts, combos };
};
/** Sayfanın teması değişince değişmeyen kapsam kilitlidir: koyu temada da açık kalan kâğıt, açıkta da koyu olan yol. */
const lock = () => {
  const zones = [...scope().querySelectorAll('[data-theme]')].map((el) => [el, el.getAttribute('data-theme')] as const);
  flushSync(() => stage.render(scene('dark')));
  for (const [el, before] of zones) if (el.isConnected && el.getAttribute('data-theme') === before) el.setAttribute('data-figma-locked', '');
  flushSync(() => stage.render(scene('light')));
};
/** Seçmeli prop'la gelen parçayı ve değişen iç payı dolu ağaca yazar. */
const compare = (full: Raw, bare: Raw, fine: Raw, other: Raw, key: string) => {
  if (full.t === 'copy') return;
  for (const side of ['left', 'right'] as const) {
    const [a, b] = [full, bare].map((raw) => Number(raw.s[`padding-${side}`]) || 0);
    if (Math.abs(a! - b!) > 0.5) (full.bare ??= []).push({ key, side, pad: [b!, Number(fine.s[`padding-${side}`]) || 0, Number(other.s[`padding-${side}`]) || 0] });
  }
  let from = 0;
  for (const kid of full.kids) {
    const at = bare.kids.findIndex((one, i) => i >= from && one.t === kid.t && one.name === kid.name && one.of === kid.of && (kid.t !== 'text' || one.text === kid.text));
    if (at < 0) kid.only ??= key;
    else {
      from = at + 1;
      if (fine.kids[at] && other.kids[at]) compare(kid, bare.kids[at]!, fine.kids[at], other.kids[at], key);
    }
  }
};
window.paint = (theme) => flushSync(() => stage.render(scene(theme)));
window.capture = () => {
  const plain = all();
  // Token adı iki temada da doğru rengi vermeli: koyu temanın gerçek renkleri de okunur.
  window.paint('dark');
  const dark = all();
  window.paint('light');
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
  const drawing = rootOf(document.querySelector('[data-case="0"]'));
  const parts = page?.parts.map((selector): Raw['box'] | null => {
    const part = [...(drawing?.querySelectorAll(selector) ?? [])].find((element) => element.getClientRects().length > 0);
    if (!part) return null;
    const [at, from] = [part.getBoundingClientRect(), drawing!.getBoundingClientRect()];
    return [at.left - from.left, at.top - from.top, at.width, at.height];
  });
  // En sonda: yeniden kurulan çizim hemen hazır olmaz, izli turlar ondan önce okunur.
  // Seçmeli parçalar tek tek kaldırılır: onunla birlikte ne gidiyor, iç pay ne oluyor?
  const kinds = { ...spec.icons, ...spec.arts, ...spec.slots };
  for (const key of [...(spec.optionalText ?? []), ...Object.keys(kinds).filter((id) => kinds[id]!.optional)]) {
    flushSync(() => stage.render(scene('light', key)));
    const bare = () => [...document.querySelectorAll('[data-case]')].map((frame) => { const el = rootOf(frame, spec.root); return el ? read(el) : undefined; });
    const own = bare();
    tag(scope(), 'fine');
    const fine = bare();
    untag(scope());
    tag(scope(), 'other');
    const other = bare();
    untag(scope());
    plain.forEach((raw, i) => own[i] && compare(raw, own[i], fine[i]!, other[i]!, key));
    flushSync(() => stage.render(scene('light')));
  }
  return { name, ...(parts ? { parts, rules: page!.rules } : {}), spec: facts, combos, heights: combos.map((combo) => spec.height?.(combo)), plain, dark, wider, ...tagged, tags, drawings: Object.fromEntries(drawings) };
};
window.ready = document.fonts.ready;
