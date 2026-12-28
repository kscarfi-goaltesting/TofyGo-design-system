/** Kitteki SVG'yi marka klasörüne girecek biçime getirir: gereksiz bilgi atılır, uzun yollar sadeleştirilir. */
import { optimize } from 'svgo';
import { brand, type Crop, type Drawing } from './kit.ts';
import { parsePath, simplifyPath, type Subpath } from './simplify.ts';

/** Bundan kısa yollar oldukları gibi kalır. */
const longPath = 1500;

const round = (value: number, digits = 3): number => Number(value.toFixed(digits));

export interface PreparedSvg {
  readonly svg: string;
  readonly segmentsBefore: number;
  readonly segmentsAfter: number;
}

/** Çizimden görünecek kutu; kırpılmıyorsa yoktur. */
function cropOf(source: string, { crop, trim }: Drawing): Crop | undefined {
  if (trim === undefined) return crop;
  const [x, y, width, height] = viewBoxOf(source) as [number, number, number, number];
  const aside = (trim * width) / height;
  return { x: x + aside, y: y + trim, width: width - 2 * aside, height: height - 2 * trim };
}

export function prepareSvg(source: string, drawing: Drawing): PreparedSvg {
  let svg = source
    .replace(/<\?xml[^>]*\?>\s*/, '')
    .replace(/<title>[^<]*<\/title>/, '')
    .trim();
  if (drawing.part === 'icon') svg = iconOnly(svg);
  const box = viewBoxOf(svg);
  const crop = cropOf(svg, drawing);
  const attributes = svg.slice(0, svg.indexOf('>') + 1);
  svg = svg.replace(attributes, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(' ')}">`);
  svg = prefixIds(svg, drawing);

  let before = 0;
  let after = 0;
  if (drawing.simplify !== undefined) {
    const { tolerance, grid } = drawing.simplify;
    // Kök ölçekteki çizimde ızgara, görünen kutuyla birlikte büyür; iç içe çizimde yol kendi ölçeğini taşır.
    const nested = drawing.family === 'stamp' || drawing.family === 'printed-stamp';
    svg = svg.replace(/<path([^>]*?) d="([^"]+)"([^>]*?)\/>/g, (whole, left: string, d: string, right: string) => {
      // Yaylı ya da göreli yol elle yazılmıştır (logonun harfleri); ona dokunulmaz.
      if (d.length < longPath || parsePath(d) === null) return whole;
      const scaled = scalePath(d, grid);
      const wanted = crop === undefined ? scaled : cropPath(scaled, crop, grid);
      if (wanted === null) return '';
      const result = simplifyPath(wanted, { tolerance: tolerance * grid, precision: 0 });
      if (result === null) throw new Error(`${drawing.family}/${drawing.name}: yol okunamadı.`);
      before += result.before;
      after += result.after;
      const scale = nested && grid !== 1 ? ` transform="scale(${round(1 / grid)})"` : '';
      return `<path${left}${scale} d="${result.d}"${right}/>`;
    });
    if (!nested) {
      const target = crop ?? { x: box[0], y: box[1], width: box[2], height: box[3] };
      const frame = [target.x, target.y, target.width, target.height].map((v) => round(v * grid));
      svg = svg
        .replace(/viewBox="[^"]*"/, `viewBox="${frame.join(' ')}"`)
        .replace(/<rect width="([\d.]+)" height="([\d.]+)"/, () =>
          crop === undefined
            ? `<rect width="${frame[2]}" height="${frame[3]}"`
            : `<rect x="${frame[0]}" y="${frame[1]}" width="${frame[2]}" height="${frame[3]}"`,
        );
      if (grid !== 1) {
        svg = svg.replace(/stroke-width="([\d.]+)"/g, (_, width: string) => `stroke-width="${round(Number(width) * grid)}"`);
      }
    }
  }
  return { svg: minify(svg), segmentsBefore: before, segmentsAfter: after };
}

/** Karşılaştırmanın özgün tarafı: yollara dokunmadan yalnızca aynı parça ya da aynı kutu alınır. */
export function referenceSvg(source: string, drawing: Drawing): string {
  const svg = source.replace(/<\?xml[^>]*\?>\s*/, '').trim();
  if (drawing.part === 'icon') return iconOnly(svg).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
  const crop = cropOf(svg, drawing);
  if (crop === undefined) return svg;
  return svg.replace(/viewBox="[^"]*"/, `viewBox="${crop.x} ${crop.y} ${crop.width} ${crop.height}"`);
}

