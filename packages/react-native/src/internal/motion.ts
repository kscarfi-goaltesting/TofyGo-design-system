import type { ViewStyle } from 'react-native';
import { cubicBezier, type CSSAnimationKeyframes, type CSSAnimationProperties, type CSSTransitionProperties } from 'react-native-reanimated';
import type { Bezier, Motion } from '@ds/tokens/native';

/**
 * Native hareket web'dekiyle aynı kurallarla yazılır: durum değişince `transition`, ekrana girince `animate`.
 * İkisi de Reanimated'in CSS motorunda, arayüz iş parçacığında çalışır; JavaScript meşgulken takılmaz.
 */
const curves = new Map<string, ReturnType<typeof cubicBezier>>();
export const curve = (easing: Bezier): ReturnType<typeof cubicBezier> => {
  const key = easing.join();
  const known = curves.get(key) ?? cubicBezier(...easing);
  curves.set(key, known);
  return known;
};

type Animatable = 'transform' | 'opacity';

/** Durum geçişi: `transition(t.motion.fade, 'opacity')`. Yalnızca `transform` ve `opacity`. */
export const transition = (motion: Motion, property: Animatable, delay = 0): CSSTransitionProperties => ({
  transitionProperty: property,
  transitionDuration: motion.duration,
  transitionTimingFunction: curve(motion.easing),
  transitionDelay: motion.duration === 0 ? 0 : motion.delay + delay,
});

/** Aynı öğede iki geçiş: `transitions([t.motion.check, 'transform'], [t.motion.fade, 'opacity'])`. */
export const transitions = (...list: [motion: Motion, property: Animatable, delay?: number][]): CSSTransitionProperties => ({
  transitionProperty: list.map(([, property]) => property),
  transitionDuration: list.map(([motion]) => motion.duration),
  transitionTimingFunction: list.map(([motion]) => curve(motion.easing)),
  transitionDelay: list.map(([motion, , delay = 0]) => (motion.duration === 0 ? 0 : motion.delay + delay)),
});

export type Keyframes = CSSAnimationKeyframes<ViewStyle>;
/** İki ucu olan yol: öğenin geldiği ve döndüğü yer, bir de kendi yeri. */
export type Path = Record<'away' | 'home', NonNullable<ViewStyle['transform']>>;

/** Ekrana giriş: `animate([rise(t.offset.enter), t.motion.open], [fade, t.motion.fade])`. Süresi 0 olan parça oynamaz, son hâlinde durur. */
export function animate(...list: [frames: Keyframes, motion: Motion, options?: { delay?: number; loop?: boolean }][]): CSSAnimationProperties {
  const playing = list.filter(([, motion]) => motion.duration > 0);
  if (playing.length === 0) return { animationName: 'none' };
  return {
    animationName: playing.map(([frames]) => frames),
    animationDuration: playing.map(([, motion]) => motion.duration),
    animationTimingFunction: playing.map(([, motion]) => curve(motion.easing)),
    animationDelay: playing.map(([, motion, options]) => motion.delay + (options?.delay ?? 0)),
    animationIterationCount: playing.map(([, , options]) => (options?.loop ? 'infinite' : 1)),
    animationFillMode: playing.map(() => 'both' as const),
  } as CSSAnimationProperties;
}

/** Ortak gelişler. Adları `internal/base.css` ile aynıdır. */
export const fade: Keyframes = { from: { opacity: 0 }, to: { opacity: 1 } };
export const fadeOut: Keyframes = { from: { opacity: 1 }, to: { opacity: 0 } };
export const rise = (offset: number): Keyframes => ({ from: { transform: [{ translateY: offset }] }, to: { transform: [{ translateY: 0 }] } });
export const settleFrom = (scale: number): Keyframes => ({ from: { transform: [{ scale }] }, to: { transform: [{ scale: 1 }] } });
export const slideUp: Keyframes = { from: { transform: [{ translateY: '100%' }] }, to: { transform: [{ translateY: '0%' }] } };
export const slideDown: Keyframes = { from: { transform: [{ translateY: '0%' }] }, to: { transform: [{ translateY: '100%' }] } };
export const travel = ({ away, home }: Path): Keyframes => ({ from: { transform: away }, to: { transform: home } });
export const turn: Keyframes = { from: { transform: [{ rotate: '0deg' }] }, to: { transform: [{ rotate: '360deg' }] } };
