import { type Drawn, drawAt } from './ir.ts';
import { type Entry, build } from './motions.ts';
import { drawnMarkup } from './svg.ts';
import { clipOf, rigAt } from './tofy.ts';

/**
 * Karşılaştırmanın öbür yanı, dosyalara hiç bakmadan: Tofy'de markanın iskeleti, pati izinde bu klasörün kendi çizimi.
 * `frame` tam sayı olmak zorunda değildir.
 */
export const referenceSvg = (motion: Entry, frame: number): string => {
  const prefix = `ref-${String(frame).replace('.', '_')}-`;
  const own = (w: number, h: number, items: Drawn[]): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${drawnMarkup(items, prefix)}</svg>`;
  if (!motion.file) {
    const paw = build(motion);
    return own(paw.width, paw.height, drawAt(paw, frame));
  }
  const items = rigAt(clipOf(motion.file), (frame * 1000) / motion.fps);
  return own(
    512,
    512,
    items
      .filter((e) => e.fill || (e.w ?? 0) > 0)
      .map((e) => ({
        layer: e.key,
        d: e.d,
        open: e.open === 1,
        opacity: 1,
        ...(e.fill ? { fill: e.fill } : { stroke: e.stroke!, width: e.w! }),
        ...(e.clip === undefined ? {} : { clip: items[e.clip]!.d }),
      })),
  );
};
