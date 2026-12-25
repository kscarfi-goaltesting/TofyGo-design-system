import { useState } from 'react';
import { useWindowDimensions, type LayoutChangeEvent, type ViewStyle } from 'react-native';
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

/**
 * Eni içindekinden gelen satırda aynı kural: taban yazılırsa satır ona kadar daralırdı. Yazı doğal eninde başlar; ilk düzende en uzun
 * kelimesinden dar kaldıysa `tight` olur, satır o zaman bölünür ve kutu `wordOrBelow` ile durur. Telefon dönünce yeniden bakılır.
 */
export function useTight(least: number) {
  const { width } = useWindowDimensions();
  const key = `${width}|${least}`;
  const [held, setHeld] = useState('');
  return { tight: held === key, onLayout: ({ nativeEvent: { layout } }: LayoutChangeEvent) => layout.width > 0 && layout.width < Math.floor(least) && setHeld(key) };
}
