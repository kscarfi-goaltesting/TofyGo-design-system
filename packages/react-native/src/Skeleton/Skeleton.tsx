import { StyleSheet, View, type DimensionValue } from 'react-native';
import Animated from 'react-native-reanimated';
import { clampNumber, useLoadingDelay, type SkeletonProps as CoreSkeletonProps } from '@ds/core';
import type { TypeStyle } from '@ds/tokens/native';
import { useTokens } from '../AppProvider/context.ts';
import { useLiveRegion } from '../internal/announce.ts';
import { useWideItem } from '../internal/container.tsx';
import { LineBox } from '../internal/line-box.tsx';
import { animate } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { usePill } from '../internal/pill.ts';
import { fromTokens } from '../internal/styles.ts';

export interface SkeletonProps extends CoreSkeletonProps, NativeProps {}

/** Yükleme uzarsa yer tutucu yavaşça nefes alır: ekran donmamıştır. Hızlı gelen içerik bunu hiç görmez. */
const breath = fromTokens((t) => animate([{ '0%': { opacity: 1 }, '50%': { opacity: t.skeleton.breath }, '100%': { opacity: 1 } }, t.motion.loading, { loop: true }]));

export function Skeleton({ kind = 'text', shape, count: rows = kind === 'text' ? 3 : 1, label, testID, style, ref }: SkeletonProps) {
  const t = useTokens();
  const count = clampNumber(rows, { min: 1 });
  // Yazının, resmin ve satırın yeri kabın enindedir. Profil resminin ve butonun kendi eni vardır, yan yana dizide kalan yeri almaz.
  const wide = useWideItem();
  const item = kind === 'avatar' || kind === 'button' ? styles.own : wide;
  const waiting = useLoadingDelay(true) === 'waiting';
  const said = waiting ? undefined : label;
  const region = useLiveRegion(said);
  const fill = t.skeleton.fill;
  const row = t.listItem;
  const button = usePill(shape, t.skeleton.button.default, t.skeleton.buttonRadius.default);

  // Satırın boyu yazının satır yüksekliğidir ve telefonun yazı ayarıyla büyür, çizgi ortasında durur.
  const line = (type: TypeStyle, width: DimensionValue, key: number | string, height = t.skeleton.line) => (
    <LineBox key={key} type={type}>
      <View style={{ width, height, borderRadius: t.radius.bar, backgroundColor: fill }} />
    </LineBox>
  );
  const block = (width: number, height: number, borderRadius: number) => <View style={[styles.block, { width, height, borderRadius, backgroundColor: fill }]} />;

  return (
    <Animated.View
      ref={ref as never}
      testID={testID}
      {...(said ? { ...region, accessible: true, role: 'status', 'aria-label': said, 'aria-busy': true } : { 'aria-hidden': true })}
      style={[kind === 'row' && { gap: row.rowGap }, item, !waiting && breath(t), style]}
    >
      {kind === 'text' && Array.from({ length: count }, (_, index) => line(t.type.body, count > 1 && index === count - 1 ? '60%' : '100%', index))}
      {kind === 'heading' && line(t.type.card.narrow, '60%', 'heading', t.skeleton.heading)}
      {kind === 'image' && <View style={[styles.image, { borderRadius: t.radius.inner, backgroundColor: fill }]} />}
      {kind === 'avatar' && block(t.avatar.size.md, t.avatar.size.md, t.avatar.radius.md)}
      {kind === 'button' && block(t.skeleton.buttonWidth, t.skeleton.button.default, button.radius)}
      {kind === 'row' &&
        Array.from({ length: count }, (_, index) => (
          <View key={index} style={[styles.row, { gap: row.gap.default, paddingVertical: row.paddingBlock.default }]}>
            {block(row.tile.default, row.tile.default, row.tileRadius)}
            <View style={styles.text}>
              {line(row.title.default, '40%', 'title')}
              {line(row.description.default, '70%', 'description')}
            </View>
          </View>
        ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  own: { flexShrink: 0, maxWidth: '100%' },
  block: { flexShrink: 0, maxWidth: '100%', borderCurve: 'continuous' },
  image: { width: '100%', aspectRatio: 4 / 3 },
  row: { flexDirection: 'row', alignItems: 'center' },
  text: { flex: 1, minWidth: 0 },
});
