import { useState, type ReactNode, type Ref } from 'react';
import { StyleSheet, useWindowDimensions, View, type HostInstance, type LayoutChangeEvent } from 'react-native';
import type { ChoiceOption, FieldStatus } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import type { ChoiceSize } from './choice.tsx';
import { useRoom } from './room.ts';

export interface ChoiceListProps<Option> {
  options: readonly Option[];
  size: ChoiceSize;
  orientation: 'vertical' | 'horizontal';
  /** Düzeltilecek bir şey varsa tek tek kutular değil, seçimin tamamı çerçevelenir. */
  status: FieldStatus | undefined;
  testID?: string | undefined;
  ref?: Ref<HostInstance> | undefined;
  /** Bir satır. `inline`: satırlar yan yana duruyor. */
  children: (option: Option, index: number, inline: boolean) => ReactNode;
}

/** CheckboxGroup ve RadioGroup'un satırları. Yan yana dizi ya tek satırdır ya alt alta: bir satırda iki, altında bir seçenek kalmaz. */
export function ChoiceList<Option extends Pick<ChoiceOption, 'value' | 'label' | 'description'>>({ options, size, orientation, status, testID, ref, children }: ChoiceListProps<Option>) {
  const t = useTokens();
  const { fontScale } = useWindowDimensions();
  const { room, onLayout } = useRoom();
  const [widths, setWidths] = useState<Readonly<Record<string, number>>>({});
  const { bleed, spacing } = t.choice;
  const wrong = status === 'not-yet' ? t.choice.border.notYet : status === 'danger' ? t.choice.border.danger : null;
  const horizontal = orientation === 'horizontal';
  const key = (option: Option) => [option.value, option.label, option.description, size, fontScale].join();
  // Ölçü yan yana dururken alınır ve tutulur: alt alta dizide satırın eni yazısının eni değildir.
  const known = horizontal && room > 0 && options.every((option) => key(option) in widths);
  const needed = options.reduce((sum, option) => sum + (widths[key(option)] ?? 0), (options.length - 1) * spacing);
  // Ölçü yarım piksel yuvarlanmış olabilir.
  const inline = horizontal && !(known && needed > room + 2 * bleed + 1); // token-dışı: yuvarlama payı
  const measure = (option: Option) => (event: LayoutChangeEvent) => {
    const { width } = event.nativeEvent.layout;
    setWidths((held) => (key(option) in held ? held : { ...held, [key(option)]: width }));
  };
  return (
    <View onLayout={horizontal ? onLayout : undefined}>
      <View ref={ref} testID={testID} style={[{ gap: spacing }, inline && [styles.inline, { marginHorizontal: -bleed }]]}>
        {wrong && <View style={[styles.frame, { left: inline ? 0 : -bleed, right: inline ? 0 : -bleed, borderWidth: t.lineWidth.control, borderColor: wrong, borderRadius: t.choice.radius }]} />}
        {options.map((option, index) =>
          inline ? (
            <View key={option.value} onLayout={measure(option)} style={styles.item}>
              {children(option, index, true)}
            </View>
          ) : (
            children(option, index, false)
          ),
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  inline: { flexDirection: 'row', flexWrap: 'wrap' },
  item: { flexShrink: 1, maxWidth: '100%' },
  frame: { position: 'absolute', top: 0, bottom: 0, pointerEvents: 'none' },
});
