import { useEffect, type RefObject } from 'react';

export const speeds = [
  { value: '1', label: 'Gerçek hız' },
  { value: '0.25', label: '¼' },
  { value: '0.1', label: '1/10' },
];

/** Kaptaki bütün hareketleri yavaşlatır. Sonradan başlayanlar da yakalanır. */
export function useSlowMotion(box: RefObject<HTMLElement | null>, speed: number): void {
  useEffect(() => {
    let frame = 0;
    const apply = () => {
      for (const animation of document.getAnimations()) {
        const target = (animation.effect as KeyframeEffect | null)?.target;
        if (target && box.current?.contains(target) && animation.playbackRate !== speed) animation.updatePlaybackRate(speed);
      }
      // eslint-disable-next-line tofygo/motion-properties -- Döngü bir şeyi oynatmaz, yeni başlayan hareketleri yavaşlatır.
      if (speed !== 1) frame = requestAnimationFrame(apply);
    };
    apply();
    return () => cancelAnimationFrame(frame);
  }, [box, speed]);
}
