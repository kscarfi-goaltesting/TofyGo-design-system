/**
 * Küçültülmüş çizim özgününden ne kadar farklı olabilir ve paket ne kadar ağır olabilir.
 * Üretici de testler de bu sınırları okur.
 */
import type { Family } from './brand.ts'

/**
 * Karşılaştırmada çizimin en uzun kenarı `Drawing.compareSize` pikseldir.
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
}
