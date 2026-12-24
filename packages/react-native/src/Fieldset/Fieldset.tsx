import { View } from 'react-native';
import type { FieldsetProps as CoreFieldsetProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import { DisabledContext, useDisabled } from '../internal/disabled.ts';
import { FieldShell } from '../internal/field.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface FieldsetProps extends CoreFieldsetProps, NativeProps {}

export function Fieldset({ legend, description, children, status, message, disabled: off, testID, style, ref }: FieldsetProps) {
  const t = useTokens();
  const disabled = useDisabled(off);
  return (
    <FieldShell legend group="group" label={legend} description={description} status={status} message={message} style={style}>
      <View ref={ref} testID={testID} style={{ gap: t.fieldset.gap, marginTop: t.fieldset.headGap - t.field.gap }}>
        <DisabledContext value={disabled}>{children}</DisabledContext>
      </View>
    </FieldShell>
  );
}
