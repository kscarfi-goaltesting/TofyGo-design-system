import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useMessages, type ButtonProps as CoreButtonProps, type ButtonVariant } from '@tofygo/core';
import type { Tokens } from '@tofygo/tokens/native';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { useRowItem } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import { animate, fade as fadeIn, transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';

export interface ButtonProps extends CoreButtonProps, NativeProps {}

/** Görünümün renkleri. IconButton da bunu okur. */
export const buttonColors = (t: Tokens, variant: ButtonVariant): { fill: string; pressed: string; text: string } => (variant === 'quiet' ? { fill: 'transparent', pressed: t.button.quiet.pressed, text: t.button.quiet.text } : t.button[variant]);

export function Button({ children, onPress, variant = 'primary', size, icon, iconPosition = 'start', loading, loadingLabel, disabled, fullWidth, accessibilityLabel, testID, style, ref }: ButtonProps) {
  const messages = useMessages();
  const t = useTokens();
  const rowItem = useRowItem();
  const key = size ?? 'default';
  const main = variant === 'primary' || variant === 'accent';
  const colors = disabled ? { ...t.button.disabled, pressed: t.button.disabled.fill } : buttonColors(t, variant);
  const line = variant === 'quiet' && !disabled ? t.lineWidth.control : 0;
  const height = t.button.height[key];
  const label = [t.button.type[key], styles.label, { color: colors.text }];
  const fade = transition(t.motion.fade, 'opacity');
  return (
    <PressBox
      ref={ref}
      testID={testID}
      onPress={onPress}
      inactive={disabled || loading}
      sound={main ? 'button' : 'tap'}
      haptic={main ? 'press' : 'tap'}
      pressedFill={colors.pressed}
      radius={t.button.radius[key]}
      line={line}
      touch={{ width: height, height }}
      aria-label={accessibilityLabel ?? (loading ? (loadingLabel ?? messages.common.loading) : undefined)}
      aria-busy={loading}
      style={[
        styles.box,
        {
          minWidth: height,
          minHeight: height,
          paddingHorizontal: t.button.padding[key] - line,
          paddingVertical: t.button.paddingBlock[key] - line,
          borderWidth: line,
          borderColor: t.button.quiet.border,
          backgroundColor: colors.fill,
        },
        fullWidth ? styles.full : styles.fit,
        rowItem,
        style,
      ]}
    >
      {(presses) => {
        const glyph = icon && <Icon icon={icon} tone="inherit" playKey={presses} />;
        return (
          <InkContext value={colors.text}>
            {/* Sürerken yazı yerinde kalır, genişlik değişmez. Sürerken okunacak yazının yeri de baştan ayrılır. */}
            <Animated.View style={[styles.content, { gap: t.button.gap, opacity: loading ? t.opacity.hidden : 1 }, fade]} aria-hidden={loading && !!loadingLabel}>
              {iconPosition === 'start' && glyph}
              <Text style={label}>{children}</Text>
              {iconPosition === 'end' && glyph}
            </Animated.View>
            {loadingLabel && (
              <View style={[styles.content, styles.reserve, { gap: t.button.gap }]} aria-hidden>
                <View style={{ width: t.spinner.size.sm }} />
                <Text style={label}>{loadingLabel}</Text>
              </View>
            )}
            {loading && (
              <Animated.View style={[styles.content, styles.over, { gap: t.button.gap }, animate([fadeIn, t.motion.fade])]} aria-hidden>
                <Spinner size="sm" delayed={false} label="" tone="inherit" />
                {loadingLabel && <Text style={label}>{loadingLabel}</Text>}
              </Animated.View>
            )}
          </InkContext>
        );
      }}
    </PressBox>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', justifyContent: 'center', maxWidth: '100%' },
  // Dizinin yönü ne olursa olsun genişliği yazısı kadardır. Alt alta dizide uzamaz.
  fit: { width: 'fit-content' },
  full: { width: '100%' },
  content: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', maxWidth: '100%' },
  over: { ...StyleSheet.absoluteFill },
  reserve: { height: 0, overflow: 'hidden' },
  label: { flexShrink: 1, textAlign: 'center' },
});
