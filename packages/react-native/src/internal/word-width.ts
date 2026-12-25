import { useWindowDimensions, type ViewStyle } from 'react-native';
import { letterWidth, longestWord } from '@ds/core';
import type { TypeStyle } from '@ds/tokens/native';
import { textScale } from './text-scale.ts';

/** Yazının en uzun kelimesinin ekrandaki eni, telefonun yazı boyuyla. Yazı değilse 0: ölçülemeyen parça yer istemez. */
export function useWordWidth(): (text: unknown, type: Pick<TypeStyle, 'fontSize'>) => number {
  const { fontScale } = useWindowDimensions();
  return (text, { fontSize }) => (typeof text === 'string' || typeof text === 'number' ? longestWord(String(text)) * letterWidth * fontSize * textScale(fontSize, fontScale) : 0);
}

/**
 * Yanındakinden artan yeri alan yazı kutusu. En uzun kelimesi (`least`) oraya sığmıyorsa bölünmez, kutu alta iner; satır `flexWrap: 'wrap'` olmalıdır.
 * Taban `width` ile verilir: telefon ilk düzenden sonra değişen `flexBasis` değerini okumaz. Web'de `flex: 1 1 0%` bunu tek başına yapar.
 */
export const wordOrBelow = (least: number): ViewStyle => ({ flexGrow: 1, flexShrink: 1, width: Math.ceil(least) });
