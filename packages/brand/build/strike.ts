// Görüntü nerede vurur? Marka sesini ve eğrisini kendi seçer; vuruş anı ortaktır, ses ona göre kesilir.
import { readFileSync } from 'node:fs';
import { ms } from '../../tokens/build/duration.ts';
import type { MomentName } from '../src/names.ts';
import type { Brand } from './read.ts';

type Curve = readonly [x1: number, y1: number, x2: number, y2: number];

/** Eğri hedefe ilk kez nerede değer (0-1)? Sekerek oturan eğri erken, yavaşlayarak duran eğri geç değer. Yolun binde beşi kala değmiş sayılır. */
export function touchOf([x1, y1, x2, y2]: Curve): number {
  const at = (t: number, a: number, b: number): number => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3;
  for (let t = 0; t < 1; t += 0.001) if (at(t, y1, y2) >= 0.995) return +at(t, x1, x2).toFixed(3);
  return 1;
}

/** Markanın yerine oturma eğrisi sürenin neresinde değer? Eğri henüz yazılmadıysa 1: eksik değeri derleme ayrıca söyler. */
export function settleTouchOf(brand: Brand): number {
  if (!brand.has('tokens/motion.json')) return 1;
  const { ref } = JSON.parse(readFileSync(brand.path('tokens/motion.json'), 'utf8')) as { ref: { easing?: { settle?: { $value?: Curve } } } };
  const curve = ref.easing?.settle?.$value;
  return curve ? touchOf(curve) : 1;
}

/** Görüntünün vurduğu anlar, an istendikten sonra (ms). `touch`: markanın yerine oturma eğrisinin hedefe değdiği yer. */
export function strikesOf(touch: number): Partial<Record<MomentName, number[]>> {
  const skill = [ms('beat.skill')];
  const toggle = [Math.round(ms('motion.toggle') * touch)];
  return {
    // Amblem basar, ilk harf ve son harf yerine değer.
    'app-open': [ms('beat.launch'), ms('beat.launch-word'), ms('beat.launch-end')],
    // İşaret, cevabın renginden sonra belirir.
    correct: [ms('delay.answer')],
    // Halka hemen, işaret ondan sonra gelir; ikisi de yerine oturunca vurur.
    'object-found': [ms('motion.place') * touch, ms('delay.answer') + ms('motion.check') * touch].map(Math.round),
    // Topuz karşı uca varır.
    'switch-on': toggle,
    'switch-off': toggle,
    // Damla sayaca değer: ikon hareketinin yolunda, beşte ikisinde.
    ink: [Math.round(ms('motion.icon') * 0.4)],
    'skill-reading': skill,
    'skill-listening': skill,
    'skill-speaking': skill,
    'skill-writing': skill,
    // Damga ya da çakılan el; şehirde damga, kalkış ve yere basış.
    'task-done': [ms('beat.task')],
    'city-done': [ms('beat.city'), ms('beat.city-rise'), ms('beat.city-land')],
  };
}
