import type { ReactNode, Ref } from 'react';
import { StyleSheet, useWindowDimensions, View, type HostInstance } from 'react-native';
import type { ChoiceOption, FieldStatus } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import type { ChoiceSize } from './choice.tsx';
import { PROBE, useNaturalWidths, useRoom } from './room.tsx';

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
  const { room, seen, probe } = useRoom();
  const widths = useNaturalWidths(seen);
  const { bleed, spacing } = t.choice;
  const wrong = status === 'not-yet' ? t.choice.border.notYet : status === 'danger' ? t.choice.border.danger : null;
  const horizontal = orientation === 'horizontal';
  // Satırın basılı tonu kabın iki yanına taşar: orada durdurulan satır kesilmiş sayılır.
  const row = (option: Option) => [[option.value, option.label, option.description, size, fontScale].join(), -2 * bleed] as const;
  // Ölçü yan yana dururken alınır ve tutulur: alt alta dizide satırın eni yazısının eni değildir.
  const known = horizontal && room > 0 && options.every((option) => widths.of(...row(option)) !== undefined);
  const needed = options.reduce((sum, option) => sum + (widths.of(...row(option)) ?? 0), (options.length - 1) * spacing);
  // Ölçü yarım piksel yuvarlanmış olabilir.
  const inline = horizontal && !(known && needed > room + 2 * bleed + 1); // token-dışı: yuvarlama payı
  return (
    <View>
      {horizontal && probe}
      <View ref={ref} testID={testID} style={[{ gap: spacing }, inline && [styles.inline, { marginHorizontal: -bleed }]]}>
        {wrong && <View style={[styles.frame, { left: inline ? 0 : -bleed, right: inline ? 0 : -bleed, borderWidth: t.lineWidth.control, borderColor: wrong, borderRadius: t.choice.radius }]} />}
        {options.map((option, index) => {
          if (!inline) return children(option, index, false);
          const width = widths.measure(...row(option));
          return (
            <View key={option.value} style={styles.item}>
              {children(option, index, true)}
              <View key={width.key} onLayout={width.onLayout} style={PROBE} />
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  inline: { flexDirection: 'row', flexWrap: 'wrap' },
  item: { flexShrink: 1, maxWidth: '100%' },
  frame: { position: 'absolute', top: 0, bottom: 0, pointerEvents: 'none' },
});
