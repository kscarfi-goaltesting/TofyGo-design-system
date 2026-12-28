import { ScrollView, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { ScrollAreaProps as CoreScrollAreaProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { RowContext, useRowItem } from '../internal/container.tsx';
import { useEdges } from '../internal/edges.ts';
import { noRing, useScrollRing } from '../internal/focus-ring.tsx';
import { transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface ScrollAreaProps extends CoreScrollAreaProps, NativeProps {}

export function ScrollArea({ children, label, orientation = 'vertical', maxHeight = 'md', testID, style, ref }: ScrollAreaProps) {
  const t = useTokens();
  const rowItem = useRowItem();
  const vertical = orientation === 'vertical';
  const { line, edge } = t.scrollArea;
  // Görünen yer içeriğin biraz dışına taşar: odak halkası ve satırın iki yana taşan seçili zemini kenarda kesilmez. İçerik yerinden oynamaz.
  const ring = t.offset.focus + t.lineWidth.focus;
  const side = vertical ? t.listItem.bleed + ring : ring;
  const { before, after, scrolls, view } = useEdges(vertical, ring);
  const fade = transition(t.motion.fade, 'opacity');
  const place = vertical ? { top: -ring, bottom: -ring } : { start: -ring };
  const { focus, ring: halo } = useScrollRing({ top: -ring, bottom: -ring, left: -side, right: vertical ? -side : 0 });
  return (
    // Çevre okunur, içindekiler tek tek gezilir.
    <View ref={ref} testID={testID} role="group" aria-label={label} style={[rowItem, style]}>
      <ScrollView
        horizontal={!vertical}
        nestedScrollEnabled
        persistentScrollbar
        // Kayan alan klavyeyle de kayar. Sığan alanda boş bir durak olmaz.
        tabIndex={scrolls ? 0 : undefined}
        {...focus}
        style={[noRing, { marginVertical: -ring, marginStart: -side, marginEnd: vertical ? -side : 0 }, vertical && { maxHeight: t.scrollArea.height[maxHeight] }]}
        contentContainerStyle={{ paddingVertical: ring, paddingHorizontal: side }}
        {...view}
      >
        <RowContext value={false}>{children}</RowContext>
      </ScrollView>
      <Animated.View style={[styles.edge, place, vertical ? { borderTopWidth: line } : { borderLeftWidth: line }, { borderColor: edge, opacity: before && !halo ? 1 : 0 }, fade]} aria-hidden />
      <Animated.View style={[styles.edge, place, vertical ? { borderBottomWidth: line } : { borderRightWidth: line }, { borderColor: edge, opacity: after && !halo ? 1 : 0 }, fade]} aria-hidden />
      {/* Odakta çizginin yerini halka alır. */}
      {halo}
    </View>
  );
}

const styles = StyleSheet.create({ edge: { position: 'absolute', top: 0, bottom: 0, start: 0, end: 0, pointerEvents: 'none' } });
