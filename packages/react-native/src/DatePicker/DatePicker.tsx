import { use, useRef, useState } from 'react';
import { TextInput, View, type HostInstance, type TextInputInstance } from 'react-native';
import { CalendarTexts, DatePickerTexts, formatDay, isDayInRange, parseTypedDay, useLocale, useMessages, useTypedValue, type DatePickerProps as CoreDatePickerProps } from '@ds/core';
import { CalendarIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { Calendar } from '../Calendar/Calendar.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { FirstDayContext } from '../internal/calendar-day.tsx';
import { useAtLeast } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { bareInput, useFieldInput } from '../internal/field-input.ts';
import { FieldAction } from '../internal/field-action.tsx';
import { FieldBox, FieldShell, useFieldLabel, useWrongStatus } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { AnchoredLayer, PreviewContext } from '../internal/overlay.tsx';
import { useTextScale } from '../internal/text-scale.ts';
import { TriggerProvider } from '../internal/trigger.tsx';

export interface DatePickerProps extends CoreDatePickerProps, Omit<NativeProps, 'ref'> {
  /** Yazı alanına ulaşır: `ref.current?.focus()`. */
  ref?: React.Ref<TextInputInstance> | undefined;
}

export function DatePicker({ value, defaultValue, onChange, min, max, isUnavailable, size = 'md', shape, disabled: off, readOnly, testID, style, ref, ...shell }: DatePickerProps) {
  const disabled = useDisabled(off);
  const messages = useMessages(DatePickerTexts);
  const calendarMessages = useMessages(CalendarTexts);
  const { locale } = useLocale();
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
    read: (text) => parseTypedDay(text, locale),
    write: (day) => formatDay(day, locale, 'numeric'),
    refuse: (day) => {
      if (!isDayInRange(day, min)) return messages.tooEarly(formatDay(min!, locale));
      if (!isDayInRange(day, undefined, max)) return messages.tooLate(formatDay(max!, locale));
      return isUnavailable?.(day) ? calendarMessages.unavailable : undefined;
    },
    invalid: messages.invalid,
  });
  const field = { ...given, ...typed.result(given) };
  const choose = (day: string | null) => {
    typed.choose(day);
    setOpen(false);
  };
  const { fontFamily, fontSize } = t.field.type[size];
  // Büyük yazıda tarih kesilmesin diye alan da yazıyla uzar.
  const grow = Math.max(1, useTextScale(fontSize));
  // Dar kapta öbür alanlarla aynı yerde biter. Genişte içindeki kadar yer tutar.
  const roomy = useAtLeast('sm');
  const day = useRef<HostInstance>(null);
  const { panelPadding } = t.datePicker;
  const width = 7 * t.calendar.day.md + 2 * (panelPadding + t.lineWidth.control);
  return (
    <>
      <FieldShell {...field} hug style={style}>
        <View ref={box} style={{ width: t.datePicker.maxWidth * grow, minWidth: roomy ? 0 : '100%', maxWidth: '100%' }}>
          <FieldBox size={size} shape={shape} status={field.status} disabled={disabled} readOnly={readOnly} focused={input.focused} onPress={input.focus}>
            <TextInput
              {...input.props}
              {...useFieldLabel({ ...field, readOnly })}
              testID={testID}
              // Rakam klavyesinde ayraç yoktur; "12232026" da okunur.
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
              <FieldAction icon={CalendarIcon} label={`${messages.open}: ${field.label}`} onPress={() => {}} size={size} inactive={disabled || readOnly} />
            </TriggerProvider>
          </FieldBox>
        </View>
      </FieldShell>
      {/* Panel kutuya hizalanır, kapanınca okuyucunun imleci butona döner. Gün kutusunun kendi payı vardır, panelinki küçülür. */}
      <AnchoredLayer anchor={{ ref: isOpen ? box : button, isOpen, onOpenChange: setOpen }} title={field.label} width={width} padding={panelPadding} align="start" startPart={day}>
        <FirstDayContext value={day}>
          <Calendar label={field.label} value={typed.value} onChange={choose} min={min} max={max} isUnavailable={isUnavailable} />
        </FirstDayContext>
        {field.optional && typed.value !== null && (
          <Button variant="quiet" size="sm" onPress={() => choose(null)}>
            {messages.clear}
          </Button>
        )}
      </AnchoredLayer>
    </>
  );
}
