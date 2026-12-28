import type { Clock } from '@ds/core';
import { impactAsync, performAndroidHapticsAsync, selectionAsync, type AndroidHaptics, type ImpactFeedbackStyle } from 'expo-haptics';
import { AppState, Platform } from 'react-native';
import type { Beat } from '../data.ts';

/** Yeni vuruşlar eski Android'de hata verir. Yerlerine ağırlığı en yakın olan eskisi geçer. */
const since: Readonly<Record<string, readonly [api: number, instead: string]>> = {
  'toggle-on': [34, 'clock-tick'],
  'toggle-off': [34, 'clock-tick'],
  'segment-tick': [34, 'clock-tick'],
  'segment-frequent-tick': [34, 'clock-tick'],
  'drag-start': [34, 'long-press'],
  confirm: [30, 'virtual-key'],
  'gesture-start': [30, 'virtual-key'],
  'gesture-end': [30, 'context-click'],
  'keyboard-press': [27, 'virtual-key'],
  'keyboard-release': [27, 'clock-tick'],
  'text-handle-move': [27, 'clock-tick'],
  'virtual-key-release': [27, 'clock-tick'],
};
/** Bu Android sürümünün tanıdığı vuruş. */
export const knownTo = (api: number, effect: string): string => {
  const [from, instead] = since[effect] ?? [0, effect];
  return api < from ? instead : effect;
};

/** iPad'in titreşim motoru yoktur. Android'de motorun olup olmadığı sorulamaz; yoksa istek boşa gider. */
export const canFeel = (): boolean => Platform.OS === 'android' || (Platform.OS === 'ios' && !Platform.isPad);

const away = () => AppState.currentState === 'background';
const hit = (how: string): void => {
  // Uygulamadan çıkıldıysa kalan vuruşlar cepte hissedilmez.
  if (away()) return;
  const done =
    Platform.OS === 'android'
      ? performAndroidHapticsAsync(knownTo(Number(Platform.Version), how) as AndroidHaptics)
      : how === 'selection'
        ? selectionAsync()
        : impactAsync(how as ImpactFeedbackStyle);
  // Cihaz titreyemiyorsa an sessiz geçer.
  done.catch(() => {});
};

/** Vuruşların yeri anın başından sayılır, biri gecikse de sonraki kaymaz. İlk vuruş 0 ms'deyse dokunuşla aynı çağrıda gelir. */
export function feel(beats: readonly Beat<string>[], clock: Clock): (() => void) | undefined {
  if (away()) return undefined;
  const timers = beats.map(([at, how]) => (at > 0 ? clock.setTimeout(() => hit(how), at) : hit(how)));
  return () => timers.forEach((timer) => timer !== undefined && clock.clearTimeout(timer));
}
