import { StyleSheet } from 'react-native';
import type { ControlSize } from '@ds/core';
import type { IconData } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { InkContext } from './ink.ts';
import { usePill } from './pill.ts';
import { PressBox } from './press.tsx';

export interface FieldActionProps {
  icon: IconData;
  label: string;
  onPress: () => void;
  /** Kutunun boyu. Buton kutunun içine eşit payla oturur. */
  size: Exclude<ControlSize, 'xl'>;
  /** `step` zemini hep görünen buton: azalt ve artır. */
  look?: 'quiet' | 'step' | undefined;
  /** Kutunun hangi ucunda duruyor? `middle`: arkasından bir buton daha geliyor. */
  at?: 'start' | 'middle' | 'end' | undefined;
  inactive?: boolean | undefined;
}

/** Alanın içindeki küçük buton. Boyunu, köşesini ve yerini kutudan alır. */
export function FieldAction({ icon, label, onPress, size, look = 'quiet', at = 'end', inactive }: FieldActionProps) {
  const t = useTokens();
  const { quiet, step, disabled } = t.fieldAction;
  const edge = t.lineWidth.control + t.fieldAction.inset[size];
  const side = t.field.height[size] - edge * 2;
  const { pill, radius, room } = usePill(undefined, t.field.height[size], t.field.radius[size]);
  // Zemini görünen buton kutunun kenarına eşit payla oturur; hapın ucunda hepsi öyledir. Köşeli kutuda sessiz butonun ikonu hizalanır: alt alta duran alanlarda ikonlar aynı çizgidedir.
  const pull = look === 'step' || pill ? edge - t.field.padding[size] - room : (t.size.icon.sm - side) / 2;
  // Arkasından buton geliyorsa 48 px'lik iki dokunma alanının arasında da boşluk kalır.
  const margin = { start: { marginStart: pull }, middle: { marginEnd: t.size.touch - side + t.offset.touch - t.field.gap }, end: { marginEnd: pull } }[at];
  const fill = look === 'quiet' ? 'transparent' : inactive ? disabled.fill : step.fill;
  return (
    <PressBox
      onPress={onPress}
      inactive={inactive}
      aria-label={label}
      pressedFill={look === 'quiet' ? quiet.pressed : step.pressed}
      radius={radius - edge}
      touch={{ width: side, height: side }}
      style={[styles.box, { width: side, height: side, backgroundColor: fill }, margin]}
    >
      <InkContext value={inactive ? disabled.icon : look === 'quiet' ? quiet.icon : step.icon}>
        <Icon icon={icon} tone="inherit" />
      </InkContext>
    </PressBox>
  );
}

const styles = StyleSheet.create({ box: { alignItems: 'center', justifyContent: 'center' } });
