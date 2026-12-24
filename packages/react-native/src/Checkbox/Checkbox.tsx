import { useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useControllableState, type CheckboxProps as CoreCheckboxProps } from '@tofygo/core';
import { CheckCircleIcon, NotYetIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { useAnnounce } from '../internal/announce.ts';
import { Choice, ChoiceBox } from '../internal/choice.tsx';
import { useRowItem } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface CheckboxProps extends CoreCheckboxProps, NativeProps {}

export function Checkbox({ label, description, checked, defaultChecked = false, onChange, indeterminate = false, status = 'default', message, size = 'md', disabled: off, testID, style, ref }: CheckboxProps) {
  const t = useTokens();
  const rowItem = useRowItem();
  const shown = useRef(false);
  const disabled = useDisabled(off);
  const [on, setOn] = useControllableState({ value: checked, defaultValue: defaultChecked, onChange });
  useAnnounce(message, shown);
  return (
    <View style={[styles.root, rowItem, style]}>
      <Choice
        ref={ref}
        testID={testID}
        role="checkbox"
        checked={indeterminate ? 'mixed' : on}
        label={label}
        description={description}
        hint={message}
        size={size}
        disabled={disabled}
        onPress={() => setOn(!on)}
        control={<ChoiceBox checked={on} indeterminate={indeterminate} size={size} status={status} disabled={disabled} />}
      />
      {message && (
        // Sonucun ikonu kutunun, cümlesi adın altına gelir. Satır onu ipucu olarak zaten söyler.
        <View style={[styles.message, { gap: t.choice.gap }]} aria-hidden>
          <View style={[styles.icon, { width: t.choice.box[size] }]}>
            {status === 'correct' && <Icon icon={CheckCircleIcon} tone="correct" />}
            {status === 'not-yet' && <Icon icon={NotYetIcon} tone="not-yet" />}
          </View>
          <Text style={[t.type.helper, styles.text, { color: t.text.default, maxWidth: t.measure }]}>{message}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { maxWidth: '100%' },
  message: { flexDirection: 'row', alignItems: 'center' },
  icon: { alignItems: 'center' },
  text: { flexShrink: 1 },
});
