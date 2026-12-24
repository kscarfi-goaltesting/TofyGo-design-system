import { StyleSheet, useWindowDimensions, View, type DimensionValue } from 'react-native';
import { useLoadingDelay, type SkeletonProps as CoreSkeletonProps } from '@tofygo/core';
import type { TypeStyle } from '@tofygo/tokens/native';
import { useTokens } from '../TofyProvider/context.ts';
import { useRowItem } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface SkeletonProps extends CoreSkeletonProps, NativeProps {}

export function Skeleton({ shape = 'text', count = shape === 'text' ? 3 : 1, label, testID, style, ref }: SkeletonProps) {
  const t = useTokens();
  const rowItem = useRowItem();
  const { fontScale } = useWindowDimensions();
  const waiting = useLoadingDelay(true) === 'waiting';
  const fill = t.skeleton.fill;
  const row = t.listItem;

  // Satırın boyu yazının satır yüksekliğidir ve telefonun yazı ayarıyla büyür, çizgi ortasında durur.
  const line = (type: TypeStyle, width: DimensionValue, key: number | string, height = t.skeleton.line) => (
    <View key={key} style={[styles.line, { height: type.lineHeight * fontScale }]}>
      <View style={{ width, height, borderRadius: t.radius.full, backgroundColor: fill }} />
    </View>
  );
  const block = (width: number, height: number, borderRadius: number) => <View style={[styles.block, { width, height, borderRadius, backgroundColor: fill }]} />;

  return (
    <View
      ref={ref}
      testID={testID}
      {...(label && !waiting ? { accessible: true, role: 'status', 'aria-label': label, 'aria-live': 'polite', 'aria-busy': true } : { 'aria-hidden': true })}
      style={[shape === 'row' && { gap: row.rowGap }, rowItem, style]}
    >
      {shape === 'text' && Array.from({ length: count }, (_, index) => line(t.type.body, count > 1 && index === count - 1 ? '60%' : '100%', index))}
      {shape === 'heading' && line(t.type.card.narrow, '60%', 'heading', t.skeleton.heading)}
      {shape === 'image' && <View style={[styles.image, { borderRadius: t.radius.inner, backgroundColor: fill }]} />}
      {shape === 'avatar' && block(t.avatar.size.md, t.avatar.size.md, t.avatar.radius.md)}
      {shape === 'button' && block(t.skeleton.buttonWidth, t.skeleton.button.default, t.skeleton.buttonRadius.default)}
      {shape === 'row' &&
        Array.from({ length: count }, (_, index) => (
          <View key={index} style={[styles.row, { gap: row.gap.default, paddingVertical: row.paddingBlock.default }]}>
            {block(row.tile.default, row.tile.default, row.tileRadius)}
            <View style={styles.text}>
              {line(row.title.default, '40%', 'title')}
              {line(row.description.default, '70%', 'description')}
            </View>
          </View>
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  line: { justifyContent: 'center' },
  block: { flexShrink: 0, maxWidth: '100%', borderCurve: 'continuous' },
  image: { width: '100%', aspectRatio: 4 / 3 },
  row: { flexDirection: 'row', alignItems: 'center' },
  text: { flex: 1, minWidth: 0 },
});
