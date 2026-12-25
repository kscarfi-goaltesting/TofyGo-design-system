// Pati izinin çizimi. Biçimi markanın dosyasından gelir: brands/tofygo/emblem/emblem.json.
import { emblemShape, segmentTransform } from '@ds/brand';

/** Bir parmak. Sıra değişmez: reading, listening, speaking, writing. */
export function segmentMarkup(index: number, attributes = ''): string {
  const segment = emblemShape.segments[index]!;
  const turn = segmentTransform(segment);
  const all = `${turn ? ` transform="${turn}"` : ''}${attributes}/>`;
  return segment.d ? `<path d="${segment.d}"${all}` : `<ellipse cx="${segment.cx}" cy="${segment.cy}" rx="${segment.rx}" ry="${segment.ry}"${all}`;
}
export const baseMarkup = (attributes = '') => (emblemShape.base ? `<path d="${emblemShape.base}"${attributes}/>` : '');
/** İzin tamamı. Rengi verilmezse yazının rengini alır. */
export const emblemMarkup = (attributes = '') => emblemShape.segments.map((_, index) => segmentMarkup(index, attributes)).join('') + baseMarkup(attributes);
export const emblemFile = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${emblemShape.viewBox}" fill="currentColor">${emblemMarkup()}</svg>`;
