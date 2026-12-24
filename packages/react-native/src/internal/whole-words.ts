import { Children, useState, type ReactNode } from 'react';
import { useWindowDimensions, type TextLayoutEvent } from 'react-native';
import { titleLetterWidth, wordScale } from '@tofygo/core';
import type { TypeStyle } from '@tofygo/tokens/native';
import { shrinkText, textScale } from './text-scale.ts';

/** Yazı kendi boyunun yarısından küçük olmaz. */
const LEAST = 0.5;

/**
 * Başlıkta kelime ortadan bölünmez. Telefon satırları dizince hangi satırın nerede bittiğini söyler; satır bir kelimenin
 * içinde bitmişse yazı, en uzun kelime o satıra sığana kadar küçülür. Sığan başlık bir kez çizilir, ölçü onu değiştirmez.
 */
export function useWholeWords(children: ReactNode, given: TypeStyle) {
  const { fontScale, width } = useWindowDimensions();
  const parts = Children.toArray(children);
  const text = parts.every((part) => typeof part === 'string' || typeof part === 'number') ? parts.join('') : null;
  const size = given.fontSize * textScale(given.fontSize, fontScale);
  const key = `${text}|${size}|${width}`;
  const [fit, setFit] = useState({ key, scale: 1 });
  const onTextLayout = (event: TextLayoutEvent) => {
    const { lines } = event.nativeEvent;
    const broken = lines.find((line, index) => index < lines.length - 1 && !/[\s-]$/.test(line.text));
    if (broken && text !== null) setFit({ key, scale: Math.max(LEAST, wordScale(text, broken.width, size, titleLetterWidth)) });
  };
  return { type: fit.key === key ? fitType(given, fontScale, fit.scale) : given, onTextLayout };
}

/** Yazıyı ve satırını ekranda `fit` katına indirir. */
export const fitType = (type: TypeStyle, fontScale: number, fit: number): TypeStyle =>
  fit < 1 ? { ...type, fontSize: shrinkText(type.fontSize, fontScale, fit), lineHeight: shrinkText(type.lineHeight, fontScale, fit) } : type;
