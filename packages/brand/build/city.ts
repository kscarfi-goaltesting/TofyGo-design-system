// Yalın şehir çizimleri: markanın renkleri, köşesi ve şehrin adından çıkan bir sıra. Aynı ad hep aynı şehri verir.

export interface Look {
  prefix: string;
  /** Token adı → `#rrggbb`, açık temada */
  color: (id: string) => string;
  /** Köşe basamağı → piksel */
  radius: (step: number) => number;
}
export interface Place {
  ground?: string;
  time?: unknown;
  focusX?: unknown;
}

const width = 3200;
const height = 1800;
/** Yapıların bastığı yer */
const horizon = 1240;
const n = (value: number): number => Math.round(value);

function random(name: string): () => number {
  let state = 2166136261;
  for (const letter of name) state = Math.imul(state ^ letter.charCodeAt(0), 16777619);
  return () => {
    state = Math.imul(state ^ (state >>> 15), 2246822507);
    state = Math.imul(state ^ (state >>> 13), 3266489909);
    return ((state ^= state >>> 16) >>> 0) / 2 ** 32;
  };
}

const rect = (x: number, y: number, w: number, h: number, fill: string, r = 0): string => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}"${r ? ` rx="${n(r)}"` : ''}/>`;

/** Üstü yuvarlak ya da düz, altı hep düz duran yapı. */
const block = (x: number, w: number, h: number, fill: string, r: number): string => {
  const [top, round] = [horizon - h, Math.min(r, w / 2)];
  return `<path fill="${fill}" d="M${n(x)} ${horizon}V${n(top + round)}${round ? `a${n(round)} ${n(round)} 0 0 1 ${n(round)} ${n(-round)}` : ''}h${n(w - 2 * round)}${round ? `a${n(round)} ${n(round)} 0 0 1 ${n(round)} ${n(round)}` : ''}V${horizon}z"/>`;
};

function windows(x: number, w: number, h: number, fill: string, r: number, next: () => number): string {
  const [size, step] = [52, 104];
  const columns = Math.max(1, Math.floor((w - 60) / step));
  const left = x + (w - (columns * step - (step - size))) / 2;
  let cells = '';
  for (let row = 0; row < Math.floor((h - 150) / 130); row += 1) for (let column = 0; column < columns; column += 1) if (next() > 0.28) cells += rect(left + column * step, horizon - h + 110 + row * 130, size, 68, fill, r);
  return cells;
}

/** Şehri ayıran yapı: kule, kubbe, basamak ya da köprü. */
function landmark(kind: number, x: number, colors: { body: string; roof: string; light: string }, soft: boolean): string {
  const r = soft ? 28 : 0;
  if (kind === 0) return `<path fill="${colors.roof}" d="M${n(x - 190)} ${horizon - 840}L${n(x)} ${horizon - 1110}L${n(x + 190)} ${horizon - 840}z"/>${rect(x - 150, horizon - 850, 300, 850, colors.body)}<circle cx="${n(x)}" cy="${horizon - 660}" r="84" fill="${colors.light}"/>${rect(x - 60, horizon - 210, 120, 210, colors.light, soft ? 60 : 0)}`;
  if (kind === 1) return `${rect(x - 16, horizon - 960, 32, 200, colors.roof)}<path fill="${colors.roof}" d="M${n(x - 330)} ${horizon - 460}a330 330 0 0 1 660 0z"/>${rect(x - 380, horizon - 470, 760, 470, colors.body, r)}${[-250, -85, 80].map((dx) => rect(x + dx, horizon - 300, 170 / 1.4, 300, colors.light, soft ? 60 : 0)).join('')}`;
  if (kind === 2) return [0, 1, 2, 3].map((level) => rect(x - 400 + level * 100, horizon - 230 * (level + 1), 800 - level * 200, 240, level % 2 ? colors.roof : colors.body, r)).join('') + rect(x - 45, horizon - 1050, 90, 140, colors.light, soft ? 45 : 0);
  return `${rect(x - 560, horizon - 760, 130, 760, colors.body, r)}${rect(x + 430, horizon - 760, 130, 760, colors.body, r)}<path fill="none" stroke="${colors.roof}" stroke-width="40" d="M${n(x - 900)} ${horizon - 250}Q${n(x - 700)} ${horizon - 700} ${n(x - 495)} ${horizon - 700}Q${n(x)} ${horizon - 120} ${n(x + 495)} ${horizon - 700}Q${n(x + 700)} ${horizon - 700} ${n(x + 900)} ${horizon - 250}"/>${rect(x - 1000, horizon - 260, 2000, 70, colors.light)}`;
}

