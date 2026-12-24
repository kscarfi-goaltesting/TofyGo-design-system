import { Children, useState, type ReactNode } from 'react';
import { useWindowDimensions, type TextLayoutEvent } from 'react-native';
import { titleLetterWidth, wordScale } from '@tofygo/core';

/** Yazı kendi boyunun yarısından küçük olmaz. */
const LEAST = 0.5;

/**
 * Başlıkta kelime ortadan bölünmez. Telefon satırları dizince hangi satırın nerede bittiğini söyler; satır bir kelimenin
 * içinde bitmişse yazı, en uzun kelime o satıra sığana kadar küçülür. Sığan başlık bir kez çizilir, ölçü onu değiştirmez.
 */
export function useWholeWords(children: ReactNode, fontSize: number) {
  const { fontScale, width } = useWindowDimensions();
  const parts = Children.toArray(children);
  const text = parts.every((part) => typeof part === 'string' || typeof part === 'number') ? parts.join('') : null;
  const size = fontSize * fontScale;
  const key = `${text}|${size}|${width}`;
  const [fit, setFit] = useState({ key, scale: 1 });
  const onTextLayout = (event: TextLayoutEvent) => {
    const { lines } = event.nativeEvent;
    const broken = lines.find((line, index) => index < lines.length - 1 && !/[\s-]$/.test(line.text));
    if (broken && text !== null) setFit({ key, scale: Math.max(LEAST, wordScale(text, broken.width, size, titleLetterWidth)) });
  };
  return { scale: fit.key === key ? fit.scale : 1, onTextLayout };
}
