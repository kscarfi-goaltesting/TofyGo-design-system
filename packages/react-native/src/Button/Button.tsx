import { use, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { commonTexts, FormContext, letterWidth, useGroupSize, useMessages, type ButtonProps as CoreButtonProps } from '@ds/core';
import { Spinner } from '../Spinner/Spinner.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAdultOnly, useDanger } from '../internal/adult-only.ts';
import { useFitItem } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { InkContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { usePill } from '../internal/pill.ts';
import { PressBox } from '../internal/press.tsx';
import { useWholeWords } from '../internal/whole-words.ts';
import { ButtonIcon } from './ButtonIcon.tsx';
import { buttonColors } from './colors.ts';
import { swapped } from './swap.ts';

export interface ButtonProps extends CoreButtonProps, NativeProps {}

export function Button({ children, onPress, variant = 'primary', size: own, shape, icon, iconPosition = 'start', loading, loadingLabel, moment, disabled: off, fullWidth, accessibilityLabel, submit, testID, style, ref }: ButtonProps) {
  const disabled = useDisabled(off);
  const size = useGroupSize(own);
  const form = use(FormContext);
  // Formun kaydı sürüyorsa buton da bekler.
  const busy = loading ?? (submit && form?.saving);
  useAdultOnly('xs', size === 'xs');
  useDanger(variant === 'danger', icon);
  const messages = useMessages(commonTexts);
  const t = useTokens();
  const fitItem = useFitItem();
  const key = size ?? 'default';
  const main = variant === 'primary' || variant === 'accent';
  const colors = disabled ? { ...t.button.disabled, pressed: t.button.disabled.fill } : buttonColors(t, variant);
  const line = variant === 'quiet' && !disabled ? t.lineWidth.control : 0;
  const height = t.button.height[key];
  // Sürerken okunacak söz butonun boyuna sığmayacak kadar satıra bölünüyorsa yeri baştan ayrılır.
  const [tall, setTall] = useState(0);
  const measure = (words: number) => setTall(words + 2 * t.button.paddingBlock[key] > height ? words : 0);
  const { radius, room } = usePill(shape, height, t.button.radius[key]);
  const padding = t.button.padding[key] + room - line;
  // Yan yana sıkışan butonda kelime ortadan bölünmez, yazı küçülür.
  const { type, onTextLayout } = useWholeWords(children, t.button.type[key], letterWidth);
  const label = [type, styles.label, { color: colors.text }];
  return (
    <PressBox
      ref={ref}
      testID={testID}
      onPress={() => {
        onPress?.();
        if (submit) form?.submit();
      }}
      inactive={disabled || busy}
      moment={moment ?? (main ? 'press' : 'tap')}
      pressedFill={colors.pressed}
      radius={radius}
      line={line}
      touch={{ width: height, height }}
      aria-label={accessibilityLabel ?? (busy ? (loadingLabel ?? messages.loading) : undefined)}
      aria-busy={busy}
      style={[
        styles.box,
        {
          minWidth: height,
          minHeight: height,
          paddingHorizontal: padding,
          paddingVertical: t.button.paddingBlock[key] - line,
          borderWidth: line,
          borderColor: t.button.quiet.border,
          backgroundColor: colors.fill,
        },
        fitItem,
        fullWidth && styles.full,
        style,
      ]}
    >
      {(presses) => {
        const glyph = icon && <ButtonIcon icon={icon} presses={presses} />;
        return (
          <InkContext value={colors.text}>
            {/* Sürerken yazı yerinde kalır, genişlik değişmez. Sürerken okunacak yazının yeri de baştan ayrılır. */}
            <Animated.View style={[styles.content, styles.within, { gap: t.button.gap, minHeight: loadingLabel ? tall : 0 }, swapped(t, !busy)]} aria-hidden={busy && !!loadingLabel}>
              {iconPosition === 'start' && glyph}
              {/* Yanında ikon varken bölünen yazı ortaya toplanmaz, ikonun yanından başlar. */}
              <Text style={[label, !icon && styles.alone]} onTextLayout={onTextLayout}>
                {children}
              </Text>
              {iconPosition === 'end' && glyph}
            </Animated.View>
            {loadingLabel && (
              <View style={[styles.content, styles.within, styles.reserve, { gap: t.button.gap }]} aria-hidden>
                <View style={{ width: t.spinner.size.sm }} />
                <Text style={label}>{loadingLabel}</Text>
              </View>
            )}
            {(busy || loadingLabel) && (
              <Animated.View
                onLayout={(event) => measure(event.nativeEvent.layout.height)}
                style={[styles.content, styles.over, { gap: t.button.gap, paddingHorizontal: padding }, swapped(t, !!busy)]}
                aria-hidden
              >
                <View style={{ width: t.spinner.size.sm }}>{busy && <Spinner size="sm" delayed={false} label="" tone="inherit" />}</View>
                {loadingLabel && <Text style={label}>{loadingLabel}</Text>}
              </Animated.View>
            )}
          </InkContext>
        );
      }}
    </PressBox>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', justifyContent: 'center', maxWidth: '100%' },
  full: { width: '100%' },
  content: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  // `over` bu sınırı almaz: Yoga `100%`ü iç boşluk çıkmış genişlikten ölçer, kenarlara dayanan katman sola kayar.
  within: { maxWidth: '100%' },
  // Üstü ve altı yazılmaz: ortada durur, boyu içindeki söz kadardır ve ölçülür.
  over: { position: 'absolute', left: 0, right: 0 },
  reserve: { height: 0, overflow: 'hidden' },
  label: { flexShrink: 1 },
  alone: { textAlign: 'center' },
});
