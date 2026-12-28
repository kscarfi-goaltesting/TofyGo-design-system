import type { TextStyle } from 'react-native';
import type { HintTextProps as CoreHintTextProps } from '@ds/core';
import { useRowItem } from '../internal/container.tsx';
import { FieldHint } from '../internal/field.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface HintTextProps extends CoreHintTextProps, NativeProps<TextStyle> {}

/** Hazır alanların açıklamasıyla aynı parçadır. */
export function HintText({ children, id, testID, style, ref }: HintTextProps) {
  return (
    <FieldHint ref={ref} id={id} testID={testID} style={[useRowItem(), style]}>
      {children}
    </FieldHint>
  );
}
