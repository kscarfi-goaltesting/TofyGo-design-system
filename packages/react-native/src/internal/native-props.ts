import type { Ref } from 'react';
import type { HostInstance, StyleProp, ViewStyle } from 'react-native';

/** Yalnızca native: her bileşenin dış kutusuna verilebilenler. */
export interface NativeProps<Style = ViewStyle, Target = HostInstance> {
  /** Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. */
  style?: StyleProp<Style>;
  /** Kök öğeye ulaşır: odak vermek, ölçmek. */
  ref?: Ref<Target> | undefined;
}
