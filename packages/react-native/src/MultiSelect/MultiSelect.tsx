import { use, useId, useRef, useState } from 'react';
import type { HostInstance } from 'react-native';
import { filterWords, MultiSelectTexts, useControllableState, useMessages, useMoment, type MultiSelectProps as CoreMultiSelectProps } from '@ds/core';
import { moveFocus } from '../internal/announce.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { OptionField } from '../internal/option-list.tsx';
import { PreviewContext } from '../internal/overlay.tsx';
import { isLong, PickLayer } from '../internal/pick-list.tsx';
import { useMergedRef } from '../internal/refs.ts';

export interface MultiSelectProps extends CoreMultiSelectProps, NativeProps {}

export function MultiSelect({ options, value, defaultValue = [], onChange, placeholder, max, searchable = isLong(options), size = 'md', shape, disabled: off, testID, style, ref, ...given }: MultiSelectProps) {
  // Seçeneği olmayan alan açılmaz: boş bir panel gösterecek bir şey söylemez.
  const disabled = useDisabled(off) || options.length === 0;
  const messages = useMessages(MultiSelectTexts);
  const moment = useMoment();
  const control = useRef<HostInstance>(null);
  const field = useFormProps({ ...given, onChange }, () => moveFocus(control.current));
  const [picked, setPicked] = useControllableState<readonly string[]>({ value, defaultValue, onChange: (next) => field.onChange?.([...next]) });
  const panelId = useId();
  const [isOpen, setOpen] = useState(use(PreviewContext));
  const words = filterWords(options, picked);
  const chosen = options.filter((option) => picked.includes(option.value));
  const [first] = chosen;
  // Salt okunurken açılacak liste yoktur: seçimlerin hepsi yan yana yazılır.
  const face = field.readOnly
    ? { option: first && { value: first.value, label: chosen.map((option) => option.label).join(', ') } }
    : { option: first, more: words?.more, spoken: words && words.more > 0 ? messages.more(words.first, words.more) : undefined };
  return (
    <FieldShell {...field} style={style}>
      <OptionField
        {...field}
        {...face}
        ref={useMergedRef(control, ref)}
        testID={testID}
        disabled={disabled}
        placeholder={placeholder ?? messages.placeholder}
        size={size}
        shape={shape}
        open={isOpen && !disabled}
        onOpen={() => {
          moment('tap');
          setOpen(true);
        }}
        controls={panelId}
      />
      {!disabled && !field.readOnly && <PickLayer id={panelId} title={field.label} options={options} picked={picked} onPick={setPicked} max={max} searchable={searchable} size={size} open={isOpen} onOpenChange={setOpen} />}
    </FieldShell>
  );
}
