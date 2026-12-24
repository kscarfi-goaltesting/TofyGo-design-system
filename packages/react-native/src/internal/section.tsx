import { useState, type ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { ChevronDownIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Text } from '../Text/Text.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { animate, fade, transition } from './motion.ts';

/** Kapalıyken aşağıyı, açıkken yukarıyı gösteren ok: Accordion ve Collapsible. */
export function SectionArrow({ isOpen }: { isOpen: boolean }) {
  const t = useTokens();
  return (
    <Animated.View style={[{ transform: [{ rotate: isOpen ? '180deg' : '0deg' }] }, transition(t.motion.open, 'transform')]}>
      <Icon icon={ChevronDownIcon} tone="inherit" />
    </Animated.View>
  );
}

/** Bölümün içeriği. Yükseklik canlanmaz, içerik belirir; ekranla birlikte açık gelen bölüm belirmez. */
export function SectionBody({ isOpen, label, style, children }: { isOpen: boolean; label: string; style?: StyleProp<ViewStyle>; children: ReactNode }) {
  const t = useTokens();
  const [last, setLast] = useState({ isOpen, moved: false });
  if (last.isOpen !== isOpen) setLast({ isOpen, moved: true });
  if (!isOpen) return null;
  return (
    <Animated.View role="group" aria-label={label} style={[style, last.moved && animate([fade, t.motion.fade])]}>
      {typeof children === 'string' ? <Text>{children}</Text> : children}
    </Animated.View>
  );
}
