/**
 * Önizlemenin `react-native`'i: React Native Web ve telefonun yazı boyu ayarı. React Native Web yazıyı piksel çizer ve ölçeği hep 1 sayar;
 * telefonda ise yazı, satır ve harf aralığı ayarla büyür. Ölçek web'deki gibi sayfanın kökünden okunur (`<html style="font-size: 200%">`),
 * böylece araç çubuğu ve denetçiler iki önizlemede aynı yolu kullanır. Büyüme iOS'taki gibi doğrusaldır; Android büyük yazıyı daha az büyütür.
 */
import { useMemo, useSyncExternalStore, type ComponentProps } from 'react';
import * as web from 'react-native-web';

export * from 'react-native-web';

const root = document.documentElement;
const fontScale = () => (Number.parseFloat(root.style.fontSize) || 100) / 100;
const listeners = new Set<() => void>();
new MutationObserver(() => listeners.forEach((tell) => tell())).observe(root, { attributes: true, attributeFilter: ['style'] });
const listen = (tell: () => void) => {
  listeners.add(tell);
  return () => void listeners.delete(tell);
};
const useFontScale = () => useSyncExternalStore(listen, fontScale);

type Style = ComponentProps<typeof web.Text>['style'];
const grown = ['fontSize', 'lineHeight', 'letterSpacing'] as const;
function grow(style: Style, scale: number): Style {
  if (scale === 1) return style;
  const flat = web.StyleSheet.flatten(style) ?? {};
  return { ...flat, ...Object.fromEntries(grown.flatMap((name) => (typeof flat[name] === 'number' ? [[name, flat[name] * scale]] : []))) };
}

export function Text({ style, allowFontScaling = true, ...props }: ComponentProps<typeof web.Text>) {
  return <web.Text {...props} style={grow(style, useFontScale() * Number(allowFontScaling) || 1)} />;
}
export function TextInput({ style, allowFontScaling = true, ...props }: ComponentProps<typeof web.TextInput>) {
  return <web.TextInput {...props} style={grow(style, useFontScale() * Number(allowFontScaling) || 1)} />;
}

type Side = Parameters<typeof web.Dimensions.get>[0];
export const Dimensions = { ...web.Dimensions, addEventListener: web.Dimensions.addEventListener.bind(web.Dimensions), get: (side: Side) => ({ ...web.Dimensions.get(side), fontScale: fontScale() }) };
export const PixelRatio = Object.assign(Object.create(web.PixelRatio) as typeof web.PixelRatio, { getFontScale: fontScale });
export function useWindowDimensions() {
  const size = web.useWindowDimensions();
  const scale = useFontScale();
  return useMemo(() => ({ ...size, fontScale: scale }), [size, scale]);
}
