import { StyleSheet, View } from 'react-native';
import type { AspectRatioProps as CoreAspectRatioProps } from '@tofygo/core';
import { RowContext, useRowItem } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface AspectRatioProps extends CoreAspectRatioProps, NativeProps {}

export function AspectRatio({ children, ratio = '4:3', testID, style, ref }: AspectRatioProps) {
  const rowItem = useRowItem();
  const [across, down] = ratio.split(':').map(Number) as [number, number];
  return (
    <View ref={ref} testID={testID} style={[styles.frame, rowItem, style]}>
      {/* Oran en küçük boydur: içindeki yazı sığmazsa kap uzar. `aspectRatio` uzamaya izin vermezdi. */}
      <View style={{ paddingBottom: `${(100 * down) / across}%` }} />
      <View style={styles.content}>
        <RowContext value="cell">{children}</RowContext>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { flexDirection: 'row', width: '100%' },
  content: { flex: 1, flexDirection: 'row', minWidth: 0 },
});
