import { use, type ReactNode } from 'react';
import { Text as NativeText, type StyleProp, type TextProps as NativeTextProps, type TextStyle } from 'react-native';
import { letterWidth, realLimit, type TextProps as CoreTextProps, type TextSize } from '@ds/core';
import type { Tokens, TypeStyle } from '@ds/tokens/native';
import { useTokens } from '../AppProvider/context.ts';
import { useRowItem } from '../internal/container.tsx';
import { InTextContext, useInk } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { useWholeWords } from '../internal/whole-words.ts';

export interface TextProps extends CoreTextProps, NativeProps<TextStyle> {}

const typeOf = (t: Tokens, size: TextSize, strong: boolean | undefined): TypeStyle => {
  if (strong && size === 'body') return t.type.bodyStrong;
  if (strong && size === 'helper') return t.type.helperStrong;
  return t.type[size];
};

/** Çevresi zaten kalınsa vurgu bir şey değiştirmez: başlığın içindeki parça başlığın yazısında kalır. */
const partOf = (t: Tokens, around: TypeStyle, strong: boolean | undefined): TypeStyle =>
  strong && around.fontFamily === t.type.body.fontFamily ? { ...around, fontFamily: t.type.bodyStrong.fontFamily } : around;

interface WordProps extends Omit<NativeTextProps, 'style'>, NativeProps<TextStyle> {
  children: ReactNode;
  type: TypeStyle;
  styleOf: (type: TypeStyle) => StyleProp<TextStyle>;
}

/** Öğretilen kelime ortadan bölünmez: sığmazsa yazı küçülür. */
function Word({ children, type: given, styleOf, ...rest }: WordProps) {
  const { type, onTextLayout } = useWholeWords(children, given, letterWidth);
  return (
    <NativeText {...rest} onTextLayout={onTextLayout} style={styleOf(type)}>
      <InTextContext value={type}>{children}</InTextContext>
    </NativeText>
  );
}

export function Text({ children, size = 'body', strong, tone = 'default', align = 'start', lang, maxLines, testID, style, ref }: TextProps) {
  const t = useTokens();
  const ink = useInk();
  const rowItem = useRowItem();
  // Cümlenin içindeki parça boyunu çevresinden alır: sorudaki vurgu soru boyunda kalır.
  const around = use(InTextContext);
  const type = around && size === 'body' ? partOf(t, around, strong) : typeOf(t, size, strong);
  const styleOf = (shown: TypeStyle): StyleProp<TextStyle> => [
    rowItem,
    shown,
    { color: tone === 'soft' ? t.text.soft : ink, maxWidth: t.measure, textAlign: align === 'start' ? 'auto' : align === 'end' ? 'right' : 'center' },
    align === 'center' && { alignSelf: 'center' },
    align === 'end' && { alignSelf: 'flex-end' },
    style,
  ];
  if (size === 'word')
    return (
      <Word ref={ref} testID={testID} accessibilityLanguage={lang} numberOfLines={realLimit(maxLines)} type={type} styleOf={styleOf}>
        {children}
      </Word>
    );
  return (
    <NativeText ref={ref} testID={testID} accessibilityLanguage={lang} numberOfLines={realLimit(maxLines)} style={styleOf(type)}>
      <InTextContext value={type}>{children}</InTextContext>
    </NativeText>
  );
}
