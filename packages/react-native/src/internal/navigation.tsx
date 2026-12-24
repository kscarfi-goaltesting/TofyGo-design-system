import type { Ref } from 'react';
import { StyleSheet, Text, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import type { IconSize, NavigationBarSize } from '@tofygo/core';
import type { IconData } from '@tofygo/icons';
import { overrideColors, type Tokens, type TypeStyle } from '@tofygo/tokens/native';
import { Icon } from '../Icon/Icon.tsx';
import { Indicator } from '../Indicator/Indicator.tsx';
import { Tooltip } from '../Tooltip/Tooltip.tsx';
import { TokensContext, useTofy, useTokens } from '../TofyProvider/context.ts';
import { InkContext } from './ink.ts';
import { animate, curve, fade, type Keyframes, transitions } from './motion.ts';
import { PressBox } from './press.tsx';
import { fromTokens } from './styles.ts';

/** Boy verilmezse kitle belirler: çocuğun ikonu ve dokunma yeri daha büyüktür. */
export function useNavigationSize(size: NavigationBarSize | undefined): NavigationBarSize {
  const { audience } = useTofy();
  return size ?? (audience === 'child' ? 'lg' : 'md');
}

export interface NavigationButtonProps {
  icon: IconData;
  label: string;
  iconSize?: IconSize | undefined;
  onPress?: (() => void) | undefined;
  /** Verilmezse sayfa değil, menünün kendi butonudur. */
  selected?: boolean | undefined;
  notice?: string | undefined;
  /** Kelime görünmez, adı basılı tutunca açılır. */
  collapsed?: boolean | undefined;
  /** Menü az önce genişledi: kelime belirir. */
  entering?: boolean | undefined;
  /** İkon üstte mi (alt çubuk), yanda mı (yan menü)? */
  upright?: boolean | undefined;
  type: TypeStyle;
  height: number;
  /** Üst ve alt pay. */
  inset: number;
  padding: number;
  gap: number;
  ref?: Ref<HostInstance> | undefined;
}

/** Kelime ikonun yanından gelir. */
const slideIn = fromTokens<Keyframes>((t) => ({ from: { transform: [{ translateX: -t.offset.enter }] }, to: { transform: [{ translateX: 0 }] } }));
/** Noktanın çevresindeki boşluk, üstünde durduğu zeminin rengindedir. */
const onFill = fromTokens((t: Tokens) => overrideColors(t, { 'surface.default': t.navigation.fill }));
const onPillow = fromTokens((t: Tokens) => overrideColors(t, { 'surface.default': t.navigation.pillow }));

/** Bırakılan yastık yerinde silinir, küçülmez: yatay menüde kenarı kelimenin üstünden geçerdi. */
const leave = (t: Tokens) => ({ ...transitions([t.motion.fade, 'transform'], [t.motion.fade, 'opacity']), transitionTimingFunction: ['step-end' as const, curve(t.motion.fade.easing)] });

/** Menünün bir satırı: yastık, ikon ve kelime. NavigationBar'da alt alta, SideNavigation'da yan yana durur. */
export function NavigationButton(props: NavigationButtonProps) {
  return props.collapsed ? (
    <Tooltip content={props.label} placement="end">
      <Row {...props} />
    </Tooltip>
  ) : (
    <Row {...props} />
  );
}

/** Kendi bileşenidir: Tooltip'in bağını `PressBox` burada okur. */
function Row({ icon, label, iconSize, onPress, selected, notice, collapsed, entering, upright, type, height, padding, inset, gap, ref }: NavigationButtonProps) {
  const t = useTokens();
  const token = t.navigation;
  const on = selected === true;
  return (
    <PressBox
      ref={ref}
      still
      onPress={onPress}
      {...(selected !== undefined && { role: 'tab' as const, 'aria-selected': on })}
      aria-label={notice === undefined ? label : `${label}, ${notice}`}
      // Açıklama adın aynısıdır; okuyucu iki kez söylemesin.
      accessibilityHint={undefined}
      pressedFill={on ? token.pressed.selected : token.pressed.default}
      radius={token.radius}
      style={[upright ? styles.upright : styles.row, { minHeight: height, gap, paddingHorizontal: padding, paddingVertical: inset }]}
    >
      {(presses) => (
        <>
          {/* Seçili öğenin yastığı: küçükten gelip yerine oturur. */}
          <Animated.View
            style={[
              StyleSheet.absoluteFill,
              styles.pillow,
              { borderRadius: token.radius, backgroundColor: token.pillow, opacity: on ? 1 : t.opacity.hidden, transform: [{ scale: on ? 1 : t.scale.rest }] },
              on ? transitions([t.motion.place, 'transform'], [t.motion.fade, 'opacity']) : leave(t),
            ]}
          />
          <TokensContext value={on ? onPillow(t) : onFill(t)}>
            <InkContext value={on ? token.icon.selected : token.icon.default}>
              <View aria-hidden>
                <Indicator label={notice ?? ''} size="sm" visible={notice !== undefined}>
                  <Icon icon={icon} size={iconSize} tone="inherit" playKey={presses} />
                </Indicator>
              </View>
            </InkContext>
          </TokensContext>
          {!collapsed && (
            <Animated.View style={[styles.words, entering && animate([slideIn(t), t.motion.open], [fade, t.motion.fade])]}>
              <Text style={[type, upright && styles.centered, { color: on ? token.text.selected : token.text.default }]}>{label}</Text>
            </Animated.View>
          )}
        </>
      )}
    </PressBox>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  upright: { flexGrow: 1, alignItems: 'center' },
  pillow: { pointerEvents: 'none' },
  words: { flexShrink: 1, maxWidth: '100%' },
  centered: { textAlign: 'center' },
});
