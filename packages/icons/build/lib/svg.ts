// İkon verisinden SVG dosyası yazar: düz ve canlı.
import { iconEasings, motionFor } from '../../src/motion.ts';
import type { IconData, IconMotionEasing, IconMotionKeyframe, IconMotionProperty } from '../../src/types.ts';

// Tek başına açılan dosya token okuyamaz. İki renk markanın ikon dosyalarındaki değerlerdir.
const ink = '#8350DA';
const nightTrain = '#3A2462';

const num = (n: number) => String(Math.round(n * 1000) / 1000);

const pathTag = (p: IconData['paths'][number]) =>
  `<path${p.tone === 'ink' ? ` fill="${ink}"` : ''}${p.evenOdd ? ' fill-rule="evenodd"' : ''} d="${p.d}"/>`;

const open = (icon: IconData) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${icon.grid} ${icon.grid}" fill="currentColor">`;

export const staticSvg = (icon: IconData): string => `${open(icon)}${icon.paths.map(pathTag).join('')}</svg>\n`;

const unitOf = (p: IconMotionProperty) => (p === 'rotate' ? 'deg' : p.startsWith('translate') ? 'px' : '');

const frameValue = (p: IconMotionProperty, v: number) =>
  p === 'opacity' ? `opacity:${num(v)}` : `transform:${p}(${num(v)}${unitOf(p)})`;

/** Hareketin ardından gelen dinlenme. Üç tur 5 saniyeyi geçmez, sonra ikon durur (WCAG 2.2.2). */
const rest = 1000;
const rounds = 3;

/**
 * Canlı SVG: betiksiz, yalnızca CSS. Her iz kendi <g> öğesindedir; aynı parçanın dönmesi ve boyutu birbirini ezmez.
 * Durum değiştiren hareket (son karesi ilk karesinden farklı) gidip geri gelir.
 */
export function liveSvg(icon: IconData): string | undefined {
  const motion = motionFor(icon);
  if (!motion) return undefined;
  const rules: string[] = [];
  let id = 0;

  const wrap = (part: string, inner: string): string =>
    (motion.parts[part] ?? []).reduceRight((content, track) => {
      const name = `m${id++}`;
      const first = track.keyframes[0]!.value;
      const returns = part === 'all' && track.keyframes.at(-1)!.value % 360 !== first % 360 && first === 0;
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
      const curve = `cubic-bezier(${iconEasings[track.easing satisfies IconMotionEasing].join(',')})`;
      rules.push(
        `@keyframes ${name}{${body}}`,
        `.${name}{animation:${name} ${num(total)}ms ${curve} ${rounds} both` +
          (track.property === 'opacity' ? '}' : `;transform-origin:${num(track.origin[0])}px ${num(track.origin[1])}px}`),
      );
      return `<g class="${name}">${content}</g>`;
    }, inner);

  const drawn = icon.paths.map((p) => (p.part ? wrap(p.part, pathTag(p)) : pathTag(p))).join('');
  const all = wrap('all', drawn);
  return (
    `${open(icon)}<style>svg:root{color:${nightTrain}}${rules.join('')}` +
    `@media (prefers-reduced-motion:reduce){g{animation:none!important}}</style>${all}</svg>\n`
  );
}
