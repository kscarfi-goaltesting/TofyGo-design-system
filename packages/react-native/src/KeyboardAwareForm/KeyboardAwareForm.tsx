import { use, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { KeyboardAwareScrollView, KeyboardProvider, KeyboardStickyView } from 'react-native-keyboard-controller';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import type { KeyboardAwareFormProps as CoreKeyboardAwareFormProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { useScroller } from '../internal/screen.ts';

export interface KeyboardAwareFormProps extends CoreKeyboardAwareFormProps, NativeProps {}

/**
 * Klavyenin sağlayıcısı içindedir, uygulamanın köküne ayrıca bir şey konmaz. Klavye önceden yüklenmez:
 * alan odaklanmadan klavye açılıp kapanmaz.
 */
export function KeyboardAwareForm({ children, footer, testID, style, ref }: KeyboardAwareFormProps) {
  const token = useTokens().keyboardAwareForm;
  const insets = use(SafeAreaInsetsContext);
  const [footerHeight, setFooterHeight] = useState(0);
  const hasFooter = footer !== undefined && footer !== null && footer !== false;
  const { outer, inner, safe } = useScroller(hasFooter);
  const bottom = safe + (insets?.bottom ?? 0);
  const below = useMemo(() => ({ top: 0, right: 0, left: 0, ...insets, bottom }), [insets, bottom]);
  // Klavye açıkken payın fazlası klavyenin arkasında kalır: butonun altında her telefonda aynı boşluk durur.
  const sunk = Math.max(0, bottom - token.clearance);
  return (
    <KeyboardProvider preload={false}>
      <View ref={ref} testID={testID} style={[outer, style]}>
        <KeyboardAwareScrollView
          style={styles.fill}
          contentContainerStyle={[inner, { gap: token.gap }]}
          keyboardShouldPersistTaps="handled"
          bottomOffset={token.clearance + (hasFooter ? footerHeight - sunk : 0)}
        >
          {children}
        </KeyboardAwareScrollView>
        {hasFooter && (
          <KeyboardStickyView offset={{ closed: 0, opened: sunk }} onLayout={({ nativeEvent }) => setFooterHeight(nativeEvent.layout.height)}>
            {/* Form ekranın alt kenarına uzanır; ekranın orada bıraktığı güvenli payı artık alttaki parça bırakır. */}
            <SafeAreaInsetsContext value={below}>{footer}</SafeAreaInsetsContext>
          </KeyboardStickyView>
        )}
      </View>
    </KeyboardProvider>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
