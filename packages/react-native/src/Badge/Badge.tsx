import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useFresh, type BadgeProps as CoreBadgeProps, type BadgeTone, type IconTone } from '@ds/core';
import type { Tokens } from '@ds/tokens/native';
import { Icon } from '../Icon/Icon.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { useFitItem } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import { Lit, useLitTokens } from '../internal/lit.tsx';
import { renew } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface BadgeProps extends CoreBadgeProps, NativeProps {}

/** Bu üç yumuşak zemin her temada ışıklıdır. */
const lit: readonly BadgeTone[] = ['correct', 'not-yet', 'accent'];
/** Yumuşak zeminde ikon durumun rengini taşır; öbür tonlarda yazının rengindedir. */
const iconTones: Partial<Record<BadgeTone, IconTone>> = { primary: 'primary', correct: 'correct', 'not-yet': 'not-yet', danger: 'danger', info: 'info' };

/** Ters zemin resmin ve renkli yüzeyin üstü içindir; hep doludur. */
function colorsOf(t: Tokens, tone: BadgeTone, subtle: boolean): { fill: string; text: string; border?: string } {
  if (tone === 'inverse') return t.badge.strong.inverse;
  const key = tone === 'not-yet' ? 'notYet' : tone;
  return subtle ? t.badge.subtle[key] : t.badge.strong[key];
}

export function Badge({ children, tone = 'neutral', emphasis = 'subtle', icon, size = 'md', testID, style, ref }: BadgeProps) {
  useAdultOnly('danger', tone === 'danger');
  const subtle = emphasis === 'subtle';
  const on = subtle && lit.includes(tone);
  const t = useLitTokens(on);
  const fitItem = useFitItem();
  const { fill, text, border = fill } = colorsOf(t, tone, subtle);
  const line = t.lineWidth.control;
  // Etiket yerinde değişince yeni yazı oturur.
  const [key, fresh] = useFresh(String(children));
  return (
    <View
      ref={ref}
      testID={testID}
      style={[
        fitItem,
        styles.box,
        {
          gap: t.badge.gap,
          minHeight: t.badge.height[size],
          paddingStart: (icon ? t.badge.paddingIcon[size] : t.badge.padding[size]) - line,
          paddingEnd: t.badge.padding[size] - line,
          paddingVertical: t.badge.paddingBlock[size] - line,
          borderWidth: line,
          borderColor: border,
          borderRadius: t.badge.radius,
          backgroundColor: fill,
        },
        style,
      ]}
    >
      <Lit on={on}>
        <InkContext value={text}>{icon && <Icon icon={icon} tone={(subtle && iconTones[tone]) || 'inherit'} />}</InkContext>
      </Lit>
      <Animated.Text key={key} style={[t.badge.type[size], styles.label, { color: text }, fresh && renew(t)]}>
        {children}
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // Dizide daralmaz: kelime ortadan bölünmez, yanındaki başlık yer açar. Kabını yine de aşmaz.
  box: { flexDirection: 'row', flexShrink: 0, alignItems: 'center', maxWidth: '100%' },
  label: { flexShrink: 1 },
});
