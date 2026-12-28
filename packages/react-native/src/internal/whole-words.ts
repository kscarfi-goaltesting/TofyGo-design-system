import { Children, useRef, useState, type ReactNode } from 'react';
import { useWindowDimensions, type LayoutChangeEvent, type TextLayoutEvent } from 'react-native';
import { smallestText, titleLetterWidth, wordScale } from '@ds/core';
import type { TypeStyle } from '@ds/tokens/native';
import { shrinkText, textScale } from './text-scale.ts';

/** Yazı kendi boyunun yarısından ve en küçük yazıdan küçük olmaz. */
const LEAST = 0.5;

/**
 * Başlıkta ve butonda kelime ortadan bölünmez. Telefon satırları dizince hangi satırın nerede bittiğini söyler; satır bir kelimenin
 * içinde bitmişse yazı, en uzun kelime o satıra sığana kadar küçülür. Sığan yazı bir kez çizilir, ölçü onu değiştirmez.
 * Kutusu genişleyen yazı kendi boyundan yeniden başlar. `lines` yazının kendisine verilir.
 * `letter` yazı tipinde sıradan bir harfin enidir: verilmezse başlığınki.
 */
export function useWholeWords(children: ReactNode, given: TypeStyle, letter: number = titleLetterWidth) {
  const { fontScale, width } = useWindowDimensions();
  const parts = Children.toArray(children);
  const text = parts.every((part) => typeof part === 'string' || typeof part === 'number') ? parts.join('') : null;
  const size = given.fontSize * textScale(given.fontSize, fontScale);
  const key = `${text}|${size}|${width}`;
  /** `within`: kelime bölündüğünde yazının kutusu en çok bu kadardı. */
  const [fit, setFit] = useState({ key, scale: 1, within: 0 });
  const box = useRef(0);
  const small = fit.key === key && fit.scale < 1;
  const lines = {
    onTextLayout: ({ nativeEvent }: TextLayoutEvent) => {
      const broken = nativeEvent.lines.find((line, index, all) => index < all.length - 1 && !/[\s-]$/.test(line.text));
      if (!broken || text === null) return;
      // Kutunun ölçüsü satırlardan sonra gelebilir, eldeki eski olabilir. Bölünen satır dolu demektir: kutu ondan en çok bir harf geniştir.
      const within = Math.min(box.current || Infinity, broken.width + size);
      setFit({ key, scale: Math.max(LEAST, Math.min(1, smallestText / size), wordScale(text, broken.width, size, letter)), within });
    },
    onLayout: ({ nativeEvent }: LayoutChangeEvent) => {
      box.current = nativeEvent.layout.width;
      if (small && box.current > fit.within + 1) setFit({ key, scale: 1, within: 0 }); // token-dışı: yuvarlama payı
    },
  };
  return { type: small ? fitType(given, fontScale, fit.scale) : given, lines };
}

/** Yazıyı ve satırını ekranda `fit` katına indirir. */
export const fitType = (type: TypeStyle, fontScale: number, fit: number): TypeStyle =>
  fit < 1 ? { ...type, fontSize: shrinkText(type.fontSize, fontScale, fit), lineHeight: shrinkText(type.lineHeight, fontScale, fit) } : type;
