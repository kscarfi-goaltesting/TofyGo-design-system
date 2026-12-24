import { Text, View } from 'react-native';
import { DescriptionListTexts, useMessages, type DescriptionListProps as CoreDescriptionListProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import { ContainerScope, useContainer, useRowItem } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface DescriptionListProps extends CoreDescriptionListProps, NativeProps {}

export function DescriptionList({ items, emptyText, size = 'md', testID, style, ref }: DescriptionListProps) {
  const t = useTokens();
  const messages = useMessages(DescriptionListTexts);
  const { reached, onLayout } = useContainer();
  const rowItem = useRowItem();
  const list = t.descriptionList;
  const beside = reached.includes('sm');
  return (
    <View ref={ref} testID={testID} onLayout={onLayout} style={[rowItem, style]}>
      <ContainerScope reached={reached}>
        {items.map(({ id, term, description }, index) => {
          const empty = description === null || description === '';
          const plain = empty || typeof description === 'string' || typeof description === 'number';
          return (
            <View
              key={id}
              // Düz yazıda ad ve değer tek durakta okunur; içinde bağlantı varsa bağlantı ayrı kalır.
              accessible={plain}
              style={[
                { gap: beside ? t.space.md : list.gap, paddingVertical: list.paddingBlock[size], flexDirection: beside ? 'row' : 'column', alignItems: beside ? 'baseline' : 'stretch' },
                index > 0 && { borderTopWidth: t.lineWidth.divider, borderTopColor: list.divider },
              ]}
            >
              <Text style={[list.termType[size], { color: list.soft }, beside && { width: list.term }]}>{term}</Text>
              {plain ? (
                <Text style={[list.type[size], { color: empty ? list.soft : list.text }, beside && { flex: 1 }]}>{empty ? (emptyText ?? messages.empty) : description}</Text>
              ) : (
                <View style={beside && { flex: 1 }}>{description}</View>
              )}
            </View>
          );
        })}
      </ContainerScope>
    </View>
  );
}
