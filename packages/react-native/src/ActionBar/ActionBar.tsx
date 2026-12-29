import { Children, use, useLayoutEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { useFresh, type ActionBarProps as CoreActionBarProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { ContainerScope, RowContext, useContainer } from '../internal/container.tsx';
import { useHeadroom } from '../internal/headroom.ts';
import { MovingGroup, useMoves } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { BarContext } from '../internal/screen.ts';

export interface ActionBarProps extends CoreActionBarProps, NativeProps {}

/** Native'de altta kalmasını yeri sağlar: kayan içeriğin dışında, SafeAreaScreen ya da KeyboardAwareForm'un `footer`'ında durur. */
export function ActionBar({ children, secondary, sticky = true, keepSpace = false, testID, style, ref }: ActionBarProps) {
  const t = useTokens();
  const token = t.actionBar;
  const insets = use(SafeAreaInsetsContext);
  const place = use(BarContext);
  const side = place?.side ?? token.padding;
  const [left, right] = [Math.max(side, insets?.left ?? 0), Math.max(side, insets?.right ?? 0)];
  const { reached, onLayout } = useContainer(left + right);
  const wide = reached.includes('md');
  const most = place?.width ?? t.size.content.default;
  // Yapılacak iş yoksa çubuk da yoktur; iş sonradan çıkınca çubuk alttan gelir, bitince oraya döner.
  const filled = Children.toArray(children).length > 0;
  const [, fresh] = useFresh(filled);
  const { arriving, exiting } = useMoves('bar');
  // FeedbackBar'da karakterin başına bırakılan yer: ekranın altındaki yuvada SafeAreaScreen bırakır.
  const leaveHeadroom = place?.leaveHeadroom;
  const head = useHeadroom();
  const tall = keepSpace && filled;
  useLayoutEffect(() => {
    leaveHeadroom?.(tall ? head : 0);
    return () => leaveHeadroom?.(0);
  }, [leaveHeadroom, tall, head]);
  const bar = filled && (
    <Animated.View
      ref={ref as never}
      exiting={exiting}
      testID={testID}
      onLayout={onLayout}
      style={[
        {
          paddingTop: token.padding,
          paddingBottom: Math.max(token.padding, insets?.bottom ?? 0),
          paddingLeft: left,
          paddingRight: right,
        },
        tall && !leaveHeadroom && { marginTop: head },
        sticky && { borderTopWidth: t.lineWidth.divider, borderTopColor: token.border, backgroundColor: token.fill },
        fresh && arriving,
        style,
      ]}
    >
      <ContainerScope reached={reached}>
        <View style={[styles.row, { gap: token.gap, maxWidth: most }]}>
          {/* Dar kapta ana buton satırda kalan bütün yeri alır; ikincisi sığmazsa üst satıra çıkar ve orayı doldurur. */}
          <RowContext value={wide ? false : 'fill'}>
            {secondary && <View style={wide ? styles.own : styles.secondary}>{secondary}</View>}
            <View style={wide ? styles.end : styles.main}>{children}</View>
          </RowContext>
        </View>
      </ContainerScope>
    </Animated.View>
  );
  return <MovingGroup>{bar}</MovingGroup>;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', width: '100%', alignSelf: 'center' },
  own: { maxWidth: '100%' },
  end: { maxWidth: '100%', marginStart: 'auto' },
  // Kendileri satır değildir: içi büyüyen satırı Yoga tam genişlikte ölçer, sığan iki butona iki satırlık yer ayırır.
  secondary: { flexGrow: 1, flexShrink: 1, maxWidth: '100%' },
  main: { flexGrow: 999, flexShrink: 1, maxWidth: '100%' },
});
