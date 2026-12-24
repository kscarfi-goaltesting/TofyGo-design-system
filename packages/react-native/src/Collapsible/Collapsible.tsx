import { StyleSheet, Text, View } from 'react-native';
import { useDisclosure, type CollapsibleProps as CoreCollapsibleProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import { useRowItem } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { SectionArrow, SectionBody } from '../internal/section.tsx';

export interface CollapsibleProps extends CoreCollapsibleProps, NativeProps {}

export function Collapsible({ label, openLabel = label, children, open, defaultOpen, onOpenChange, testID, style, ref }: CollapsibleProps) {
  const { isOpen, toggle } = useDisclosure({ open, defaultOpen, onOpenChange });
  const t = useTokens();
  const rowItem = useRowItem();
  const token = t.collapsible;
  return (
    <View ref={ref} testID={testID} style={[rowItem, style]}>
      {/* Yazı kabın öbür içeriğiyle hizalıdır; basılı zemin iki yana taşar. */}
      <PressBox
        onPress={toggle}
        aria-expanded={isOpen}
        pressedFill={token.pressed}
        radius={token.radius}
        touch={{ height: token.height }}
        style={[styles.trigger, { gap: token.gap, minHeight: token.height, marginHorizontal: -token.bleed, paddingHorizontal: token.bleed }]}
      >
        <InkContext value={token.text}>
          <Text style={[token.type, styles.label, { color: token.text }]}>{isOpen ? openLabel : label}</Text>
          <SectionArrow isOpen={isOpen} />
        </InkContext>
      </PressBox>
      <SectionBody isOpen={isOpen} label={label} style={{ paddingTop: t.space.xs }}>
        {children}
      </SectionBody>
    </View>
  );
}

const styles = StyleSheet.create({
  trigger: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', maxWidth: '100%' },
  label: { flexShrink: 1 },
});
