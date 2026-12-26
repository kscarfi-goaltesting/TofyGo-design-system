import { use, useMemo, useState, type Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import { KeyboardAwareScrollView, KeyboardProvider, KeyboardStickyView, type KeyboardAwareScrollViewRef } from 'react-native-keyboard-controller';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import type { KeyboardAwareFormProps as CoreKeyboardAwareFormProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { useReveal } from '../internal/reveal.ts';
import { BarContext, RevealContext, ScreenContext, useScroller } from '../internal/screen.ts';
import { useTextScale } from '../internal/text-scale.ts';

export interface KeyboardAwareFormProps extends CoreKeyboardAwareFormProps, NativeProps {}

/**
 * Klavyenin sağlayıcısı içindedir, uygulamanın köküne ayrıca bir şey konmaz. Klavye önceden yüklenmez:
 * alan odaklanmadan klavye açılıp kapanmaz.
 */
export function KeyboardAwareForm({ children, footer, testID, style, ref }: KeyboardAwareFormProps) {
  const t = useTokens();
  const token = t.keyboardAwareForm;
  const insets = use(SafeAreaInsetsContext);
  const [footerHeight, setFooterHeight] = useState(0);
  const hasFooter = footer !== undefined && footer !== null && footer !== false;
  const { outer, inner, safe } = useScroller(hasFooter);
  const side = use(ScreenContext)?.side;
  const bar = useMemo(() => (side === undefined ? null : { side }), [side]);
  // Yazılmayan alanda (seçim, kutu) klavye açılmaz: hatası görülsün diye form ona kendisi kayar.
  const { ref: scroller, at, reveal } = useReveal();
  const bottom = safe + (insets?.bottom ?? 0);
  const below = useMemo(() => ({ top: 0, right: 0, left: 0, ...insets, bottom }), [insets, bottom]);
  // Klavye açıkken payın fazlası klavyenin arkasında kalır: butonun altında her telefonda aynı boşluk durur.
  const sunk = Math.max(0, bottom - token.clearance);
  // Yazılan alanın altındaki bir satırlık ileti de klavyenin üstünde kalır: hatasını görmeden düzeltmesin.
  const { fontSize, lineHeight } = t.type.helper;
  const note = t.field.gap + lineHeight * useTextScale(fontSize);
  return (
    <KeyboardProvider preload={false}>
      <View ref={ref} testID={testID} style={[outer, style]}>
        <KeyboardAwareScrollView
          ref={scroller as Ref<KeyboardAwareScrollViewRef>}
          onScroll={({ nativeEvent }) => {
            at.current = nativeEvent.contentOffset.y;
          }}
          style={styles.fill}
          contentContainerStyle={[inner, { gap: token.gap }]}
          keyboardShouldPersistTaps="handled"
          bottomOffset={token.clearance + note + (hasFooter ? footerHeight - sunk : 0)}
        >
          <RevealContext value={reveal}>{children}</RevealContext>
        </KeyboardAwareScrollView>
        {hasFooter && (
          <KeyboardStickyView offset={{ closed: 0, opened: sunk }} onLayout={({ nativeEvent }) => setFooterHeight(nativeEvent.layout.height)}>
            {/* Form ekranın alt kenarına uzanır; ekranın orada bıraktığı güvenli payı artık alttaki parça bırakır. */}
            <SafeAreaInsetsContext value={below}>
              <BarContext value={bar}>{footer}</BarContext>
            </SafeAreaInsetsContext>
          </KeyboardStickyView>
        )}
      </View>
    </KeyboardProvider>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
