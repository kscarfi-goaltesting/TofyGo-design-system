import { createContext, use, useRef, useState, type ReactNode, type Ref } from 'react';
import { I18nManager, Platform, Pressable, StyleSheet, type AccessibilityProps, type Role, type HostInstance, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { useMoment, type MomentName } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { focusRing, isKeyboardFocus } from './focus-ring.tsx';
import { LeavingContext } from './leaving.tsx';
import { transition } from './motion.ts';
import { OpenerContext, rememberPress } from './opener.ts';
import { useMergedRef } from './refs.ts';
import { PressedPartContext } from './screen.ts';
import { useTrigger } from './trigger.tsx';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface PressBoxProps extends Omit<AccessibilityProps, 'role' | 'aria-disabled'> {
  /** İçerik. İşlev verilirse basılma sayısını alır: ikonun kendi hareketi bununla bir kez oynar. */
  children?: ReactNode | ((presses: number) => ReactNode);
  onPress?: (() => void) | undefined;
  onLongPress?: (() => void) | undefined;
  /** Parmak değdi, daha basılmadı: parçanın basılmadan önceki yeri burada ölçülür. */
  onDown?: (() => void) | undefined;
  /** Kapalıyken ya da iş sürerken `true`: odak kalır, dokunuş sayılmaz. */
  inactive?: boolean | undefined;
  /** Dokunulunca istenen an. Sonucu olan dokunuşta `null`: an sonucundur, dokunuş araya girmez. */
  moment?: MomentName | null | undefined;
  /** Basılı ton. Zeminin üstüne `opacity` ile gelir, parmak kalkınca yavaşça silinir. */
  pressedFill: string;
  /** Kutunun köşesi. */
  radius: number;
  /** Kenar kalınlığı: basılı ton kenarın içinde kalır. */
  line?: number | undefined;
  /** Seçimin kenarı kutununkinden kalınsa aradaki fark: basılı ton o kadar içeride durur, kenar basınca da görünür. */
  within?: number | undefined;
  /**
   * Kutunun görünen boyu. 48 px'ten küçükse dokunma alanı dışarı taşar. Yalnızca yükseklik için `height` verilir.
   * `backward`: yanda yalnızca başa doğru taşar. Kendi kutusunun sonunda duran buton, dışarıdaki dokunuşu üstüne almaz. Sayıysa başa o kadar, kalanı sona taşar.
   * `reach`: alan 48 px'i geçse de her yandan en az bu kadar taşar.
   */
  touch?: { width?: number | undefined; height?: number | undefined; backward?: boolean | number | undefined; reach?: number | undefined } | undefined;
  /** Basılı ton kutunun başından bu kadar taşar: yazısı kutunun başında duran butonun dokunma alanı komşusuna değmez. */
  bleed?: number | undefined;
  /** Basınca yerinde kalsın mı? Kartın içindeki satır inmez, yalnızca tonu değişir. */
  still?: boolean | undefined;
  role?: Role | undefined;
  style?: StyleProp<ViewStyle>;
  testID?: string | undefined;
  focusable?: boolean | undefined;
  /** Klavye odağı geldi ya da gitti. */
  onFocusChange?: ((focused: boolean) => void) | undefined;
  /** `false`: halkayı kutu değil, onu ve altındaki cümleyi birlikte saran çevre çizer. */
  ring?: boolean | undefined;
  ref?: Ref<HostInstance> | undefined;
}

/** Butonun bitişik gruptaki yeri: yalnızca grubun dış köşeleri butonun kendi köşesidir, içtekiler `inner` kadardır. */
export interface Joint {
  first: boolean;
  last: boolean;
  vertical: boolean;
  inner: number;
}
export const JointContext = createContext<Joint | null>(null);

/** Kutunun ve içindeki katmanın köşeleri: bitişik grupta içte kalan köşe küçüktür. */
export function cornersOf(radius: number, joint: Joint | null, line = 0): ViewStyle {
  const inside = (corner: number) => Math.max(0, corner - line);
  if (!joint) return { borderRadius: inside(radius) };
  const start = inside(joint.first ? radius : joint.inner);
  const end = inside(joint.last ? radius : joint.inner);
  return { borderTopStartRadius: start, borderTopEndRadius: joint.vertical ? start : end, borderBottomStartRadius: joint.vertical ? end : start, borderBottomEndRadius: end };
}

/** Dokunma alanını 48 px'e tamamlayan pay. */
export const touchSlop = (touch: number, size: number | undefined): number => (size === undefined ? 0 : Math.max(0, Math.ceil((touch - size) / 2)));

/**
 * Basılan her öğenin ortak kutusu: 2 px iner, bir ton koyulaşır, bırakınca döner. Hareket arayüz iş parçacığında oynar.
 * Öğe bir Popover ya da menünün içindeyse onun tetikleyicisi olur.
 */
export function PressBox({ children, onPress, onLongPress, onDown, inactive = false, moment: name = 'tap', pressedFill, radius, line = 0, within = 0, touch, bleed = 0, still, role = 'button', style, focusable = true, onFocusChange, ring = true, ref, ...rest }: PressBoxProps) {
  const t = useTokens();
  const moment = useMoment();
  const trigger = useTrigger();
  const around = use(OpenerContext);
  const leaving = use(LeavingContext);
  const pressedPart = use(PressedPartContext);
  const joint = use(JointContext);
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const focus = (next: boolean) => {
    setFocused(next);
    onFocusChange?.(next);
  };
  const [presses, setPresses] = useState(0);
  const down = pressed && !inactive;
  // Bitişik grupta dokunma alanı komşuya taşmaz.
  const vertical = joint?.vertical ? 0 : Math.max(touchSlop(t.size.touch, touch?.height), touch?.reach ?? 0);
  const horizontal = joint && !joint.vertical ? 0 : Math.max(touchSlop(t.size.touch, touch?.width), touch?.reach ?? 0);
  const before = touch?.backward ? Math.min(2 * horizontal, touch.backward === true ? Infinity : touch.backward) : horizontal;
  const after = 2 * horizontal - before;
  const box = useRef<HostInstance>(null);
  const press = () => {
    if (inactive || leaving) return;
    if (box.current) rememberPress(box.current, around.current);
    if (pressedPart) pressedPart.current = { box: box.current };
    setPresses((count) => count + 1);
    if (name) moment(name);
    trigger?.onPress?.();
    onPress?.();
  };
  const hold = onLongPress ?? trigger?.onLongPress;
  return (
    <AnimatedPressable
      // Android’in kendi dokunma sesi: sesi yalnızca uygulama açar, İngilizce kelime çalarken tık duyulmaz.
      android_disableSound
      {...trigger?.props}
      {...rest}
      ref={useMergedRef<HostInstance>(box, ref, trigger?.ref) as Ref<never>}
      role={role}
      aria-disabled={inactive || undefined}
      // react-native-web `aria-disabled` değerini ezer ve yalnızca `disabled`a bakar.
      {...(Platform.OS === 'web' && { disabled: inactive })}
      focusable={focusable}
      // react-native-web `focusable` değerini Pressable'da okumaz.
      {...(Platform.OS === 'web' && !focusable && { tabIndex: -1 as const })}
      hitSlop={{ top: vertical, bottom: vertical, left: I18nManager.isRTL ? after : before, right: I18nManager.isRTL ? before : after }}
      onPress={press}
      onLongPress={hold && (() => !inactive && !leaving && hold())}
      onPressIn={() => {
        onDown?.();
        setPressed(true);
      }}
      onPressOut={() => setPressed(false)}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onFocus={(event) => focus(isKeyboardFocus(event))}
      onBlur={() => focus(false)}
      style={[
        cornersOf(radius, joint),
        style,
        !still && { transform: [{ translateY: down ? t.offset.press : 0 }], ...transition(down ? t.motion.pressIn : t.motion.pressOut, 'transform') },
        focused && ring && focusRing(t),
      ]}
    >
      <Animated.View
        style={[
          styles.tone,
          cornersOf(radius, joint, line + within),
          { top: within, bottom: within, left: within - (I18nManager.isRTL ? 0 : bleed), right: within - (I18nManager.isRTL ? bleed : 0), backgroundColor: pressedFill, opacity: down ? t.opacity.pressed : hovered && !inactive ? t.opacity.hover : t.opacity.hidden, ...transition(down ? t.motion.pressIn : t.motion.trace, 'opacity') },
        ]}
      />
      {typeof children === 'function' ? children(presses) : children}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({ tone: { position: 'absolute', pointerEvents: 'none' } });

/** Açılıp kapanan seçimin durumu. Native `aria-selected` okur, web görünümü `aria-pressed` ister. */
export const pressedState = (selected: boolean | undefined): AccessibilityProps =>
  selected === undefined ? {} : Platform.OS === 'web' ? ({ 'aria-pressed': selected } as AccessibilityProps) : { 'aria-selected': selected };
