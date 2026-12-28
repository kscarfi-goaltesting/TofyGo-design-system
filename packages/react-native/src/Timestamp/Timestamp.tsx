import { use } from 'react';
import { Text as NativeText, type TextStyle } from 'react-native';
import { instantOf, timestampText, TimestampTexts, useLocale, useMessages, type TimestampProps as CoreTimestampProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { useRowItem } from '../internal/container.tsx';
import { InTextContext, TypeContext, useInk } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { useReaderNow } from '../internal/reader-now.ts';

export interface TimestampProps extends CoreTimestampProps, NativeProps<TextStyle> {}

export function Timestamp({ value, format = 'relative', size, lowercase, tone, testID, style, ref }: TimestampProps) {
  const t = useTokens();
  const { locale } = useLocale();
  const texts = useMessages(TimestampTexts);
  const ink = useInk();
  const rowItem = useRowItem();
  // Cümlenin içindeyken boyu ve rengi cümleden gelir. Dışında boyunu kap verir, o da yoksa kendisi.
  const alone = use(InTextContext) === null;
  const around = use(TypeContext) ?? t.type.body;
  const now = useReaderNow(format === 'relative');
  const at = instantOf(value);
  const readable = !Number.isNaN(at.getTime());
  return (
    <NativeText
      ref={ref}
      testID={testID}
      accessibilityHint={readable && format !== 'full' ? timestampText(at, now, 'full', locale, texts) : undefined}
      style={[alone && [rowItem, { color: ink, maxWidth: t.measure }], (alone || size) && (size ? t.type[size] : around), tone === 'soft' && { color: t.text.soft }, style]}
    >
      {readable && timestampText(at, now, format, locale, texts, lowercase)}
    </NativeText>
  );
}
