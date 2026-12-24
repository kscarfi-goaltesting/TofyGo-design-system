import { StyleSheet } from 'react-native';
import type { ControlSize } from '@tofygo/core';
import type { IconData } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { InkContext } from './ink.ts';
import { PressBox } from './press.tsx';

export interface FieldActionProps {
  icon: IconData;
  label: string;
  onPress: () => void;
  /** Kutunun boyu. Buton kutunun içine eşit payla oturur. */
  size: Exclude<ControlSize, 'xl'>;
  /** `step` zemini hep görünen buton: azalt ve artır. */
  look?: 'quiet' | 'step' | undefined;
  /** Kutunun hangi ucunda duruyor? */
  at?: 'start' | 'end' | undefined;
  inactive?: boolean | undefined;
}

/** Alanın içindeki küçük buton. Boyunu, köşesini ve yerini kutudan alır; iki köşe eşmerkezlidir. */
export function FieldAction({ icon, label, onPress, size, look = 'quiet', at = 'end', inactive }: FieldActionProps) {
  const t = useTokens();
  const { quiet, step, disabled } = t.fieldAction;
  const edge = t.lineWidth.control + t.fieldAction.inset[size];
  const side = t.field.height[size] - edge * 2;
  const pull = edge - t.field.padding[size];
  const fill = look === 'quiet' ? 'transparent' : inactive ? disabled.fill : step.fill;
  return (
    <PressBox
      onPress={onPress}
      inactive={inactive}
      aria-label={label}
      pressedFill={look === 'quiet' ? quiet.pressed : step.pressed}
      radius={t.field.radius[size] - edge}
      touch={{ width: side, height: side }}
      style={[styles.box, { width: side, height: side, backgroundColor: fill }, at === 'start' ? { marginStart: pull } : { marginEnd: pull }]}
    >
      <InkContext value={inactive ? disabled.icon : look === 'quiet' ? quiet.icon : step.icon}>
        <Icon icon={icon} tone="inherit" />
      </InkContext>
    </PressBox>
  );
}

const styles = StyleSheet.create({ box: { alignItems: 'center', justifyContent: 'center' } });
