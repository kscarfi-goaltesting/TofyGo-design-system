import { ScrollView, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { ScrollAreaProps as CoreScrollAreaProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import { RowContext, useRowItem } from '../internal/container.tsx';
import { useEdges } from '../internal/edges.ts';
import { transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface ScrollAreaProps extends CoreScrollAreaProps, NativeProps {}

export function ScrollArea({ children, label, orientation = 'vertical', maxHeight = 'md', testID, style, ref }: ScrollAreaProps) {
  const t = useTokens();
  const rowItem = useRowItem();
  const vertical = orientation === 'vertical';
  const { before, after, scrolls, view } = useEdges(vertical);
  const { line, edge } = t.scrollArea;
  const fade = transition(t.motion.fade, 'opacity');
  return (
    // Çevre okunur, içindekiler tek tek gezilir.
    <View ref={ref} testID={testID} role="group" aria-label={label} style={[rowItem, style]}>
      <ScrollView
        horizontal={!vertical}
        nestedScrollEnabled
        persistentScrollbar
        // Kayan alan klavyeyle de kayar. Sığan alanda boş bir durak olmaz.
        tabIndex={scrolls ? 0 : undefined}
        style={vertical && { maxHeight: t.scrollArea.height[maxHeight] }}
        {...view}
      >
        <RowContext value={false}>{children}</RowContext>
      </ScrollView>
      <Animated.View style={[styles.edge, vertical ? { borderTopWidth: line } : { borderLeftWidth: line }, { borderColor: edge, opacity: before ? 1 : 0 }, fade]} aria-hidden />
      <Animated.View style={[styles.edge, vertical ? { borderBottomWidth: line } : { borderRightWidth: line }, { borderColor: edge, opacity: after ? 1 : 0 }, fade]} aria-hidden />
    </View>
  );
}

const styles = StyleSheet.create({ edge: { ...StyleSheet.absoluteFill, pointerEvents: 'none' } });
