import type { PawMotion } from '../src/types.ts';
import { type Drawn, type Motion, drawAt } from './ir.ts';
import { pawFill, pawLoading, stampPress } from './paw.ts';
import { drawnMarkup } from './svg.ts';
import { clipOf, rigAt } from './tofy.ts';

export const paws: Record<PawMotion, () => Motion> = { 'paw-fill': pawFill, 'paw-loading': pawLoading, 'stamp-press': stampPress };

/**
 * Karşılaştırmanın öbür yanı, dosyalara hiç bakmadan: Tofy'de markanın iskeleti, patide bu paketin kendi çizimi.
 * `frame` tam sayı olmak zorunda değildir.
 */
export const referenceSvg = (motion: { name: string; brandFile?: string; fps: number }, frame: number): string => {
  const prefix = `ref-${String(frame).replace('.', '_')}-`;
  const own = (w: number, h: number, items: Drawn[]): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${drawnMarkup(items, prefix)}</svg>`;
  if (!motion.brandFile) {
    const paw = paws[motion.name as PawMotion]();
    return own(paw.width, paw.height, drawAt(paw, frame));
  }
  const items = rigAt(clipOf(motion.brandFile), (frame * 1000) / motion.fps);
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
