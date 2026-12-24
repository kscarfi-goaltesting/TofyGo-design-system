import { use } from 'react';
import { View, type ViewStyle } from 'react-native';
import type { StackProps as CoreStackProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import { RowContext, useAtLeast, useRowItem } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface StackProps extends CoreStackProps, NativeProps {}

const alignments: Record<NonNullable<CoreStackProps['align']>, ViewStyle['alignItems']> = { start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'stretch', baseline: 'baseline' };
const distributions: Record<NonNullable<CoreStackProps['justify']>, ViewStyle['justifyContent']> = { start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between' };

export function Stack({ children, direction = 'vertical', gap = 'sm', align, justify = 'start', wrap, horizontalFrom, padding = 'none', grow, testID, style, ref }: StackProps) {
  const t = useTokens();
  const reached = useAtLeast(horizontalFrom);
  const row = direction === 'horizontal' || reached;
  const around = use(RowContext);
  const rowItem = useRowItem();
  return (
    <View
      ref={ref}
      testID={testID}
      style={[
        {
          flexDirection: row ? 'row' : 'column',
          gap: t.space[gap],
          padding: t.space[padding],
          alignItems: align ? alignments[align] : direction === 'horizontal' ? 'center' : 'stretch',
          justifyContent: distributions[justify],
          flexWrap: wrap ? 'wrap' : 'nowrap',
          maxWidth: '100%',
        },
        rowItem,
        // Yan yana dizide kalan yer eşit paylaşılır. Alt alta dizide taban 0 olursa parça sıfır yüksekliğe iner ve taşar.
        grow && { flexGrow: 1, flexShrink: 1, flexBasis: around && around !== 'aligned' ? 0 : 'auto' },
        style,
      ]}
    >
      <RowContext value={row || (align !== undefined && align !== 'stretch' && 'aligned')}>{children}</RowContext>
    </View>
  );
}
