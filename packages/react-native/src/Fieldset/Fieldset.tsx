import { View } from 'react-native';
import type { FieldsetProps as CoreFieldsetProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { RowContext } from '../internal/container.tsx';
import { DisabledContext, useDisabled } from '../internal/disabled.ts';
import { FieldShell } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface FieldsetProps extends CoreFieldsetProps, NativeProps {}

export function Fieldset({ legend, description, children, disabled: off, testID, style, ref, ...given }: FieldsetProps) {
  const { status, message, shell } = useFormProps(given);
  const t = useTokens();
  const disabled = useDisabled(off);
  return (
    <FieldShell shell={shell} legend group="group" label={legend} description={description} status={status} message={message} style={style}>
      <View ref={ref} testID={testID} style={{ gap: t.fieldset.gap, marginTop: t.fieldset.headGap - t.field.gap }}>
        {/* Alanlar alt altadır: grup ızgara gözünde ya da yan yana dizide dursa da satırı paylaşmaz, kendi boylarında kalırlar. */}
        <RowContext value={false}>
          <DisabledContext value={disabled}>{children}</DisabledContext>
        </RowContext>
      </View>
    </FieldShell>
  );
}
