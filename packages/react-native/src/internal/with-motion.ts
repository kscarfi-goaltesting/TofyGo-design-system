import { Easing, withTiming } from 'react-native-reanimated';
import type { Motion } from '@ds/tokens/native';

/** Değeri arayüz iş parçacığında tutulan parçanın geçişi: süresi ve eğrisi token'dan gelir. */
export const withMotion = (to: number, { duration, easing }: Motion) => {
  'worklet';
  return withTiming(to, { duration, easing: Easing.bezier(...easing) });
};