function drawing(name: string, place: Place, { color, radius }: Look): { body: string; focus: number } {
  const next = random(name);
  const ground = place.ground ?? 'record';
  const night = place.time === 'evening' || ground === 'finale';
  const [sky, far] = [color(`tone.${ground}.surface`), color(`tone.${ground}.emblem`)];
  const [ink, brand, soft, accent, paper] = [color('ref.ink.700'), color('ref.brand.500'), color('ref.soft.400'), color('ref.accent.400'), color('ref.record.100')];
  const r = radius(5) * 5;
  const focus = (typeof place.focusX === 'number' ? place.focusX : 0.5) * width;
  const parts = [rect(0, 0, width, height, sky)];
  const sun = focus > width / 2 ? focus - 620 : focus + 620;
  parts.push(`<circle cx="${n(sun)}" cy="${n(280 + next() * 160)}" r="150" fill="${night || ground === 'record' ? accent : paper}"/>`);
  if (night) for (let index = 0; index < 26; index += 1) parts.push(`<circle cx="${n(next() * width)}" cy="${n(next() * 700)}" r="${n(6 + next() * 8)}" fill="${paper}"/>`);
  for (let x = -120; x < width; ) {
    const w = 220 + next() * 260;
    parts.push(block(x, w + 8, 260 + next() * 420, far, r));
    x += w;
  }
  const faces = [brand, paper, soft, accent].filter((fill) => fill !== sky && fill !== far);
  for (let [x, index] = [-60, 0]; x < width; index += 1) {
    const [w, h] = [260 + next() * 200, 300 + next() * 420];
    const fill = faces[index % faces.length]!;
    if (Math.abs(x + w / 2 - focus) > 330) parts.push(block(x, w - 26, h, fill, r), windows(x, w - 26, h, fill === ink || fill === brand ? accent : ink, r ? 16 : 0, next));
    x += w;
  }
  parts.push(landmark(Math.floor(next() * 4), focus, { body: ink === sky ? brand : ink, roof: faces[0]!, light: accent === sky ? paper : accent }, r > 40));
  const street = ink === sky ? color('ref.ink.900') : ink;
  parts.push(rect(0, horizon, width, height - horizon, street));
  for (let row = 0; row < 4; row += 1) for (let x = -next() * 500; x < width; x += 420 + next() * 260) parts.push(rect(x, horizon + 110 + row * 130, 150 + next() * 130, 22, row % 2 ? brand : soft, r ? 11 : 0));
  return { body: parts.join(''), focus };
}

/** Komutun çizdiği dosyanın işareti. Çizer dosyayı değiştirince gider; pakete girmez. */
export const draftMark = '<!-- Taslak çizim: pnpm marka:ciz -->\n';

export const svgFile = (viewBox: string, body: string): string => `${draftMark}<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${body}</svg>\n`;

/** Geniş sahne. */
export const sceneSvg = (name: string, place: Place, look: Look): string => svgFile(`0 0 ${width} ${height}`, drawing(name, place, look).body);

/** Şehir penceresine giren dik kesit. */
export function citySvg(name: string, place: Place, look: Look): string {
  const { body, focus } = drawing(name, place, look);
  const across = 1532;
  return svgFile(`${n(Math.max(0, Math.min(width - across, focus - across / 2)))} 0 ${across} ${height}`, body);
}

/** Çizilen damganın köşesi, 800 birimlik karede. */
const stampCorner = (radius: Look['radius']): number => Math.min(388, radius(10) * 6);

/** Damganın dış çizgisi, `0 0 400 400` içinde: boş yerin kesik çizgisi ve mürekkep halkası bunu izler. */
export function stampOutline(radius: Look['radius']): string {
  const [edge, far, r] = [6, 394, Math.min(194, stampCorner(radius) / 2)];
  const turn = (x: number, y: number): string => (r ? `A${r} ${r} 0 0 1 ${x} ${y}` : '');
  return `M${edge + r} ${edge}H${far - r}${turn(far, edge + r)}V${far - r}${turn(far - r, far)}H${edge + r}${turn(edge, far - r)}V${edge + r}${turn(edge + r, edge)}Z`;
}

/** Damga: köşesi markanın ölçeğinden, içi şehrin ortası. Basılmış hâlinde mürekkep yer yer tutmaz. */
export function stampSvg(name: string, place: Place, look: Look, printed = false): string {
  const { body, focus } = drawing(name, place, look);
  const corner = stampCorner(look.radius);
  const id = `${look.prefix}-${printed ? 'printed-stamp' : 'stamp'}-${name}`;
  const [ink, paper] = [look.color('ref.ink.700'), look.color('ref.record.100')];
  const next = random(`${name} baskı`);
  const gaps = printed ? Array.from({ length: 90 }, () => `M${n(20 + next() * 760)} ${n(20 + next() * 760)}h${n(2 + next() * 8)}`).join('') : '';
  return svgFile(
    '0 0 800 800',
    `<defs><clipPath id="${id}">${rect(68, 68, 664, 664, '#000', corner * 0.85)}</clipPath></defs>${rect(12, 12, 776, 776, ink, corner)}${rect(42, 42, 716, 716, paper, corner * 0.92)}<g clip-path="url(#${id})"><g transform="translate(68 68) scale(${(664 / height).toFixed(4)}) translate(${n(-Math.max(0, Math.min(width - height, focus - height / 2)))} 0)">${body}</g></g>${gaps && `<path d="${gaps}" fill="none" stroke="${paper}" stroke-width="5" stroke-linecap="round"/>`}`,
  );
}
