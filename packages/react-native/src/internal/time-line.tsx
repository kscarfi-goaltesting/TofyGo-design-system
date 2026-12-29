import { createContext } from 'react';
import { I18nManager, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { Bezier } from '@ds/tokens/native';
import { useApp } from '../AppProvider/context.ts';
import { animate } from './motion.ts';

/** Haberin süresi. */
export interface NoticeTime {
  /** Son başladığı ya da durduğu anda kalan milisaniye. */
  left: number;
  /** Sürenin tamamı. */
  total: number;
  paused: boolean;
}

/** Süreyi haberi gösteren yer bilir, çizgiyi kutu çizer. `null`: haber süresizdir, çizgisi olmaz. */
export const TimeContext = createContext<NoticeTime | null | undefined>(undefined);

/** Hız baştan sona aynıdır. */
const linear: Bezier = [0, 0, 1, 1];

/**
 * Kalan süre: kutunun altında başına doğru kısalan çizgi. Süre durunca çizgi de durur.
 * Yalnızca yetişkin ekranında çizilir: çocuk ekranında geri sayım yoktur, haber sessizce gider.
 */
export function TimeLine({ color, height, radius = 0, time }: { color: string; height: number; radius?: number | undefined; time: NoticeTime | null }) {
  const { audience } = useApp();
  if (audience !== 'adult') return null;
  // Süreyi veren yoksa (belge, görsel test) çizgi dolu durur.
  const { left, total, paused } = time ?? { left: 1, total: 1, paused: true };
  const share = [{ scaleX: left / total }];
  return (
    <View testID="time-line" aria-hidden style={[styles.box, { borderRadius: radius }]}>
      {/* Süre durup yeniden başlayınca hareket kaldığı yerden kurulur. */}
      <Animated.View
        key={`${left} ${paused}`}
        style={[
          styles.fill,
          { height, backgroundColor: color, transformOrigin: I18nManager.isRTL ? 'right' : 'left', transform: share },
          !paused && animate([{ from: { transform: share }, to: { transform: [{ scaleX: 0 }] } }, { duration: left, delay: 0, easing: linear }]),
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, overflow: 'hidden', pointerEvents: 'none' },
  fill: { position: 'absolute', bottom: 0, left: 0, right: 0 },
});
