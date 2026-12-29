/**
 * Önizlemenin `react-native`'i: React Native Web ve telefonun yazı boyu ayarı. React Native Web yazıyı piksel çizer ve ölçeği hep 1 sayar;
 * telefonda ise yazı, satır ve harf aralığı ayarla büyür. Ölçek web'deki gibi sayfanın kökünden okunur (`<html style="font-size: 200%">`),
 * böylece araç çubuğu ve denetçiler iki önizlemede aynı yolu kullanır. Büyüme iOS'taki gibi doğrusaldır; Android büyük yazıyı daha az büyütür.
 * Satırın nerede kırılacağını telefon seçer: Android dengeler, iOS son kelimeyi tek bırakmaz. Tarayıcıya aynı istek CSS ile söylenir.
 * Telefon yazıyı dizince satırları da söyler (`onTextLayout`), React Native Web söylemez. Satırlar burada sayfadan okunur:
 * bölünen kelimeyi küçülten başlık ve buton önizlemede de telefondaki gibi davranır.
 */
import { useEffect, useEffectEvent, useImperativeHandle, useLayoutEffect, useMemo, useRef, useSyncExternalStore, type ComponentProps } from 'react';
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

type TextProps = ComponentProps<typeof web.Text>;
type Tell = NonNullable<TextProps['onTextLayout']>;
type Line = { -readonly [Key in keyof Parameters<Tell>[0]['nativeEvent']['lines'][number]]: Parameters<Tell>[0]['nativeEvent']['lines'][number][Key] };

/**
 * Aynı yükseklikte duran harfler bir satırdır. Satırın sonunda asılı kalan boşluk da o satırın yazısındadır, telefondaki gibi.
 * Dönerken ya da büyürken gelen yazının harfleri eğik ölçülür; bu yüzden aynı enindeki duran bir eşi ölçülür.
 */
function linesOf(host: HTMLElement): Line[] {
  const copy = host.cloneNode(true) as HTMLElement;
  Object.assign(copy.style, { position: 'absolute', top: '0', left: '0', width: getComputedStyle(host).width, maxWidth: 'none', visibility: 'hidden', transform: 'none' });
  document.body.append(copy);
  const lines: Line[] = [];
  const from = copy.getBoundingClientRect();
  const letters = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = letters.nextNode(); node; node = letters.nextNode()) {
    const text = node.textContent ?? '';
    for (let index = 0; index < text.length; index++) {
      range.setStart(node, index);
      range.setEnd(node, index + 1);
      const { left, right, top, height } = range.getBoundingClientRect();
      const line = lines.at(-1);
      const [x, y] = [left - from.left, top - from.top];
      if (line && (height === 0 || y - line.y < height / 2)) {
        line.text += text[index]!;
        line.width = Math.max(line.width, right - from.left - line.x);
      } else lines.push({ text: text[index]!, x, y, width: right - left, height, ascender: 0, descender: 0, capHeight: 0, xHeight: 0 });
    }
  }
  copy.remove();
  return lines;
}

function LinedText({ onTextLayout, ref, ...props }: TextProps & { onTextLayout: Tell }) {
  const host = useRef<HTMLElement>(null);
  const told = useRef('');
  useImperativeHandle(ref, () => host.current as never);
  const tell = useEffectEvent(() => {
    if (!host.current?.offsetWidth) return;
    const lines = linesOf(host.current);
    // Telefon yalnızca satırlar değişince haber verir.
    const key = JSON.stringify(lines);
    if (key === told.current) return;
    told.current = key;
    onTextLayout({ nativeEvent: { lines } } as Parameters<Tell>[0]);
  });
  useLayoutEffect(() => tell());
  useEffect(() => {
    const observer = new ResizeObserver(() => tell());
    observer.observe(host.current!);
    return () => observer.disconnect();
  }, []);
  return <web.Text {...props} ref={host as never} />;
}

const balanced = { textWrap: 'balance' } as Style;
export function Text({ style, allowFontScaling = true, onTextLayout, ...props }: TextProps) {
  const grownStyle = grow(style, useFontScale() * Number(allowFontScaling) || 1);
  const shown = props.textBreakStrategy === 'balanced' ? [balanced, grownStyle] : grownStyle;
  return onTextLayout ? <LinedText {...props} style={shown} onTextLayout={onTextLayout} /> : <web.Text {...props} style={shown} />;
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
