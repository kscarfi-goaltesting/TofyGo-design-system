import { Children, useEffect, useRef } from 'react';
import { AccessibilityInfo, Platform, StyleSheet, Text, View } from 'react-native';
import type { VisuallyHiddenProps as CoreVisuallyHiddenProps } from '@tofygo/core';
import type { NativeProps } from '../internal/native-props.ts';

export interface VisuallyHiddenProps extends CoreVisuallyHiddenProps, NativeProps {}

export function VisuallyHidden({ children, live = 'off', testID, style, ref }: VisuallyHiddenProps) {
  const parts = Children.toArray(children).filter((part) => part !== '');
  const words = parts.filter((part) => typeof part === 'string' || typeof part === 'number').join('');
  const shown = useRef(false);

  // Android canlı bölgenin değişen yazısını kendisi okur. iOS'ta karşılığı yoktur, yazı oradan söylenir.
  // İlk çizimde susar: o yazıyı okuyucu zaten sırası gelince okur.
  useEffect(() => {
    if (Platform.OS === 'ios' && live !== 'off' && shown.current && words) AccessibilityInfo.announceForAccessibilityWithOptions(words, { queue: live === 'polite' });
    shown.current = true;
  }, [words, live]);

  // Düz yazı `Text` ister, hazır parça (örneğin Heading) kendi rolüyle kalsın diye `View` içinde durur.
  const Box = words || parts.length === 0 ? Text : View;
  return (
    <Box ref={ref} testID={testID} aria-live={live} style={[styles.hidden, style]}>
      {children}
    </Box>
  );
}

// `opacity: 0` olsaydı iOS'ta okuyucu da atlardı. Eksi kenar boşluğu verilseydi Android ekran dışında sayardı.
const styles = StyleSheet.create({ hidden: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', color: 'transparent' } });
