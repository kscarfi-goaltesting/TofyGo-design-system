import { View } from 'react-native';
import type { DividerProps as CoreDividerProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface DividerProps extends CoreDividerProps, NativeProps {}

/** Süs olduğu için ekran okuyucudan gizlidir. Bölümün değiştiğini başlık söyler. */
export function Divider({ orientation = 'horizontal', testID, style, ref }: DividerProps) {
  const { thickness, radius, fill } = useTokens().divider;
  return (
    <View
      ref={ref}
      testID={testID}
      aria-hidden
      // Öbür yönde boyu yoktur: ortalanmış bir dizide de uçtan uca uzanır.
      style={[{ alignSelf: 'stretch', borderRadius: radius, backgroundColor: fill }, orientation === 'vertical' ? { width: thickness } : { height: thickness }, style]}
    />
  );
}
