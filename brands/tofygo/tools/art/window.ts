/** Parçalardan kurulan pati penceresi. Belgelerdeki şehir çizimleri bununla kurulur. */
import { readFileSync } from 'node:fs';
import { svgUri } from '../../../../packages/brand/build/canvas.ts';
import { cityViewBox, emblemShape, emblemWindow, segmentTransform } from '../../../../packages/brand/src/index.ts';
import { brand } from './kit.ts';

type Toe = (typeof emblemShape.segments)[number];

export const toeEllipse = (toe: Toe, scale = 1, more = 0, attributes = ''): string =>
  `<ellipse cx="${toe.cx}" cy="${toe.cy}" rx="${toe.rx * scale + more}" ry="${toe.ry * scale + more}" transform="${segmentTransform(toe)}"${attributes}/>`;

/** Kutusu kitteki hazır pencereninkidir: pati kadar geniş, üstte 16 birim pay. */
export function windowSvg(cities: readonly [string, string, string, string]): string {
  const toes = emblemShape.segments.map((toe, i) => {
    const { x, y, width, height } = cityViewBox(toe);
    const view = svgUri(readFileSync(brand.path('pictures/city-view', `${cities[i]}.svg`), 'utf8'));
    return `<clipPath id="toe-${i}">${toeEllipse(toe, emblemWindow.segmentScale)}</clipPath>${toeEllipse(toe, emblemWindow.segmentScale, emblemWindow.frame, ' fill="#3A2462"')}
<g clip-path="url(#toe-${i})"><image href="${view}" x="${x}" y="${y}" width="${width}" height="${height}"/></g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -16 480 404"><path d="${emblemShape.base}" fill="#8350DA"/>${toes.join('')}</svg>`;
}
