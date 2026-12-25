import type { CSSProperties } from 'react';
import { getTokens } from '@ds/tokens/native';
import { expect } from 'vitest';

const { motion, scale } = getTokens();

/** Token'daki eğri, tarayıcının yazdığı biçimde. */
export function easeOf(element: Element, name: 'lift' | 'press' | 'settle'): string {
  return new KeyframeEffect(null, null, { easing: getComputedStyle(element).getPropertyValue(`--ds-ease-${name}`).trim() }).getTiming().easing!;
}

/** Hareketin denendiği eğriler: markanınkiler ve başka bir markanınkiler. Stile elle yazılmış eğri ikincisini izlemez. */
export const curveSets: [name: string, style: CSSProperties][] = [
  ['markanın eğrileriyle', {}],
  ['başka bir markanın eğrileriyle', { '--ds-ease-lift': 'linear', '--ds-ease-press': 'cubic-bezier(0, 0, 0.2, 1)', '--ds-ease-settle': 'cubic-bezier(0.8, -0.6, 0.6, 1)' } as CSSProperties],
];

/** Parçanın basışı, tek hareket olarak: kalkar, basar, oturur, `duration` dolana kadar durur. Her bölümün eğrisi kendi karesindedir. */
export const segmentFrames = (segment: Element, duration: number): Keyframe[] => [
  { offset: 0, transform: 'scale(1)', easing: easeOf(segment, 'lift') },
  { offset: motion.emblemPress.delay / duration, transform: `scale(${scale.lifted})`, easing: easeOf(segment, 'press') },
  { offset: motion.emblemSettle.delay / duration, transform: `scale(${scale.pressed})`, easing: easeOf(segment, 'settle') },
  { offset: (motion.emblemSettle.delay + motion.emblemSettle.duration) / duration, transform: 'scale(1)' },
  { offset: 1, transform: 'scale(1)' },
];

/** Bütün hareketleri `time` anında durdurulmuş öğenin görünen dönüşümü. */
function seenAt(element: Element, time: number): DOMMatrix {
  const animations = element.getAnimations();
  expect(animations).not.toEqual([]);
  for (const animation of animations) {
    animation.pause();
    animation.currentTime = time;
  }
  return new DOMMatrix(getComputedStyle(element).transform);
}

/** Öğede üst üste binen hareketler her an tek hareket gibi görünür: `frames`. `times` gecikmeden sonra sayılır. */
export function expectSameMotion(element: Element, frames: Keyframe[], timing: KeyframeEffectOptions, times: number[]) {
  const single = document.body.appendChild(document.createElement('div'));
  single.animate(frames, { fill: 'both', ...timing });
  for (const time of times) {
    const at = Number(timing.delay ?? 0) + time;
    const [seen, expected] = [seenAt(element, at), seenAt(single, at)];
    for (const part of ['a', 'b', 'c', 'd', 'e', 'f'] as const) expect(seen[part], `${time} ms, ${part}`).toBeCloseTo(expected[part], 2);
  }
  single.remove();
}
