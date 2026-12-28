import { use, useRef, useState } from 'react';
import { ScrollView, TextInput, View, type HostInstance, type ScrollViewInstance, type TextInputInstance } from 'react-native';
import { minutesOf, parseTypedTime, timeOptions, TimePickerTexts, timeString, useMessages, useTypedValue, type TimePickerProps as CoreTimePickerProps, type TimePickerSize, type TimeString } from '@ds/core';
import { ClockIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAtLeast } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { bareInput, useFieldInput } from '../internal/field-input.ts';
import { FieldAction } from '../internal/field-action.tsx';
import { FieldBox, FieldShell, useFieldLabel, useWrongStatus } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { OptionList } from '../internal/option-list.tsx';
import { AnchoredLayer, PreviewContext } from '../internal/overlay.tsx';
import { TriggerProvider } from '../internal/trigger.tsx';

export interface TimePickerProps extends CoreTimePickerProps, Omit<NativeProps, 'ref'> {
  /** Yazı alanına ulaşır: `ref.current?.focus()`. */
  ref?: React.Ref<TextInputInstance> | undefined;
}

export function TimePicker({ value, defaultValue, onChange, min, max, step = 30, size = 'md', shape, disabled: off, readOnly, testID, style, ref, ...shell }: TimePickerProps) {
  const disabled = useDisabled(off);
  const messages = useMessages(TimePickerTexts);
  const t = useTokens();
  const [isOpen, setOpen] = useState(use(PreviewContext));
  const button = useRef<HostInstance>(null);
  const box = useRef<HostInstance>(null);
  const input = useFieldInput({ ref, disabled, readOnly });
  const given = useFormProps({ ...shell, onChange }, input.focus);
  const typed = useTypedValue({
    name: given.formKey,
    wrong: useWrongStatus(),
    value,
    defaultValue,
    onChange: given.onChange,
    read: parseTypedTime,
    write: (time) => time,
    refuse: (time) => (min !== undefined && time < min ? messages.tooEarly(min) : max !== undefined && time > max ? messages.tooLate(max) : undefined),
    invalid: messages.invalid,
  });
  const field = { ...given, ...typed.result(given) };
  const choose = (time: string | null) => {
    typed.choose(time);
    setOpen(false);
  };
  const { fontFamily, fontSize } = t.field.type[size];
  // Dar kapta öbür alanlarla aynı yerde biter. Genişte içindeki kadar yer tutar.
  const roomy = useAtLeast('sm');
  return (
    <>
      <FieldShell {...field} hug style={style}>
        <View ref={box} style={{ width: t.timePicker.maxWidth, minWidth: roomy ? 0 : '100%', maxWidth: '100%' }}>
          <FieldBox size={size} shape={shape} status={field.status} disabled={disabled} readOnly={readOnly} focused={input.focused} onPress={input.focus}>
            <TextInput
              {...input.props}
              {...useFieldLabel({ ...field, readOnly })}
              testID={testID}
              // Rakam klavyesinde ayraç yoktur; "1830" da okunur.
              inputMode="numeric"
              autoComplete="off"
              placeholder={messages.format}
              value={typed.text}
              onChangeText={typed.type}
              onBlur={() => {
                input.props.onBlur();
                typed.commit();
              }}
              onSubmitEditing={typed.commit}
              style={[bareInput, { fontFamily, fontSize, color: input.color }]}
            />
            <TriggerProvider value={{ ref: button, onPress: () => setOpen(!isOpen), props: { 'aria-expanded': isOpen } }}>
              <FieldAction icon={ClockIcon} label={`${messages.open}: ${field.label}`} onPress={() => {}} size={size} inactive={disabled || readOnly} />
            </TriggerProvider>
          </FieldBox>
        </View>
      </FieldShell>
      {/* Panel kutuya hizalanır, kapanınca okuyucunun imleci butona döner. */}
      <AnchoredLayer anchor={{ ref: isOpen ? box : button, isOpen, onOpenChange: setOpen }} title={field.label} width={t.timePicker.listWidth} align="start" list>
        <Times label={field.label} value={typed.value} onChange={choose} times={timeOptions({ step, min, max })} size={size} />
        {field.optional && typed.value !== null && (
          <Button variant="quiet" size="sm" fullWidth onPress={() => choose(null)} style={{ marginTop: t.overlay.gap }}>
            {messages.clear}
          </Button>
        )}
      </AnchoredLayer>
    </>
  );
}

interface TimesProps {
  label: string;
  value: TimeString | null;
  onChange: (value: TimeString) => void;
  times: readonly TimeString[];
  size: TimePickerSize;
}

/** Saatler. Seçili olan, yoksa şu ana en yakın olan ortada durur. */
function Times({ label, value, onChange, times, size }: TimesProps) {
  const t = useTokens();
  const list = useRef<ScrollViewInstance>(null);
  const [middle] = useState(() => nearest(times, value));
  const row = Math.max(t.option.height[size === 'xs' ? 'sm' : size], t.size.touch);
  return (
    <ScrollView
      ref={list}
      nestedScrollEnabled
      style={{ maxHeight: t.timePicker.listRows * row }}
      // Üstten tam satırla başlar, alttaki satır yarım kalır: liste 20:00'de bitmiş görünmesin.
      onLayout={({ nativeEvent }) => list.current?.scrollTo({ y: Math.max(0, middle - Math.round((nativeEvent.layout.height / row - 1) / 2)) * row, animated: false })}
    >
      <OptionList label={label} options={times.map((time) => ({ value: time, label: time }))} value={value} size={size} onChoose={onChange} />
    </ScrollView>
  );
}

/** Yerel saate ya da seçili saate en yakın satır. */
function nearest(times: readonly TimeString[], value: TimeString | null): number {
  const now = new Date();
  const target = minutesOf(value ?? timeString(now.getHours(), now.getMinutes()));
  const after = times.findIndex((time) => minutesOf(time) >= target);
  return after === -1 ? Math.max(0, times.length - 1) : after;
}
