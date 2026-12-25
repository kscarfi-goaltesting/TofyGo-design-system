import { StyleSheet, Text, View } from 'react-native';
import { letterWidth, useSections, type AccordionProps as CoreAccordionProps } from '@ds/core';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { restOfRow, useRowItem } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { InkContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { SectionArrow, SectionBody } from '../internal/section.tsx';
import { useWholeWords } from '../internal/whole-words.ts';

export interface AccordionProps extends CoreAccordionProps, NativeProps {}

interface SectionProps {
  item: AccordionProps['items'][number];
  size: NonNullable<AccordionProps['size']>;
  isOpen: boolean;
  onToggle: () => void;
}

function Section({ item: { title, content, icon, disabled: off }, size, isOpen, onToggle }: SectionProps) {
  const disabled = useDisabled(off);
  const t = useTokens();
  const token = t.accordion;
  const ink = disabled ? token.text.disabled : token.text.default;
  const { type, onTextLayout } = useWholeWords(title, token.title[size], letterWidth);
  return (
    <>
      <PressBox
        still
        onPress={onToggle}
        inactive={disabled}
        aria-expanded={isOpen}
        pressedFill={token.pressed}
        radius={token.radius}
        touch={{ height: token.height[size] }}
        style={[
          styles.row,
          { gap: token.gap[size], minHeight: token.height[size], marginVertical: token.rowGap, paddingVertical: token.paddingBlock, paddingHorizontal: token.bleed, marginHorizontal: -token.bleed },
        ]}
      >
        {(presses) => (
          <>
            {icon && (
              <InkContext value={disabled ? ink : token.icon.default}>
                <Icon icon={icon} tone="inherit" playKey={presses} />
              </InkContext>
            )}
            <Text onTextLayout={onTextLayout} style={[type, styles.title, { color: ink }]}>
              {title}
            </Text>
            <InkContext value={disabled ? ink : token.arrow}>
              <SectionArrow isOpen={isOpen} />
            </InkContext>
          </>
        )}
      </PressBox>
      <SectionBody isOpen={isOpen} label={title} style={{ paddingBottom: token.contentGap }}>
        {content}
      </SectionBody>
    </>
  );
}

export function Accordion({ items, multiple, value, defaultValue, onChange, size = 'md', testID, style, ref }: AccordionProps) {
  const sections = useSections({ value, defaultValue, onChange, multiple });
  const t = useTokens();
  const rowItem = useRowItem();
  return (
    <View ref={ref} testID={testID} style={[rowItem, style]}>
      {items.map((item, index) => (
        <View key={item.id} style={index > 0 && { borderTopWidth: t.lineWidth.divider, borderTopColor: t.accordion.line }}>
          <Section item={item} size={size} isOpen={sections.isOpen(item.id)} onToggle={() => sections.toggle(item.id)} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  title: restOfRow,
});
