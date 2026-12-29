import { scenes } from '@ds/art';
import { brand } from '@ds/brand';
import type { HiddenObjectTarget } from '@ds/core';

/** Bu klasördeki şehir resimleri ve film TofyGo'nun çizimidir. Başka marka onları göstermez, kendi sahnesini kullanır. */
export const drawnHere = brand.id === 'tofygo';

/** Yer ve boy sahnenin sol üst köşesinden, 0 ile 1 arası ölçülür. */
const at = (text: string, x: number, y: number, width: number, height: number): HiddenObjectTarget => ({ id: text, text, x, y, width, height });

/** Markanın kendi İstanbul sahnesi ve içinde aranacaklar. Yeni markanın taslak sahnesi (`pnpm marka:ciz`) hep aynı yapıları çizer. */
export const hunt = {
  scene: 'istanbul',
  alt: drawnHere ? 'A ferry by the sea. A tea stand.' : scenes.istanbul.alt,
  objects: drawnHere
    ? [at('teapot', 0.045, 0.68, 0.065, 0.14), at('sun', 0.585, 0.075, 0.112, 0.185), at('chair', 0.22, 0.85, 0.075, 0.12), at('boat', 0.31, 0.32, 0.47, 0.38)]
    : [at('clock', 0.453, 0.275, 0.053, 0.094), at('sun', 0.626, 0.137, 0.094, 0.167), at('door', 0.46, 0.572, 0.038, 0.117), at('roof', 0.42, 0.072, 0.119, 0.15)],
} as const;
