import { use } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { NavigationBarTexts, useMessages, warnOnce, type NavigationBarProps as CoreNavigationBarProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { NavigationButton, useNavigationSize } from '../internal/navigation.tsx';

export interface NavigationBarProps extends CoreNavigationBarProps, NativeProps {}

export function NavigationBar({ label, items, value, onChange, size: asked, testID, style, ref }: NavigationBarProps) {
  const t = useTokens();
  const messages = useMessages(NavigationBarTexts);
  const size = useNavigationSize(asked);
  const insets = use(SafeAreaInsetsContext);
  const token = t.navigationBar;
  if (items.length < 3 || items.length > 5) warnOnce('NavigationBar:items', `NavigationBar üç ile beş öğe taşır, ${items.length} öğe verildi. Fazlası sayfanın içinde durur.`);
  return (
    <View
      ref={ref}
      testID={testID}
      style={[
        {
          paddingTop: token.padding,
          paddingBottom: Math.max(token.padding, insets?.bottom ?? 0),
          paddingLeft: Math.max(token.padding, insets?.left ?? 0),
          paddingRight: Math.max(token.padding, insets?.right ?? 0),
          borderTopWidth: t.lineWidth.divider,
          borderTopColor: t.navigation.border,
          backgroundColor: t.navigation.fill,
        },
        style,
      ]}
    >
      {/* Geniş ekranda öğeler birbirinden kopmaz, ortada toplanır. */}
      <View role="tablist" aria-label={label ?? messages.label} style={[styles.list, { gap: token.gap, maxWidth: t.size.content.default }]}>
        {items.map(({ id, icon, selectedIcon, label: name, notice }) => (
          <View key={id} style={styles.cell}>
            <NavigationButton
              upright
              icon={(id === value && selectedIcon) || icon}
              iconSize={size === 'lg' ? 'md' : 'sm'}
              label={name}
              notice={notice}
              selected={id === value}
              onPress={() => onChange?.(id)}
              type={token.type[size]}
              height={token.height[size]}
              inset={token.itemInset[size]}
              padding={token.itemPadding}
              gap={token.iconGap}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  list: { flexDirection: 'row', width: '100%', alignSelf: 'center' },
  cell: { flex: 1, minWidth: 0 },
});
