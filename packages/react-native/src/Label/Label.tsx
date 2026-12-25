import type { TextStyle } from 'react-native';
import type { LabelProps as CoreLabelProps } from '@ds/core';
import { useRowItem } from '../internal/container.tsx';
import { FieldLabel } from '../internal/field.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface LabelProps extends CoreLabelProps, NativeProps<TextStyle> {}

/** Hazır alanların etiketiyle aynı parçadır. */
export function Label({ children, id, optional, testID, style, ref }: LabelProps) {
  return (
    <FieldLabel ref={ref} id={id} testID={testID} optional={optional} style={[useRowItem(), style]}>
      {children}
    </FieldLabel>
  );
}
