import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { IconData } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { Mark } from './Mark.tsx';
import { transition } from './motion.ts';

export interface IconSwapProps {
  icon: IconData;
  /** Yerine gelen ikon. */
  next: IconData;
  swapped: boolean;
}

/** Aynı yerde duran iki ikon: biri silinirken öteki yerine oturur. Yer baştan ayrılır, yanındaki yazı kaymaz. */
export function IconSwap({ icon, next, swapped }: IconSwapProps) {
  const t = useTokens();
  return (
    <View>
      <Animated.View style={[{ opacity: swapped ? t.opacity.hidden : 1 }, transition(t.motion.fade, 'opacity')]}>
        <Icon icon={icon} tone="inherit" />
      </Animated.View>
      <View style={StyleSheet.absoluteFill}>
        <Mark icon={next} visible={swapped} />
      </View>
    </View>
  );
}
