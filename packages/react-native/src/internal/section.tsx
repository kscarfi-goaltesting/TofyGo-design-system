import { createContext, use, useState, type ReactNode } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { FormContext } from '@ds/core';
import { ChevronDownIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Text } from '../Text/Text.tsx';
import { useTokens } from '../AppProvider/context.ts';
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

/** Parçanın içinde durduğu kapalı bölümleri açar: formun hata bulduğu alan saklı kalmaz. Açılan olduysa `true` döner. */
export const OpenSectionContext = createContext<(() => boolean) | null>(null);

interface SectionBodyProps {
  isOpen: boolean;
  onOpen: () => void;
  label: string;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}

/**
 * Bölümün içeriği. Yükseklik canlanmaz, içerik belirir; ekranla birlikte açık gelen bölüm belirmez.
 * Açılıp kapanan bölümde yazılan yerinde kalır. Formun içindeki bölüm baştan kurulur: hiç açılmamış alan da formla gider.
 */
export function SectionBody({ isOpen, onOpen, label, style, children }: SectionBodyProps) {
  const t = useTokens();
  const inForm = use(FormContext) !== null;
  const around = use(OpenSectionContext);
  const [last, setLast] = useState({ isOpen, moved: false });
  if (last.isOpen !== isOpen) setLast({ isOpen, moved: true });
  if (!isOpen && !last.moved && !inForm) return null;
  const open = () => {
    const opened = around?.() ?? false;
    if (!isOpen) onOpen();
    return opened || !isOpen;
  };
  return (
    <OpenSectionContext value={open}>
      <Animated.View role="group" aria-label={label} style={[style, isOpen ? last.moved && animate([fade, t.motion.fade]) : styles.closed]}>
        {typeof children === 'string' ? <Text>{children}</Text> : children}
      </Animated.View>
    </OpenSectionContext>
  );
}

const styles = StyleSheet.create({ closed: { display: 'none' } });
