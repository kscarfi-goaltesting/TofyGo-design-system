import { use } from 'react';
import { StyleSheet, Text } from 'react-native';
import { BreadcrumbsTexts, useMessages, type BreadcrumbsProps as CoreBreadcrumbsProps } from '@ds/core';
import { ArrowLeftIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { RowContext, useFitItem } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';

export interface BreadcrumbsProps extends CoreBreadcrumbsProps, NativeProps {}

/** Telefonda yolun tamamı çizilmez: bir üst sayfaya dönen tek başlık. Üstte sayfa yoksa çizilmez. */
export function Breadcrumbs({ items, onPress, size = 'md', testID, style, ref }: BreadcrumbsProps) {
  const t = useTokens();
  const messages = useMessages(BreadcrumbsTexts);
  const fitItem = useFitItem();
  const row = use(RowContext);
  const parent = items.at(-2);
  if (!parent) return null;
  const token = t.breadcrumbs;
  const height = token.height[size];
  return (
    <PressBox
      ref={ref}
      testID={testID}
      still
      moment="back"
      onPress={() => onPress?.(parent.id)}
      aria-label={messages.backTo(parent.label)}
      pressedFill={token.pressed}
      radius={token.radius}
      touch={{ height }}
      // Ok sayfanın kenarıyla hizalıdır; basılı ton dışarı taşar.
      style={[fitItem, styles.back, row === 'aligned' && styles.held, { gap: token.gap, minHeight: height, paddingHorizontal: token.padding, marginHorizontal: -token.padding }, style]}
    >
      <InkContext value={token.text.link}>
        <Icon icon={ArrowLeftIcon} tone="inherit" />
      </InkContext>
      <Text style={[token.type[size], styles.label, { color: token.text.link }]}>{parent.label}</Text>
    </PressBox>
  );
}

const styles = StyleSheet.create({
  back: { flexDirection: 'row', alignItems: 'center' },
  // Yalnızca ortalanan dizide: orada sınır olmazsa uzun ad taşar. Başka yerde bu sınır, basılı tonun taşan payını addan düşerdi.
  held: { maxWidth: '100%' },
  label: { flexShrink: 1, textDecorationLine: 'underline' },
});
