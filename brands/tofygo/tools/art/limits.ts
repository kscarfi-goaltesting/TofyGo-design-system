/** Küçültülmüş çizimin sınırları. Üretici de testler de bunları okur. */
import type { Family } from './kit.ts';

/** Özgün ile küçültülmüşün üstünde karşılaştırıldığı renk. `sources.json` içindeki ölçümler bununla alındı. */
export const compareGround = '#B596E9';

/**
 * Çizim özgününden ne kadar farklı olabilir? Karşılaştırmada en uzun kenarı `Drawing.compareSize` pikseldir.
 * - `lost`: rengi bir piksel çevrede bulunamayan pikseller. Kayan kenar ya da silinen ayrıntı demektir.
 * - `mean`: kanal başına ortalama fark, 0-255.
 */
export const appearanceLimits: Readonly<Record<Family, { readonly lost: number; readonly mean: number }>> = {
  logo: { lost: 0, mean: 0.05 },
  lockup: { lost: 0.0002, mean: 0.5 },
  stamp: { lost: 0.0005, mean: 0.8 },
  'printed-stamp': { lost: 0.002, mean: 1.2 },
  scene: { lost: 0.0002, mean: 0.8 },
  'city-view': { lost: 0.0015, mean: 1.6 },
  word: { lost: 0.0002, mean: 0.4 },
  neighbour: { lost: 0.0002, mean: 0.5 },
  pose: { lost: 0.0002, mean: 0.5 },
  pattern: { lost: 0, mean: 0.05 },
  arrow: { lost: 0, mean: 0.05 },
};

/** SVG dosyası en çok kaç bayt? Sıkıştırılmamış hâlidir; ağ üzerinden bunun yarısından azı gider. */
export const byteLimits: Readonly<Record<Family, number>> = {
  logo: 3_500,
  lockup: 9_000,
  stamp: 18_000,
  'printed-stamp': 19_000,
  scene: 125_000,
  'city-view': 55_000,
  word: 6_000,
  neighbour: 13_000,
  // En ağırı İstanbul: simidin susamları tek tek çizilidir.
  pose: 22_000,
  pattern: 16_000,
  arrow: 600,
};
