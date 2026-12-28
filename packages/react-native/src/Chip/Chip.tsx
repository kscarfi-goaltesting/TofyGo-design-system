import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { ChipTexts, useControllableState, useMessages, type ChipProps as CoreChipProps } from '@ds/core';
import { CheckIcon, CloseIcon } from '@ds/icons';
import type { Tokens } from '@ds/tokens/native';
import { Icon } from '../Icon/Icon.tsx';
import { TokensContext, useTokens } from '../AppProvider/context.ts';
import { useFitItem } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { InkContext } from '../internal/ink.ts';
import { Mark } from '../internal/Mark.tsx';
import { transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox, pressedState } from '../internal/press.tsx';
import { StateLayer } from '../internal/StateLayer.tsx';
import { fromTokens } from '../internal/styles.ts';
import { TriggerProvider, useTrigger } from '../internal/trigger.tsx';

export interface ChipProps extends CoreChipProps, NativeProps {}

/** Kaldırma butonunun odak halkası dairenin içinde çizilir: dışında dursa yazının son harfini örter. */
const ringInside = fromTokens((t): Tokens => ({ ...t, offset: { ...t.offset, focus: -t.lineWidth.focus } }));

/** Seçilen ya da basılan çip butondur. Kaldırma butonu hep ayrı bir butondur, iç içe buton olmaz. */
export function Chip({ children, selected, defaultSelected = false, onChange, onPress, onRemove, icon, size = 'md', disabled: off, testID, style, ref }: ChipProps) {
  const disabled = useDisabled(off);
  const t = useTokens();
  const token = t.chip;
  const messages = useMessages(ChipTexts);
  const fitItem = useFitItem();
  const trigger = useTrigger();
  const [chosen, setOn] = useControllableState({ value: selected, defaultValue: defaultSelected, onChange });
  const selectable = selected !== undefined || defaultSelected || onChange !== undefined;
  const pressable = selectable || onPress !== undefined || trigger !== null;
  const split = pressable && onRemove !== undefined;
  const on = selectable && chosen;

  const height = token.height[size];
  const radius = Math.min(token.radius, height / 2);
  const line = pressable ? t.lineWidth.control : 0;
  const start = icon || selectable ? token.paddingIcon[size] : token.padding[size];
  const end = onRemove ? token.paddingRemove[size] : token.padding[size];
  const ink = disabled ? token.text.disabled : pressable ? token.text.default : token.text.plain;
  const pressedFill = pressable ? (on ? token.fill.selectedPressed : token.fill.pressed) : token.fill.plainPressed;
  // İkonsuz çipte işaretin yeri baştan ayrılır; yazı o zamana kadar ortada durur, işaret gelince yana kayar.
  const waiting = selectable && !icon ? (end - start - t.size.icon.sm - token.gap) / 2 : 0;

  const box = {
    minHeight: height,
    gap: token.gap,
    // Kaldırma butonunun üstünde, altında ve sonunda aynı boşluk kalır: çip kendi boyunu aşmaz.
    paddingVertical: split ? 0 : onRemove ? end : token.paddingBlock - line,
    paddingStart: split ? 0 : start - line,
    paddingEnd: end - line,
    borderWidth: line,
    borderColor: disabled || !pressable ? 'transparent' : token.border.default,
    borderRadius: radius,
    backgroundColor: disabled ? token.fill.disabled : pressable ? token.fill.default : token.fill.plain,
  };
  // 48 px'lik dokunma alanı çipten taşıyorsa yerini çip kendi ayırır: yanındaki öğeye hep dizinin boşluğu kadar uzak kalır.
  const room = {
    marginVertical: pressable || onRemove ? Math.max(0, (t.size.touch - height) / 2) : 0,
    marginEnd: onRemove ? Math.max(0, (t.size.touch - token.removeSize) / 2 - end) : 0,
  };
  const press = () => {
    if (selectable) setOn(!chosen);
    onPress?.();
  };
  const state = selectable && <StateLayer under visible={on && !disabled} fill={token.fill.selected} border={token.border.selected} line={line} radius={radius} boxLine={line} />;
  const content = (
    <>
      {(icon || selectable) && (
        <View style={styles.slot}>
          {icon && (
            <Animated.View style={[{ opacity: on ? t.opacity.hidden : 1 }, transition(t.motion.fade, 'opacity')]}>
              <Icon icon={icon} tone="inherit" />
            </Animated.View>
          )}
          {selectable && (
            <View style={icon && StyleSheet.absoluteFill}>
              <Mark icon={CheckIcon} visible={on} tone={disabled ? 'inherit' : 'primary'} />
            </View>
          )}
        </View>
      )}
      <Animated.View style={[styles.label, { transform: [{ translateX: on ? 0 : waiting }] }, transition(t.motion.state, 'transform')]}>
        <Text style={[token.type[size], { color: ink }]}>{children}</Text>
      </Animated.View>
    </>
  );

  if (pressable && !split)
    return (
      <PressBox ref={ref} testID={testID} onPress={press} inactive={disabled} moment={selectable ? 'select' : 'tap'} pressedFill={pressedFill} radius={radius} line={line} touch={{ height }} {...pressedState(selectable ? on : undefined)} style={[fitItem, styles.chip, box, room, style]}>
        <InkContext value={ink}>
          {state}
          {content}
        </InkContext>
      </PressBox>
    );
  return (
    <View ref={ref} testID={testID} style={[fitItem, styles.chip, box, room, style]}>
      <InkContext value={ink}>
        {state}
        {split ? (
          <PressBox
            onPress={press}
            inactive={disabled}
            moment={selectable ? 'select' : 'tap'}
            pressedFill={pressedFill}
            radius={radius - line}
            touch={{ height: height - 2 * line }}
            {...pressedState(selectable ? on : undefined)}
            style={[styles.main, { minHeight: height - 2 * line, gap: token.gap, paddingVertical: token.paddingBlock - line, paddingStart: start - line }]}
          >
            {content}
          </PressBox>
        ) : (
          content
        )}
        {onRemove && (
          // Çip bir Popover'ı açıyorsa kaldırma butonu onu açmaz.
          <TriggerProvider value={null}>
            <TokensContext value={ringInside(t)}>
              <PressBox
                onPress={onRemove}
                inactive={disabled}
                pressedFill={pressedFill}
                radius={Math.min(t.radius.tag, token.removeSize / 2)}
                touch={{ width: token.removeSize, height: token.removeSize }}
                aria-label={messages.remove([children].flat().join(''))}
                style={[styles.remove, { width: token.removeSize, height: token.removeSize }]}
              >
                <Icon icon={CloseIcon} tone="inherit" />
              </PressBox>
            </TokensContext>
          </TriggerProvider>
        )}
      </InkContext>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: { flexDirection: 'row', alignItems: 'center', maxWidth: '100%' },
  slot: { alignItems: 'center', justifyContent: 'center' },
  label: { flexShrink: 1 },
  main: { flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  remove: { alignItems: 'center', justifyContent: 'center' },
});
