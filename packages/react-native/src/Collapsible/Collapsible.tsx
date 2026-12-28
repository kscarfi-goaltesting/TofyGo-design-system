import { StyleSheet, Text, View } from 'react-native';
import { letterWidth, useDisclosure, type CollapsibleProps as CoreCollapsibleProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { useRowItem } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { SectionArrow, SectionBody } from '../internal/section.tsx';
import { useWholeWords } from '../internal/whole-words.ts';

export interface CollapsibleProps extends CoreCollapsibleProps, NativeProps {}

export function Collapsible({ label, openLabel = label, children, open, defaultOpen, onOpenChange, testID, style, ref }: CollapsibleProps) {
  const { isOpen, toggle } = useDisclosure({ open, defaultOpen, onOpenChange });
  const t = useTokens();
  const rowItem = useRowItem();
  const token = t.collapsible;
  const words = isOpen ? openLabel : label;
  const { type, lines } = useWholeWords(words, token.type, letterWidth);
  return (
    <View ref={ref} testID={testID} style={[rowItem, style]}>
      {/* Yazı kabın öbür içeriğiyle hizalıdır; basılı zemin iki yana taşar. Satır, taşan payı kabın eninden saymaz: yüzdeli tavan yazıyı o pay kadar sıkardı. */}
      <View style={styles.row}>
        <PressBox
          onPress={toggle}
          aria-expanded={isOpen}
          pressedFill={token.pressed}
          radius={token.radius}
          touch={{ height: token.height }}
          style={[styles.trigger, { gap: token.gap, minHeight: token.height, marginHorizontal: -token.bleed, paddingHorizontal: token.bleed }]}
        >
          <InkContext value={token.text}>
            <Text {...lines} style={[type, styles.label, { color: token.text }]}>
              {words}
            </Text>
            <SectionArrow isOpen={isOpen} />
          </InkContext>
        </PressBox>
      </View>
      <SectionBody isOpen={isOpen} onOpen={toggle} label={label} style={{ paddingTop: t.space.xs }}>
        {children}
      </SectionBody>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  trigger: { flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  label: { flexShrink: 1 },
});
