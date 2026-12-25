import { use } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { letterWidth, useControllableState, useGroupSize, type ToggleButtonProps as CoreToggleButtonProps } from '@ds/core';
import { CheckIcon } from '@ds/icons';
import { useTokens } from '../AppProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { useFitItem } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { IconSwap } from '../internal/icon-swap.tsx';
import { InkContext } from '../internal/ink.ts';
import { transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { usePill } from '../internal/pill.ts';
import { cornersOf, JointContext, PressBox, pressedState } from '../internal/press.tsx';
import { useWholeWords } from '../internal/whole-words.ts';

export interface ToggleButtonProps extends CoreToggleButtonProps, NativeProps {}

/** Ölçüsü ve kapalı görünüşü Button'ınkidir. */
export function ToggleButton({ children, icon, selectedIcon = CheckIcon, selected, defaultSelected = false, onChange, size: own, shape, disabled: off, fullWidth, accessibilityLabel, testID, style, ref }: ToggleButtonProps) {
  const disabled = useDisabled(off);
  const size = useGroupSize(own);
  useAdultOnly('xs', size === 'xs');
  const t = useTokens();
  const fitItem = useFitItem();
  const joint = use(JointContext);
  const [on, setOn] = useControllableState({ value: selected, defaultValue: defaultSelected, onChange });
  const key = size ?? 'default';
  const lit = on && !disabled;
  const { quiet } = t.button;
  const colors = disabled ? { ...t.button.disabled, pressed: t.button.disabled.fill } : { fill: 'transparent', ...(on ? { pressed: t.toggleButton.pressed, text: t.toggleButton.text } : quiet) };
  // Açılınca kenarın yerini dolu zemin alır.
  const line = on || disabled ? 0 : t.lineWidth.control;
  const height = t.button.height[key];
  const { radius, room } = usePill(shape, height, t.button.radius[key]);
  const { type, onTextLayout } = useWholeWords(children, t.button.type[key], letterWidth);
  return (
    <PressBox
      ref={ref}
      testID={testID}
      onPress={() => setOn(!on)}
      inactive={disabled}
      moment="select"
      pressedFill={colors.pressed}
      radius={radius}
      line={line}
      touch={{ width: height, height }}
      aria-label={accessibilityLabel}
      {...pressedState(on)}
      style={[
        styles.box,
        {
          minWidth: height,
          minHeight: height,
          paddingHorizontal: t.button.padding[key] + room - line,
          paddingVertical: t.button.paddingBlock[key] - line,
          borderWidth: line,
          borderColor: quiet.border,
          backgroundColor: colors.fill,
        },
        fitItem,
        fullWidth && styles.full,
        style,
      ]}
    >
      <Animated.View style={[styles.state, cornersOf(radius, joint), { backgroundColor: t.toggleButton.fill, opacity: lit ? 1 : t.opacity.hidden }, transition(t.motion.state, 'opacity')]} />
      <InkContext value={colors.text}>
        <View style={[styles.content, { gap: t.button.gap }]}>
          <IconSwap icon={icon} next={selectedIcon} swapped={on} />
          <Text style={[type, styles.label, { color: colors.text }]} onTextLayout={onTextLayout}>
            {children}
          </Text>
        </View>
      </InkContext>
    </PressBox>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', justifyContent: 'center', maxWidth: '100%' },
  full: { width: '100%' },
  // Basılı ton açık zeminin de üstünde kalır.
  state: { ...StyleSheet.absoluteFill, zIndex: -1, pointerEvents: 'none' },
  content: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', maxWidth: '100%' },
  // İkon hep vardır: bölünen yazı ortaya toplanmaz, ikonun yanından başlar.
  label: { flexShrink: 1 },
});
