import { use, useRef, useState } from 'react';
import { filterWords, MultiSelectTexts, useControllableState, useMessages, type MultiSelectProps as CoreMultiSelectProps } from '@ds/core';
import { useDisabled } from '../internal/disabled.ts';
import { FieldBox, FieldShell, useField } from '../internal/field.tsx';
import { useFormField } from '../internal/form-field.ts';
import { useFormProps } from '../internal/form-props.ts';
import { isLong, PickField } from '../internal/pick-list.tsx';
import { PreviewContext } from '../internal/preview.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface MultiSelectProps extends CoreMultiSelectProps, WebProps<HTMLButtonElement>, WebFieldProps {}

export function MultiSelect({
  options,
  value,
  defaultValue = [],
  onChange,
  placeholder,
  max,
  searchable = isLong(options),
  size = 'md',
  disabled: off,
  readOnly,
  name,
  form,
  required,
  testID,
  className,
  id,
  ref,
  ...given
}: MultiSelectProps) {
  const field = useFormProps({ ...given, id, name, onChange });
  const messages = useMessages(MultiSelectTexts);
  // Seçeneği olmayan alan açılmaz: boş bir panel gösterecek bir şey söylemez.
  const disabled = useDisabled(off) || options.length === 0;
  const { ids, aria } = useField(field);
  const button = useRef<HTMLButtonElement>(null);
  const [picked, setPicked, reset] = useControllableState<readonly string[]>({ value, defaultValue, onChange: (next) => field.onChange?.([...next]) });
  const [isOpen, setOpen] = useState(use(PreviewContext));
  const control = useFormField(reset, [button, ref]);
  const words = filterWords(options, picked);
  const text = words?.first ?? placeholder ?? messages.placeholder;
  const first = options.find((option) => picked.includes(option.value));
  const box = { size, shape: field.shape, status: field.status, disabled, readOnly };

  // Salt okunurken değer bir yazıdır: hepsi yan yana yazılır, seçilir ve kopyalanır.
  if (readOnly && !disabled) {
    const all = options
      .filter((option) => picked.includes(option.value))
      .map((option) => option.label)
      .join(', ');
    return (
      <FieldShell {...field} ids={ids} className={className}>
        <FieldBox {...box}>
          <span className="ds-multi-select__all" data-text={all}>
            <textarea {...aria} id={ids.control} ref={control as never} form={form} data-testid={testID} className="ds-field__control ds-multi-select__text" value={all} rows={1} readOnly />
          </span>
          {name && picked.map((chosen) => <input key={chosen} type="hidden" name={name} form={form} value={chosen} />)}
        </FieldBox>
      </FieldShell>
    );
  }
  return (
    <FieldShell {...field} ids={ids} className={className}>
      <PickField
        box={box}
        control={{ ...aria, id: ids.control, ref: control, form, 'data-testid': testID, 'aria-labelledby': `${ids.label} ${ids.control}-value` }}
        title={field.label}
        text={text}
        icon={first?.icon}
        lang={first?.lang}
        more={words?.more}
        empty={!words}
        spoken={words && words.more > 0 ? messages.more(words.first, words.more) : text}
        options={options}
        picked={picked}
        onPick={setPicked}
        max={max}
        searchable={searchable}
        open={isOpen}
        onOpenChange={setOpen}
      >
        {(name || required) && (
          // Forma giden değer. Boş bırakılan zorunlu alanda tarayıcı buraya odaklanır, odak görünen butona geçer.
          <select multiple aria-hidden="true" tabIndex={-1} className="ds-hidden" name={name} form={form} required={required} disabled={disabled} value={picked} onChange={() => {}} onFocus={() => button.current?.focus()}>
            {picked.map((chosen) => (
              <option key={chosen}>{chosen}</option>
            ))}
          </select>
        )}
      </PickField>
    </FieldShell>
  );
}
