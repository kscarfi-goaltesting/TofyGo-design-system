// Tarif: yeni bir ikonun çizimi. Parçalar 24'lük ızgarada, bu dosyadaki yardımcılarla kurulur.
import { flatten, subpaths, type Point, type Segment } from './path.ts';
import { parts, rasterize } from './raster.ts';
import { cutBand, orient, stroke } from './shapes.ts';

import type { Emblem } from './emblem.ts';

export { solar } from './base.ts';
export { parsePath as path, transformSegments as transform, place } from './path.ts';
export {
  arcStroke,
  circle,
  cutBand,
  ellipse,
  polygon,
  rect,
  ring,
  squircle,
  stamp,
  stroke,
} from './shapes.ts';

/** Çizginin, boşluğun ve kenar payının ölçüleri. 96'lık ızgarada 8, 6 ve 8 birimdir. */
export const rule = {
  grid: 24,
  padding: 2,
  /** En ince çizgi */
  minStroke: 2,
  /** Temel işaretlerin çizgisi: kapat, artı, eksi */
  mark: 3,
  /** Ayrıntılı ikonun çizgisi */
  line: 2.5,
  /** En dar iç boşluk */
  minGap: 1.5,
} as const;

export interface Layer {
  /** Ayrı canlanacak parçanın adı */
  part?: string;
  /** Eklenen biçimler; üst üste gelenler birleşir */
  add: Segment[] | Segment[][];
  /** Yalnızca bu katmandan çıkarılan biçimler. Eklenenlerin tek kat olduğu yerde durmalı */
  cut?: Segment[] | Segment[][];
  /** Kesikten kalan keskin kenarlar beklenir; denetleyici köşe uyarısı vermez */
  sharp?: boolean;
}

export interface Recipe {
  layers: readonly Layer[];
  /** Bir Solar çiziminden uyarlandıysa kimliği. Lisans dosyasında "uyarlandı" diye anılır */
  basedOn?: string;
}

/** Markaya bakan tarifin aldığı parçalar. */
export interface RecipeBrand {
  /** Markanın amblemi. Dönen dizide önce dört parça, varsa sonra gövde vardır. */
  emblem: Emblem;
  /** Markanın çizdiği ikonun adı verilen parçası, 24'lük ızgarada. Marka çizmediyse `undefined`: tarif kendi biçimini kullanır. */
  drawnPart: (icon: string, part: string) => Segment[] | undefined;
}

/** İşlev verilen tarif her marka için yeniden çizilir. */
export type RecipeSource = Recipe | ((brand: RecipeBrand) => Recipe);

export const defineIcon = (recipe: RecipeSource): RecipeSource => recipe;

export const shapesOf = (s: Segment[] | Segment[][] | undefined): Segment[][] =>
  !s || !s.length ? [] : Array.isArray(s[0]) ? (s as Segment[][]) : [s as Segment[]];

/** Katmanı tek yola çevirir: eklenenler bir yöne, kesilenler ters yöne döner. */
export const layerSegments = (layer: Layer): Segment[] => [
  ...shapesOf(layer.add).flatMap((s) => orient(s, 1)),
  ...shapesOf(layer.cut).flatMap((s) => orient(s, -1)),
];

export interface SlashOptions {
  from?: Point;
  to?: Point;
  width?: number;
  gap?: number;
}

/** Kesikten sonra 2 birimden ince kalan kırıntıları atar. */
const withoutCrumbs = (segments: readonly Segment[]): Segment[] =>
  subpaths(segments)
    .filter((sp) => {
      const [piece] = parts(rasterize([{ evenOdd: false, polygons: flatten(sp) }], 24, 16));
      return piece !== undefined && piece.inscribed >= rule.minStroke * 0.95;
    })
    .flat();

/**
 * "Kapalı" işareti: sol üstten sağ alta kalın bir çizgi, iki yanında boşluk.
 * Alttaki biçim çizgi boyunca kesilir; zemin rengi bilmeye gerek kalmaz.
 * Deliği olan biçimde kullanılmaz: delik kesiğe gelirse kaybolur.
 */
export function slash(
  layers: readonly Layer[],
  { from = [3.75, 3.75], to = [20.25, 20.25], width = rule.line, gap = rule.minGap }: SlashOptions = {},
): Layer[] {
  return [
    ...layers.map(({ part, ...l }) => ({
      ...(part && { part }),
      add: withoutCrumbs(cutBand(layerSegments(l), from, to, width + gap * 2)),
      sharp: true,
    })),
    { part: 'slash', add: stroke([from, to], { width }) },
  ];
}
