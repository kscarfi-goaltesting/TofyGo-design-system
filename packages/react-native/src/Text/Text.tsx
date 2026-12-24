import { Text as NativeText, type TextStyle } from 'react-native';
import { realLimit, type TextProps as CoreTextProps, type TextSize } from '@tofygo/core';
import type { Tokens, TypeStyle } from '@tofygo/tokens/native';
import { useTokens } from '../TofyProvider/context.ts';
import { useRowItem } from '../internal/container.tsx';
import { InTextContext, useInk } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface TextProps extends CoreTextProps, NativeProps<TextStyle> {}

const typeOf = (t: Tokens, size: TextSize, strong: boolean | undefined): TypeStyle => {
  if (strong && size === 'body') return t.type.bodyStrong;
  if (strong && size === 'helper') return t.type.helperStrong;
  return t.type[size];
};

export function Text({ children, size = 'body', strong, tone = 'default', align = 'start', lang, maxLines, testID, style, ref }: TextProps) {
  const t = useTokens();
  const ink = useInk();
  const rowItem = useRowItem();
  const type = typeOf(t, size, strong);
  return (
    <NativeText
      ref={ref}
      testID={testID}
      accessibilityLanguage={lang}
      numberOfLines={realLimit(maxLines)}
      style={[
        rowItem,
        type,
        { color: tone === 'soft' ? t.text.soft : ink, maxWidth: t.measure, textAlign: align === 'start' ? 'auto' : align === 'end' ? 'right' : 'center' },
        align === 'center' && { alignSelf: 'center' },
        align === 'end' && { alignSelf: 'flex-end' },
        style,
      ]}
    >
      <InTextContext value={type}>{children}</InTextContext>
    </NativeText>
  );
}
