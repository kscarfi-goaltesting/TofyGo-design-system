import { Children } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { VisuallyHiddenProps as CoreVisuallyHiddenProps } from '@tofygo/core';
import { useLiveRegion } from '../internal/announce.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface VisuallyHiddenProps extends CoreVisuallyHiddenProps, NativeProps {}

export function VisuallyHidden({ children, live = 'off', testID, style, ref }: VisuallyHiddenProps) {
  const parts = Children.toArray(children).filter((part) => part !== '');
  const words = parts.filter((part) => typeof part === 'string' || typeof part === 'number').join('');
  const region = useLiveRegion(words, live);

  // Düz yazı `Text` ister, hazır parça (örneğin Heading) kendi rolüyle kalsın diye `View` içinde durur.
  const Box = words || parts.length === 0 ? Text : View;
  return (
    <Box ref={ref} testID={testID} {...region} style={[styles.hidden, style]}>
      {children}
    </Box>
  );
}

// `opacity: 0` olsaydı iOS'ta okuyucu da atlardı. Eksi kenar boşluğu verilseydi Android ekran dışında sayardı.
const styles = StyleSheet.create({ hidden: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', color: 'transparent' } });
