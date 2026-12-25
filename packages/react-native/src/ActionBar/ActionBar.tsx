import { use } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import type { ActionBarProps as CoreActionBarProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { ContainerScope, RowContext, useContainer } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface ActionBarProps extends CoreActionBarProps, NativeProps {}

/** Native'de altta kalmasını yeri sağlar: kayan içeriğin dışında, SafeAreaScreen ya da KeyboardAwareForm'un `footer`'ında durur. */
export function ActionBar({ children, secondary, sticky = true, testID, style, ref }: ActionBarProps) {
  const t = useTokens();
  const token = t.actionBar;
  const insets = use(SafeAreaInsetsContext);
  const [left, right] = [Math.max(token.padding, insets?.left ?? 0), Math.max(token.padding, insets?.right ?? 0)];
  const { reached, onLayout } = useContainer(left + right);
  const wide = reached.includes('md');
  return (
    <View
      ref={ref}
      testID={testID}
      onLayout={onLayout}
      style={[
        {
          paddingTop: token.padding,
          paddingBottom: Math.max(token.padding, insets?.bottom ?? 0),
          paddingLeft: left,
          paddingRight: right,
        },
        sticky && { borderTopWidth: t.lineWidth.divider, borderTopColor: token.border, backgroundColor: token.fill },
        style,
      ]}
    >
      <ContainerScope reached={reached}>
        <View style={[styles.row, { gap: token.gap, maxWidth: t.size.content.default }]}>
          {/* Dar kapta ana buton satırda kalan bütün yeri alır; ikincisi sığmazsa üst satıra çıkar ve orayı doldurur. */}
          <RowContext value={wide ? false : 'fill'}>
            {secondary && <View style={wide ? styles.own : styles.secondary}>{secondary}</View>}
            <View style={wide ? styles.end : styles.main}>{children}</View>
          </RowContext>
        </View>
      </ContainerScope>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', width: '100%', alignSelf: 'center' },
  own: { maxWidth: '100%' },
  end: { maxWidth: '100%', marginStart: 'auto' },
  // Kendileri satır değildir: içi büyüyen satırı Yoga tam genişlikte ölçer, sığan iki butona iki satırlık yer ayırır.
  secondary: { flexGrow: 1, flexShrink: 1, maxWidth: '100%' },
  main: { flexGrow: 999, flexShrink: 1, maxWidth: '100%' },
});
