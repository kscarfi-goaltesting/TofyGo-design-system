// İkon verisinden SVG dosyası yazar: düz ve canlı.
import { motionFor } from '../../src/motion.ts';
import type { IconData, IconMotionEasing, IconMotionKeyframe, IconMotionProperty } from '../../src/types.ts';

/** Tek başına açılan dosya token okuyamaz: markanın iki ikon rengi ve dört eğrisi dosyaya yazılır. */
export interface Look {
  /** `icon.default`, açık tema */
  color: string;
  /** `icon.reward`, açık tema */
  reward: string;
  easings: Readonly<Record<IconMotionEasing, readonly number[]>>;
}
/** Denetleyici çizimin boyuna bakar, rengine değil. */
export const plainLook: Look = { color: '#000000', reward: '#000000', easings: { lift: [0.3, 0, 0.2, 1], press: [0.6, 0, 1, 0.6], settle: [0.2, 1.4, 0.4, 1], flow: [0.45, 0, 0.2, 1] } };

const num = (n: number) => String(Math.round(n * 1000) / 1000);

const pathTag = (p: IconData['paths'][number], look: Look) =>
  `<path${p.tone ? ` fill="${look[p.tone]}"` : ''}${p.evenOdd ? ' fill-rule="evenodd"' : ''} d="${p.d}"/>`;

const open = (icon: IconData) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${icon.grid} ${icon.grid}" fill="currentColor">`;

/** Dosya tek başına ya da `<img>` içinde açılınca marka rengiyle görünür; sayfaya gömülünce yazının rengini alır. */
const rootColor = (look: Look) => `svg:root{color:${look.color}}`;

export const staticSvg = (icon: IconData, look: Look = plainLook): string =>
  `${open(icon)}<style>${rootColor(look)}</style>${icon.paths.map((p) => pathTag(p, look)).join('')}</svg>\n`;

const unitOf = (p: IconMotionProperty) => (p === 'rotate' ? 'deg' : p.startsWith('translate') ? 'px' : '');

const frameValue = (p: IconMotionProperty, v: number) =>
  p === 'opacity' ? `opacity:${num(v)}` : `transform:${p}(${num(v)}${unitOf(p)})`;

/** Hareketin ardından gelen dinlenme. */
const rest = 1000;
/** Kendiliğinden başlayan hareket 5 saniyeyi geçmez, sonra ikon durur (WCAG 2.2.2). En çok üç tur. */
const roundsIn = (total: number) => Math.min(3, Math.floor(5000 / total));

/** Son kare ikonun düz çizimi mi? Değilse hareket durum değiştiriyordur (aç-kapa oku). */
const endsAtRest = (p: IconMotionProperty, last: number) =>
  p === 'rotate' ? last % 360 === 0 : last === (p.startsWith('translate') ? 0 : 1);

/**
 * Canlı SVG: betiksiz, yalnızca CSS. Her iz kendi <g> öğesindedir; aynı parçanın dönmesi ve boyutu birbirini ezmez.
 * Durum değiştiren hareket gidip geri gelir; dosya her zaman düz çizimle biter.
 */
export function liveSvg(icon: IconData, look: Look = plainLook): string | undefined {
  const motion = motionFor(icon);
  if (!motion) return undefined;
  const rules: string[] = [];
  let id = 0;

  const wrap = (part: string, inner: string): string =>
    (motion.parts[part] ?? []).reduceRight((content, track) => {
      const name = `m${id++}`;
      const returns = !endsAtRest(track.property, track.keyframes.at(-1)!.value);
      const total = returns ? motion.duration * 2 + rest * 1.4 : motion.duration + rest;
      const at = (ms: number) => `${num((ms / total) * 100)}%`;
      const frames: IconMotionKeyframe[] = [...track.keyframes];
      const stops = frames.map((f) => [f.at * motion.duration, f.value] as const);
      if (returns) {
        const hold = motion.duration + rest * 0.4;
        stops.push([hold, frames.at(-1)!.value]);
        for (const f of [...frames].reverse().slice(1)) stops.push([hold + (1 - f.at) * motion.duration, f.value]);
      }
      stops.push([total, stops.at(-1)![1]]);
      const body = stops.map(([ms, v]) => `${at(ms)}{${frameValue(track.property, v)}}`).join('');
      const curve = `cubic-bezier(${look.easings[track.easing].join(',')})`;
      rules.push(
        `@keyframes ${name}{${body}}`,
        `.${name}{animation:${name} ${num(total)}ms ${curve} ${roundsIn(total)} both` +
          (track.property === 'opacity' ? '}' : `;transform-origin:${num(track.origin[0])}px ${num(track.origin[1])}px}`),
      );
      return `<g class="${name}">${content}</g>`;
    }, inner);

  const drawn = icon.paths.map((p) => (p.part ? wrap(p.part, pathTag(p, look)) : pathTag(p, look))).join('');
  const all = wrap('all', drawn);
  return (
    `${open(icon)}<style>${rootColor(look)}${rules.join('')}` +
    `@media (prefers-reduced-motion:reduce){g{animation:none!important}}</style>${all}</svg>\n`
  );
}
