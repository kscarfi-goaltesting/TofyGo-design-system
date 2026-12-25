import { use, useRef, useState, type ReactNode, type Ref } from 'react';
import { Platform, Pressable, StyleSheet, type AccessibilityProps, type Role, type HostInstance, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import type { HapticName, SoundName } from '@ds/core';
import { useEffects, useTokens } from '../AppProvider/context.ts';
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
  /** Kapalıyken ya da iş sürerken `true`: odak kalır, dokunuş sayılmaz. */
  inactive?: boolean | undefined;
  sound?: SoundName | null | undefined;
  haptic?: HapticName | null | undefined;
  /** Basılı ton. Zeminin üstüne `opacity` ile gelir, parmak kalkınca yavaşça silinir. */
  pressedFill: string;
  /** Kutunun köşesi. */
  radius: number;
  /** Kenar kalınlığı: basılı ton kenarın içinde kalır. */
  line?: number | undefined;
  /** Kutunun görünen boyu. 48 px'ten küçükse dokunma alanı dışarı taşar. Yalnızca yükseklik için `height` verilir. */
  touch?: { width?: number | undefined; height?: number | undefined } | undefined;
  /** Basınca yerinde kalsın mı? Kartın içindeki satır inmez, yalnızca tonu değişir. */
  still?: boolean | undefined;
  role?: Role | undefined;
  style?: StyleProp<ViewStyle>;
  testID?: string | undefined;
  focusable?: boolean | undefined;
  onFocus?: (() => void) | undefined;
  ref?: Ref<HostInstance> | undefined;
}

/** Klavyeyle gelen odakta halka. Dokunuşta native zaten odak vermez; web görünümünde tarayıcıya sorulur. */
const isKeyboardFocus = (event: { target: unknown }): boolean => {
  if (Platform.OS !== 'web') return true;
  const target = event.target as { matches?: (selector: string) => boolean };
  return target.matches?.(':focus-visible') ?? false;
};

/** Dokunma alanını 48 px'e tamamlayan pay. */
export const touchSlop = (touch: number, size: number | undefined): number => (size === undefined ? 0 : Math.max(0, Math.ceil((touch - size) / 2)));

/**
 * Basılan her öğenin ortak kutusu: 2 px iner, bir ton koyulaşır, bırakınca döner. Hareket arayüz iş parçacığında oynar.
 * Öğe bir Popover ya da menünün içindeyse onun tetikleyicisi olur.
 */
export function PressBox({ children, onPress, onLongPress, inactive = false, sound = 'tap', haptic = 'tap', pressedFill, radius, line = 0, touch, still, role = 'button', style, focusable = true, onFocus, ref, ...rest }: PressBoxProps) {
  const t = useTokens();
  const effects = useEffects();
  const trigger = useTrigger();
  const around = use(OpenerContext);
  const pressedPart = use(PressedPartContext);
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [presses, setPresses] = useState(0);
  const down = pressed && !inactive;
  const vertical = touchSlop(t.size.touch, touch?.height);
  const horizontal = touchSlop(t.size.touch, touch?.width);
  const box = useRef<HostInstance>(null);
  const press = () => {
    if (inactive) return;
    if (box.current) rememberPress(box.current, around.current);
    if (pressedPart) pressedPart.current = box.current;
    setPresses((count) => count + 1);
    if (sound) effects.sound(sound);
    if (haptic) effects.haptic(haptic);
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
      hitSlop={{ top: vertical, bottom: vertical, left: horizontal, right: horizontal }}
      onPress={press}
      onLongPress={hold && (() => !inactive && hold())}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onFocus={(event) => {
        setFocused(isKeyboardFocus(event));
        onFocus?.();
      }}
      onBlur={() => setFocused(false)}
      style={[
        { borderRadius: radius },
        style,
        !still && { transform: [{ translateY: down ? t.offset.press : 0 }], ...transition(down ? t.motion.pressIn : t.motion.pressOut, 'transform') },
        focused && { outlineWidth: t.lineWidth.focus, outlineOffset: t.offset.focus, outlineColor: t.border.focus, outlineStyle: 'solid' },
      ]}
    >
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          styles.tone,
          { borderRadius: Math.max(0, radius - line), backgroundColor: pressedFill, opacity: down ? t.opacity.pressed : hovered && !inactive ? t.opacity.hover : t.opacity.hidden, ...transition(down ? t.motion.pressIn : t.motion.trace, 'opacity') },
        ]}
      />
      {typeof children === 'function' ? children(presses) : children}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({ tone: { pointerEvents: 'none' } });

/** Açılıp kapanan seçimin durumu. Native `aria-selected` okur, web görünümü `aria-pressed` ister. */
export const pressedState = (selected: boolean | undefined): AccessibilityProps =>
  selected === undefined ? {} : Platform.OS === 'web' ? ({ 'aria-pressed': selected } as AccessibilityProps) : { 'aria-selected': selected };
