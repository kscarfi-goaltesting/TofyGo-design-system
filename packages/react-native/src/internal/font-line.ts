import { Platform, useWindowDimensions, type TextStyle } from 'react-native';
import type { TypeStyle } from '@tofygo/tokens/native';

/** Fontların kendi satırı ve bu satırın taban çizgisi altında kalan payı, yazı boyunun katı olarak. Font dosyasında yazar; testi ikisini karşılaştırır. */
export const fontLines: Record<string, { line: number; below: number }> = {
  'Baloo2-Bold': { line: 1.602, below: 0.524 },
  'AtkinsonNext-Regular': { line: 1.3, below: 0.316 },
  'AtkinsonNext-Bold': { line: 1.3, below: 0.316 },
};

/**
 * Başlık fontuyla yazılan her yazının stili. Başlığın satırı fontun kendi satırından kısadır: Android ve web farkı üstle alt
 * arasında böler, iOS hepsini üstten keser; `i` noktası ve `İ` görünmez olur. Burada yazının kutusu fontun satırı kadar
 * büyür, yazı ortaya iner; eksi pay da yerleşimdeki boyu eski hâline getirir.
 */
export function useDisplayType(type: TypeStyle): TextStyle {
  const { fontScale } = useWindowDimensions();
  if (Platform.OS !== 'ios') return type;
  const cut = (Math.max(0, fontLines[type.fontFamily]!.line * type.fontSize - type.lineHeight) / 2) * fontScale;
  return { ...type, paddingTop: cut * 2, marginVertical: -cut };
}
