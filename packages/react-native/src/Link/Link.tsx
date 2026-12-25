import { use, useState } from 'react';
import { Linking, StyleSheet, Text as NativeText, View, type TextStyle } from 'react-native';
import { LinkTexts, useMessages, warnOnce, type LinkProps as CoreLinkProps } from '@ds/core';
import { ExternalLinkIcon, type IconData } from '@ds/icons';
import type { Tokens } from '@ds/tokens/native';
import { Icon } from '../Icon/Icon.tsx';
import { Text } from '../Text/Text.tsx';
import { TokensContext, useEffects, useApp, useTokens } from '../AppProvider/context.ts';
import { useDanger } from '../internal/adult-only.ts';
import { useFitItem } from '../internal/container.tsx';
import { useSunkenBy } from '../internal/font-line.ts';
import { InkContext, InTextContext } from '../internal/ink.ts';
import { isOutside } from '../internal/link.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { fromTokens } from '../internal/styles.ts';

export interface LinkProps extends CoreLinkProps, NativeProps<TextStyle> {}

/** Ok yazının boyunda durur, satırı açmaz. */
const arrowTokens = fromTokens((t: Tokens): Tokens => ({ ...t, size: { ...t.size, icon: { ...t.size.icon, sm: t.link.iconSize } } }));

async function openOutside(href: string) {
  try {
    await Linking.openURL(href);
  } catch {
    warnOnce(`open:${href}`, `Bu adres açılamadı: ${href}. Uygulama içi sayfa native'de \`onPress\` ile açılır.`);
  }
}

export function Link({ children, href, onPress, tone = 'default', icon, external = isOutside(href), standalone: alone, accessibilityLabel, testID, style, ref }: LinkProps) {
  const t = useTokens();
  const messages = useMessages(LinkTexts);
  const effects = useEffects();
  const { audience } = useApp();
  const fitItem = useFitItem();
  const [pressed, setPressed] = useState(false);
  useDanger(tone === 'danger', icon);
  // Yazının dışında duran bağlantı boyunu ve rengini kimseden alamaz: istenmese de tek başına duran hâliyle çizilir.
  const around = use(InTextContext);
  const standalone = !around || alone;
  const sunkenBy = useSunkenBy(around);

  // Çocuk uygulamanın dışına çıkmaz: yazı kalır, bağlantı olmaz.
  if (external && audience === 'child') {
    warnOnce(`link:${href}`, `Çocuk ekranında dış bağlantı açılmaz, yazı olarak çizildi: ${href}. Bağlantıyı ParentGate arkasındaki yetişkin ekranına taşı.`);
    return standalone ? (
      <Text testID={testID} style={style}>
        {children}
      </Text>
    ) : (
      <NativeText testID={testID} style={style}>
        {children}
      </NativeText>
    );
  }

  const go = () => {
    if (onPress) onPress();
    else if (href !== undefined) void openOutside(href);
  };
  const name = accessibilityLabel ?? [children].flat().join('');
  const label = external ? `${name}, ${messages.external}` : accessibilityLabel;
  const color = pressed ? t.link.text.pressed : t.link.text[tone];
  const draw = (glyph: IconData) => (
    <TokensContext value={arrowTokens(t)}>
      <InkContext value={color}>
        <Icon icon={glyph} tone="inherit" />
      </InkContext>
    </TokensContext>
  );
  const lead = icon && draw(icon);
  const arrow = external && draw(ExternalLinkIcon);

  if (standalone)
    return (
      <PressBox
        ref={ref}
        testID={testID}
        role="link"
        still
        onPress={go}
        pressedFill={t.link.pressed}
        radius={t.link.radius.standalone}
        touch={{ height: t.link.height }}
        aria-label={label}
        style={[styles.alone, { minHeight: t.link.height, gap: t.link.gap, paddingHorizontal: t.link.padding, marginHorizontal: -t.link.padding }, fitItem, style]}
      >
        {lead}
        <NativeText style={[t.link.type, styles.underline, styles.shrink, { color }]}>{children}</NativeText>
        {arrow}
      </PressBox>
    );

  return (
    <NativeText
      ref={ref}
      testID={testID}
      role="link"
      aria-label={label}
      suppressHighlighting
      // Android burada kendi dokunma sesini çalar: React Native `android_disableSound` değerini `Text`ten geçirmiyor (0.88).
      onPress={() => {
        effects.sound('tap');
        effects.haptic('tap');
        go();
      }}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={[styles.underline, { color }, style]}
    >
      {lead && (
        <>
          <View style={{ paddingEnd: t.link.gap, transform: [{ translateY: t.link.iconDrop - sunkenBy }] }}>{lead}</View>
          {'\u2060'}
        </>
      )}
      {children}
      {arrow && (
        <>
          {/* U+2060: ok, yazının son kelimesinden ayrılıp tek başına alt satıra inmez. */}
          {'\u2060'}
          <View style={{ paddingStart: t.link.gap, transform: [{ translateY: t.link.iconDrop - sunkenBy }] }}>{arrow}</View>
        </>
      )}
    </NativeText>
  );
}

const styles = StyleSheet.create({
  underline: { textDecorationLine: 'underline' },
  alone: { flexDirection: 'row', alignItems: 'center', maxWidth: '100%' },
  shrink: { flexShrink: 1 },
});
