import { Children } from 'react';
import { PixelRatio, StyleSheet, useWindowDimensions, View } from 'react-native';
import { realLimit, type GridProps as CoreGridProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import { RowContext, useContainer, useRowItem } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { textScale } from '../internal/text-scale.ts';

export interface GridProps extends CoreGridProps, NativeProps {}

export function Grid({ children, itemWidth = 'md', maxColumns = Infinity, gap = 'sm', testID, style, ref }: GridProps) {
  const t = useTokens();
  const window = useWindowDimensions();
  const { width, onLayout } = useContainer();
  const rowItem = useRowItem();
  const space = t.space[gap];
  const across = width ?? window.width;
  // Yazı büyüyünce parça da genişler, sütun azalır: öğretilen kelime ortadan bölünmez.
  const least = t.grid.item[itemWidth] * Math.max(1, textScale(t.type.body.fontSize, window.fontScale));
  const columns = Math.max(1, Math.min(realLimit(maxColumns) ?? Infinity, Math.floor((across + space) / (least + space))));
  // Ekran noktasına yuvarlanır: toplam kabı bir kesir bile aşarsa son sütun alta düşer.
  const cell = Math.floor(((across - space * (columns - 1)) / columns) * PixelRatio.get()) / PixelRatio.get();
  return (
    <View ref={ref} testID={testID} onLayout={onLayout} style={[styles.grid, { gap: space }, rowItem, style]}>
      <RowContext value="cell">
        {Children.toArray(children).map((child, index) => (
          <View key={index} style={[styles.cell, { width: cell }]}>
            {child}
          </View>
        ))}
      </RowContext>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  // Yan yana dizi: içindeki kart hem gözün enini hem satırın boyunu doldurur.
  cell: { flexDirection: 'row' },
});
