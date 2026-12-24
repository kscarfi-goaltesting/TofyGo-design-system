import { useEffect } from 'react';
import { Easing, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import type { SoundLevel } from '@tofygo/core';
import type { Motion } from '@tofygo/tokens/native';

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Ses yüksekliğini arayüz iş parçacığında izlenen bir değere çevirir. */
export function useLevel(level: SoundLevel, { duration, easing }: Motion): SharedValue<number> {
  const shown = useSharedValue(clamp(typeof level === 'number' ? level : level.get()));
  const curve = easing.join();
  useEffect(() => {
    const [x1, y1, x2, y2] = curve.split(',').map(Number) as [number, number, number, number];
    const show = (value: number) => {
      shown.set(withTiming(clamp(value), { duration, easing: Easing.bezier(x1, y1, x2, y2) }));
    };
    if (typeof level === 'number') return show(level);
    show(level.get());
    return level.subscribe(() => show(level.get()));
  }, [level, shown, duration, curve]);
  return shown;
}
