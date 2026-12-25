import { StyleSheet } from 'react-native';
import { commonTexts, useGroupSize, useMessages, type IconButtonProps as CoreIconButtonProps } from '@ds/core';
import { ButtonIcon } from '../Button/ButtonIcon.tsx';
import { buttonColors } from '../Button/colors.ts';
import { Spinner } from '../Spinner/Spinner.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { useDisabled } from '../internal/disabled.ts';
import { InkContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { usePill } from '../internal/pill.ts';
import { PressBox, pressedState } from '../internal/press.tsx';

export interface IconButtonProps extends CoreIconButtonProps, NativeProps {}

export function IconButton({ icon, label, onPress, variant = 'quiet', size: own, shape, selected, selectedIcon, playing, loading, moment = 'tap', disabled: off, testID, style, ref }: IconButtonProps) {
  const disabled = useDisabled(off);
  const size = useGroupSize(own);
  useAdultOnly('xs', size === 'xs');
  useAdultOnly('danger', variant === 'danger');
  const messages = useMessages(commonTexts);
  const t = useTokens();
  const key = size ?? 'default';
  const quiet = variant === 'quiet';
  const colors = buttonColors(t, variant);
  const side = t.button.height[key];
  const { radius } = usePill(shape, side, t.button.radius[key]);
  const ink = disabled ? t.icon.disabled : quiet ? (selected ? t.icon.primary : t.icon.default) : colors.text;
  return (
    <PressBox
      ref={ref}
      testID={testID}
      onPress={onPress}
      inactive={disabled || loading}
      moment={moment}
      pressedFill={colors.pressed}
      radius={radius}
      touch={{ width: side, height: side }}
      aria-label={loading ? `${label}, ${messages.loading}` : label}
      aria-busy={loading}
      {...pressedState(selected)}
      style={[styles.box, { width: side, height: side, backgroundColor: disabled && !quiet ? t.button.disabled.fill : colors.fill }, style]}
    >
      {(presses) => (
        <InkContext value={ink}>
          {loading ? <Spinner size="sm" delayed={false} label="" tone="inherit" /> : <ButtonIcon icon={(selected && selectedIcon) || icon} playing={playing} presses={presses} />}
        </InkContext>
      )}
    </PressBox>
  );
}

const styles = StyleSheet.create({ box: { alignItems: 'center', justifyContent: 'center' } });