/** Çizimin en-boy oranı. */
export function aspectRatio(svg: string): number {
  const [, , width, height] = viewBoxOf(svg);
  return width / height;
}

function minify(svg: string): string {
  return optimize(svg, {
    multipass: true,
    plugins: [
      {
        name: 'preset-default',
        params: {
          overrides: {
            // Kimlikler önekli kalır: aynı sayfada iki damga birbirinin kırpma yolunu kullanmasın.
            cleanupIds: { minify: false },
            // Uzun yolları `simplify.ts` yazdı; kısa yollar elle yazıldığı gibi kalır.
            convertPathData: false,
            mergePaths: false,
            convertShapeToPath: false,
          },
        },
      },
    ],
  }).data;
}

function viewBoxOf(svg: string): [number, number, number, number] {
  const values = /viewBox="([^"]+)"/.exec(svg)?.[1]?.split(/[\s,]+/).map(Number);
  if (values === undefined || values.length !== 4) throw new Error('SVG içinde viewBox yok.');
  return values as [number, number, number, number];
}

/** İkonlu logodan yalnızca uygulama simgesini alır: mor kare ve içindeki yüz. */
function iconOnly(svg: string): string {
  const square = /<rect x="0" y="0" width="([\d.]+)" height="[\d.]+" rx="[\d.]+" fill="#8350DA"\/>/.exec(svg);
  if (square === null) throw new Error('İkonlu logoda simgenin karesi bulunamadı.');
  const face = svg.indexOf('<g', square.index);
  const end = svg.indexOf('</g>', face) + 4;
  const size = square[1] as string;
  return `<svg viewBox="0 0 ${size} ${size}">${square[0]}${svg.slice(face, end)}</svg>`;
}

function prefixIds(svg: string, drawing: Drawing): string {
  const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((match) => match[1] as string);
  // Uzun ad önce: "d-rio" değişirken "d-rioc" bozulmasın.
  ids.sort((a, b) => b.length - a.length);
  let result = svg;
  ids.forEach((id, i) => {
    const next = `${brand.json.prefix}-${drawing.family}-${drawing.name}-${i}`;
    result = result.replaceAll(` id="${id}"`, ` id="${next}"`).replaceAll(`url(#${id})`, `url(#${next})`);
  });
  return result;
}

function scalePath(d: string, grid: number): string {
  if (grid === 1) return d;
  return d.replace(/-?(?:\d+\.?\d*|\.\d+)/g, (value) => String(round(Number(value) * grid)));
}

/** Kutunun tamamen dışında kalan alt yolları atar. Kutuya değen her parça olduğu gibi kalır. */
function cropPath(d: string, crop: { x: number; y: number; width: number; height: number }, grid: number): string | null {
  const paths = parsePath(d);
  if (paths === null) throw new Error('Kırpılacak yol okunamadı.');
  const margin = 8;
  const left = (crop.x - margin) * grid;
  const right = (crop.x + crop.width + margin) * grid;
  const top = (crop.y - margin) * grid;
  const bottom = (crop.y + crop.height + margin) * grid;
  const inside = paths.filter((path) => {
    const xs: number[] = [path.start.x];
    const ys: number[] = [path.start.y];
    for (const segment of path.segments) {
      const points = segment.kind === 'curve' ? [segment.c1, segment.c2, segment.to] : [segment.to];
      for (const p of points) {
        xs.push(p.x);
        ys.push(p.y);
      }
    }
    const range = (values: readonly number[]): [number, number] =>
      values.reduce<[number, number]>(([low, high], v) => [Math.min(low, v), Math.max(high, v)], [Infinity, -Infinity]);
    const [x0, x1] = range(xs);
    const [y0, y1] = range(ys);
    return x1 >= left && x0 <= right && y1 >= top && y0 <= bottom;
  });
  return inside.length === 0 ? null : absolutePath(inside);
}

const absolutePath = (paths: readonly Subpath[]): string =>
  paths
    .map((path) => {
      const parts = path.segments.map((segment) =>
        segment.kind === 'curve'
          ? `C${segment.c1.x} ${segment.c1.y} ${segment.c2.x} ${segment.c2.y} ${segment.to.x} ${segment.to.y}`
          : `L${segment.to.x} ${segment.to.y}`,
      );
      return `M${path.start.x} ${path.start.y}${parts.join('')}${path.closed ? 'Z' : ''}`;
    })
    .join('');
