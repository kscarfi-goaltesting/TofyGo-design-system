import type { ReactNode, Ref } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';
import { useTokens } from '../TofyProvider/context.ts';
import { useAtLeast } from './container.tsx';

export interface ChoiceListProps {
  orientation: 'vertical' | 'horizontal';
  testID?: string | undefined;
  ref?: Ref<HostInstance> | undefined;
  /** `inline`: satırlar yan yana duruyor. */
  children: (inline: boolean) => ReactNode;
}

/** CheckboxGroup ve RadioGroup'un satırları. Yan yana dizi dar kapta alt alta kalır. */
export function ChoiceList({ orientation, testID, ref, children }: ChoiceListProps) {
  const t = useTokens();
  const { bleed, spacing } = t.choice;
  const inline = useAtLeast('sm') && orientation === 'horizontal';
  return (
    <View ref={ref} testID={testID} style={[{ gap: spacing }, inline && [styles.inline, { marginHorizontal: -bleed }]]}>
      {children(inline)}
    </View>
  );
}

const styles = StyleSheet.create({ inline: { flexDirection: 'row', flexWrap: 'wrap' } });
