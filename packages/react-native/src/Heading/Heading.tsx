import { Text as NativeText, type TextStyle } from 'react-native';
import type { HeadingLevel, HeadingProps as CoreHeadingProps, HeadingSize } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import { useAtLeast, useRowItem } from '../internal/container.tsx';
import { useDisplayType } from '../internal/font-line.ts';
import { InTextContext, useInk } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { useWholeWords } from '../internal/whole-words.ts';

export interface HeadingProps extends CoreHeadingProps, NativeProps<TextStyle> {}

const sizeOf = (level: HeadingLevel): HeadingSize => (level === 1 ? 'display' : level === 2 ? 'title' : 'card');

/** iOS ve Android başlık düzeyini okumaz, yalnızca "başlık" der; düzey web'de ve görünen boyda kullanılır. */
export function Heading({ children, level, size = sizeOf(level), align, lang, testID, style, ref }: HeadingProps) {
  const t = useTokens();
  const ink = useInk();
  const wide = useAtLeast('lg');
  const token = t.type[size][wide ? 'wide' : 'narrow'];
  const { scale, onTextLayout } = useWholeWords(children, token.fontSize);
  const type = scale < 1 ? { ...token, fontSize: token.fontSize * scale, lineHeight: token.lineHeight * scale } : token;
  const displayType = useDisplayType(type);
  const rowItem = useRowItem();
  return (
    <NativeText
      ref={ref}
      testID={testID}
      role="heading"
      aria-level={level}
      accessibilityLanguage={lang}
      // Son satırda tek kelime kalmaz: Android satırları dengeler, iOS kelimeyi aşağı iter.
      textBreakStrategy="balanced"
      lineBreakStrategyIOS="push-out"
      onTextLayout={onTextLayout}
      style={[displayType, { color: ink, textAlign: align === 'center' ? 'center' : 'auto' }, rowItem, style]}
    >
      <InTextContext value={type}>{children}</InTextContext>
    </NativeText>
  );
}
