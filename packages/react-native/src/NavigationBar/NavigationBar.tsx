import { use, useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { NavigationBarTexts, useMessages, warnOnce, type NavigationBarProps as CoreNavigationBarProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { NavigationButton, useNavigationSize } from '../internal/navigation.tsx';
import { useOrigin } from '../internal/origin.tsx';
import { useMergedRef } from '../internal/refs.ts';
import { SteadyContext } from '../internal/screen.ts';

export interface NavigationBarProps extends CoreNavigationBarProps, NativeProps {}

export function NavigationBar({ label, items, value, onChange, size: asked, testID, style, ref }: NavigationBarProps) {
  const t = useTokens();
  const messages = useMessages(NavigationBarTexts);
  const size = useNavigationSize(asked);
  const insets = use(SafeAreaInsetsContext);
  const steady = use(SteadyContext);
  const token = t.navigationBar;
  const [words, setWords] = useState<Readonly<Record<string, number>>>({});
  const [listWidth, setListWidth] = useState<number>();
  const { width } = useWindowDimensions();
  // Yan pay telefon daraldıkça kelimelere yer bırakır.
  const edge = Math.min(token.edge, Math.max(0, (width - token.narrow) / 2));
  const [start, end] = [Math.max(edge, insets?.left ?? 0), Math.max(edge, insets?.right ?? 0)];
  const needs = items.map(({ label: name }) => Math.max(t.size.touch, Math.min(words[name] ?? 0, width - 2 * edge)));
  // Taban 0 kalırsa Yoga satırın bölündüğünü görmez: ilk satırı bütün çubuk kadar uzatır, ikincisi çubuğun dışına düşer.
  const wraps = needs.reduce((sum, need) => sum + need, token.gap * (items.length - 1)) > (listWidth ?? Math.min(width - start - end, t.size.content.default));
  if (items.length < 3 || items.length > 5) warnOnce('NavigationBar:items', `NavigationBar üç ile beş öğe taşır, ${items.length} öğe verildi. Fazlası sayfanın içinde durur.`);
  return (
    <Animated.View
      ref={useMergedRef(ref, useOrigin('bar').ref)}
      testID={testID}
      style={[
        {
          paddingTop: token.padding,
          paddingBottom: Math.max(token.padding, insets?.bottom ?? 0),
          paddingLeft: start,
          paddingRight: end,
          borderTopWidth: t.lineWidth.divider,
          borderTopColor: t.navigation.border,
          backgroundColor: t.navigation.fill,
        },
        steady,
        style,
      ]}
    >
      {/* Görünmeyen ölçü: her öğenin en geniş kelimesi. Tarayıcıdaki önizleme eni tam sayıya yuvarlar; yarım nokta onun payıdır. */}
      <View aria-hidden style={styles.ruler}>
        {items.map(({ label: name }) => (
          <Text key={name} style={token.type[size]} onLayout={({ nativeEvent: { layout } }) => setWords((all) => ({ ...all, [name]: layout.width + 0.5 }))}>
            {name.replaceAll(' ', '\n')}
          </Text>
        ))}
      </View>
      {/*
       * Geniş ekranda öğeler birbirinden kopmaz, ortada toplanır. Kelime hiçbir telefonda ortadan bölünmez:
       * uzun kelime yanındakilerden yer alır, büyük yazıda öğeler ikinci satıra iner.
       */}
      <View role="tablist" aria-label={label ?? messages.label} onLayout={({ nativeEvent: { layout } }) => setListWidth(layout.width)} style={[styles.list, { gap: token.gap, maxWidth: t.size.content.default }]}>
        {items.map(({ id, icon, selectedIcon, label: name, notice }, index) => (
          <View key={id} style={[styles.cell, { minWidth: needs[index], width: wraps ? needs[index] : 0 }]}>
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
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  list: { flexDirection: 'row', flexWrap: 'wrap', width: '100%', alignSelf: 'center' },
  cell: { flexGrow: 1, flexShrink: 1, maxWidth: '100%' },
  ruler: { position: 'absolute', opacity: 0, alignItems: 'flex-start', pointerEvents: 'none' },
});
