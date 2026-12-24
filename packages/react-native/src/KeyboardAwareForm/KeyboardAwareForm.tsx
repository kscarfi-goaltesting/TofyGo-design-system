import { use, useState } from 'react';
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
  const { outer, inner } = useScroller();
  const [footerHeight, setFooterHeight] = useState(0);
  const hasFooter = footer !== undefined && footer !== null && footer !== false;
  return (
    <KeyboardProvider preload={false}>
      <View ref={ref} testID={testID} style={[outer, style]}>
        <KeyboardAwareScrollView
          style={styles.fill}
          contentContainerStyle={[inner, { gap: token.gap }]}
          keyboardShouldPersistTaps="handled"
          bottomOffset={token.clearance + (hasFooter ? footerHeight : 0)}
        >
          {children}
        </KeyboardAwareScrollView>
        {hasFooter && (
          // Klavye açıkken alttaki güvenli pay klavyenin arkasında kalır: buton ile klavye arasında boşluk olmaz.
          <KeyboardStickyView offset={{ closed: 0, opened: insets?.bottom ?? 0 }} onLayout={({ nativeEvent }) => setFooterHeight(nativeEvent.layout.height)}>
            {footer}
          </KeyboardStickyView>
        )}
      </View>
    </KeyboardProvider>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
