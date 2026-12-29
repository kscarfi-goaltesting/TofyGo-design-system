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
  // Arkasından açma oku geliyorsa iki ikonun arasında yalnızca dokunma boşluğu kalır: buton ikon kadar yaklaşır, dokunma alanı yazıya doğru uzar.
  const middle = at === 'middle';
  const box = middle ? t.size.icon.sm : side;
  const margin = { start: { marginStart: pull }, middle: { marginEnd: t.offset.touch - t.field.gap }, end: { marginEnd: pull } }[at];
  const fill = look === 'quiet' || inactive ? 'transparent' : step.fill;
  return (
    <PressBox
      onPress={onPress}
      inactive={inactive}
      aria-label={label}
      pressedFill={look === 'quiet' ? quiet.pressed : step.pressed}
      radius={middle ? box / 2 : radius - edge}
      touch={{ width: box, height: side, backward: middle }}
      style={[styles.box, { width: box, height: side, backgroundColor: fill }, margin]}
    >
      <InkContext value={inactive ? disabled.icon : look === 'quiet' ? quiet.icon : step.icon}>
        <Icon icon={icon} tone="inherit" />
      </InkContext>
    </PressBox>
  );
}

const styles = StyleSheet.create({ box: { alignItems: 'center', justifyContent: 'center' } });
