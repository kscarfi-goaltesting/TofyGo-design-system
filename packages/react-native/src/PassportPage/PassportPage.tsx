import { StyleSheet, View } from 'react-native';
import { arrangeStamps, PassportPageTexts, useMessages, usePassportOpening, type PassportPageProps as CorePassportPageProps } from '@ds/core';
import { Heading } from '../Heading/Heading.tsx';
import { Text } from '../Text/Text.tsx';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { Passport } from '../internal/passport.tsx';

export interface PassportPageProps extends CorePassportPageProps, NativeProps {}

export function PassportPage({ title, stamps, newStamp, onPressStamp, size = 'lg', children, testID, style, ref }: PassportPageProps) {
  const messages = useMessages(PassportPageTexts);
  const token = useTokens().passportPage;
  const count = stamps.filter(({ stamped }) => stamped).length;
  // Yeni damga sayfa yatışınca iner; o ana dek yeri boştur.
  const settled = usePassportOpening(useReducedMotion());
  // Elle basılan ve altında iş duran sayfada damgalar ikişerdir: yanına ya da altına ne gelirse gelsin izin yeri değişmez.
  const paired = !!children || stamps.some(({ mark }) => mark);
  return (
    <Passport
      ref={ref}
      testID={testID}
      style={style}
      label={title}
      stamps={paired ? arrangeStamps(stamps) : stamps}
      paired={paired}
      newStamp={newStamp}
      onPressStamp={onPressStamp}
      size={size}
      settled={settled}
      head={
        // Sayfanın adı solda, damga sayısı sağda. Sığmazsa sayı alta iner.
        <View style={[styles.head, { gap: token.headGap }]}>
          <Heading level={2} style={styles.within}>
            {title}
          </Heading>
          <Text tone="soft" style={styles.within}>
            {count === 0 ? messages.empty : messages.count(count)}
          </Text>
        </View>
      }
      work={children}
    />
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between' },
  within: { maxWidth: '100%' },
});
