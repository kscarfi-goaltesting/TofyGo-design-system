import { useMemo } from 'react';
import { StyleSheet, Text as NativeText, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { letterWidth, qrCode, QRCodeTexts, qrCorners, qrPath, qrView, useMessages, warnOnce, type QRCodeProps as CoreQRCodeProps, type QRCodeSize } from '@ds/core';
import { QrCodeIcon } from '@ds/icons';
import { useTokens } from '../AppProvider/context.ts';
import { Icon } from '../Icon/Icon.tsx';
import { useUpTo } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { useWholeWords } from '../internal/whole-words.ts';

export interface QRCodeProps extends CoreQRCodeProps, NativeProps {}

/** Alt yazının harfleri aralıklıdır: en küçük yazıda aralık, harfin enine bu kadar ekler. */
const SPACED = 0.13;

/** Elle yazılacak kod. Uzun basınca seçilir, kopyalanır. En uzun kelimesi sığmazsa küçülür, ortadan bölünmez. */
function Caption({ children, size, color }: { children: string; size: QRCodeSize; color: string }) {
  const token = useTokens().qrcode;
  const { type, lines } = useWholeWords(children, token.type[size], letterWidth + SPACED);
  const padding = token.padding[size];
  // Son harfin arkasındaki aralık başa da konur: yazı kodun tam ortasında durur. Yanlarda payın yarısı yeter: kısa kod dar telefonda da bölünmez.
  return (
    <NativeText selectable {...lines} style={[type, styles.center, { color, letterSpacing: token.tracking, paddingBottom: padding, paddingStart: padding / 2 + token.tracking, paddingEnd: padding / 2 }]}>
      {children}
    </NativeText>
  );
}

/** Kart ve kareler her temada aynı renktedir: ters ya da soluk kodu telefon okumaz. */
export function QRCode({ value, label, caption, size = 'md', level = 'M', testID, style, ref }: QRCodeProps) {
  const t = useTokens();
  const token = t.qrcode;
  const upTo = useUpTo(token.size[size]);
  const texts = useMessages(QRCodeTexts);
  const code = useMemo(() => (value ? qrCode(value, level) : undefined), [value, level]);
  warnOnce(code === null && 'qrcode:long', `Kare koda sığmayan bağlantı çizilmedi (${value.length} harf): ${label}. Kısa bir bağlantı ver.`);
  return (
    <View ref={ref} testID={testID} style={[upTo, { borderRadius: t.radius.card, backgroundColor: code ? token.fill : token.place.fill }, style]}>
      {code ? (
        <View accessible role="img" aria-label={label} style={styles.square}>
          <Svg width="100%" height="100%" viewBox={qrView(code)}>
            <Path d={qrPath(code, { skipCorners: true }) + qrCorners(code)} fill={token.ink} />
          </Svg>
        </View>
      ) : (
        // Kod gelince hiçbir şey kaymaz: yeri aynı karedir. Cümle büyük yazıda sığmazsa kare uzar, yazı kesilmez.
        <View style={styles.place}>
          <View style={styles.least} />
          <View style={[styles.words, { padding: token.padding[size] }]}>
            <InkContext value={token.place.text}>
              {code === null ? (
                <NativeText textBreakStrategy="balanced" lineBreakStrategyIOS="push-out" style={[t.type.helper, styles.center, { color: token.place.text }]}>
                  {texts.tooLong}
                </NativeText>
              ) : (
                <Icon icon={QrCodeIcon} size="lg" tone="soft" />
              )}
            </InkContext>
          </View>
        </View>
      )}
      {caption && (
        <Caption size={size} color={code ? token.ink : token.place.text}>
          {caption}
        </Caption>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  square: { aspectRatio: 1 },
  place: { flexDirection: 'row' },
  // Oran bir en küçük yüksekliktir. `aspectRatio` uzamaya izin vermezdi.
  least: { paddingBottom: '100%' },
  words: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  center: { textAlign: 'center' },
});
