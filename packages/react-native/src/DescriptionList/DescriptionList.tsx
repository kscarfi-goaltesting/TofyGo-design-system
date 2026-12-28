import { Text, View } from 'react-native';
import { DescriptionListTexts, useMessages, type DescriptionListProps as CoreDescriptionListProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { ContainerScope, useBasisItem, useContainer } from '../internal/container.tsx';
import { TypeContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface DescriptionListProps extends CoreDescriptionListProps, NativeProps {}

export function DescriptionList({ items, emptyText, size = 'md', testID, style, ref }: DescriptionListProps) {
  const t = useTokens();
  const messages = useMessages(DescriptionListTexts);
  const { reached, onLayout } = useContainer();
  const place = useBasisItem(t.size.content.narrow);
  const list = t.descriptionList;
  const beside = reached.includes('sm');
  return (
    <View ref={ref} testID={testID} onLayout={onLayout} style={[place, style]}>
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
                <View style={beside && { flex: 1 }}>
                  <TypeContext value={list.type[size]}>{description}</TypeContext>
                </View>
              )}
            </View>
          );
        })}
      </ContainerScope>
    </View>
  );
}
