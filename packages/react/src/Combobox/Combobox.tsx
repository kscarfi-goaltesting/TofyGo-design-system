import { use, useRef, useState } from 'react';
import { Button, ComboBox as AriaCombobox, ComboBoxStateContext, Input } from 'react-aria-components/ComboBox';
import { ListBox } from 'react-aria-components/ListBox';
import { ComboboxTexts, firstRows, searchItems, useControllableState, useLoadingDelay, useMessages, useMoment, type ChoiceOption, type ComboboxProps as CoreComboboxProps, type ComboboxSize } from '@ds/core';
import { ChevronDownIcon, CloseCircleIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldAction } from '../internal/field-action.tsx';
import { FieldBox, FieldShell, useField } from '../internal/field.tsx';
import { useFormField } from '../internal/form-field.ts';
import { useFormProps } from '../internal/form-props.ts';
import { optionRows } from '../internal/option-list.tsx';
import { PreviewContext } from '../internal/preview.ts';
import { OptionLayer, OptionStatus, useFieldBox } from '../internal/typed-options.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface ComboboxProps extends CoreComboboxProps, WebProps<HTMLInputElement>, WebFieldProps {}

export function Combobox({ options, value, defaultValue = null, onChange, onSearch, loading = false, emptyMessage, placeholder, size = 'md', disabled: off, readOnly, name, form, required, testID, className, id, ref, ...given }: ComboboxProps) {
  const field = useFormProps({ ...given, id, name, onChange });
  const disabled = useDisabled(off);
  const messages = useMessages(ComboboxTexts);
  const moment = useMoment();
  const preview = use(PreviewContext);
  const { ids, aria } = useField(field);
  const [box, attachBox] = useFieldBox();
  const input = useRef<HTMLInputElement>(null);
  const [chosen, setChosen, reset] = useControllableState<string | null>({ value, defaultValue, onChange: field.onChange });
  /** Yazılan arama. `null`: liste butonla açıldı, seçeneklerin hepsi görünür. */
  const [query, setQuery] = useState<string | null>(null);
  const search = (text: string) => {
    setQuery(text);
    onSearch?.(text);
  };

  // Sunucudan gelen yeni liste seçileni taşımayabilir; adı kaybolmasın diye son seçilen tutulur.
  const listed = options.find((option) => option.value === chosen);
  const [held, setHeld] = useState<ChoiceOption | undefined>(listed);
  if (listed && listed !== held) setHeld(listed);
  // Sıra bizimdir: önce baştan tutanlar.
  const { rows, more } = firstRows(query === null || onSearch ? options : searchItems(options, query, (option) => option.label));
  const labels = new Set(rows.map((option) => option.label));
  // Seçilen, satırların arasında değilse de listeye verilir ki React Aria adını unutmasın; süzgeç onu gizler.
  const hidden = held?.value === chosen && !rows.some((option) => option.value === chosen) ? [held] : [];

  const phase = useLoadingDelay(loading);
  const waiting = phase === 'loading' || phase === 'long';
  const empty = emptyMessage ?? messages.empty;

  return (
    <AriaCombobox
      className={cx('ds-wide', className)}
      aria-labelledby={ids.label}
      name={name}
      isRequired={required}
      isDisabled={disabled}
      isReadOnly={readOnly}
      value={chosen}
      // React Aria formu kendisi de sıfırlar ve sesi çaldırırdı: onun için ilk değer hep şimdikidir.
      defaultSelectedKey={chosen}
      onChange={(key) => {
        const next = key === null ? null : String(key);
        if (next !== null && next !== chosen) {
          moment('select');
        }
        setChosen(next);
      }}
      onOpenChange={(open, trigger) => {
        if (!open || trigger === 'input') return;
        moment('tap');
        if (query) onSearch?.('');
        setQuery(null);
      }}
      defaultFilter={(label) => labels.has(label)}
      allowsEmptyCollection
      form={form}
    >
      <FieldShell {...field} ids={ids} aside={<OptionStatus field={box} loading={loading} empty={empty} more={more} />}>
        <FieldBox size={size} shape={field.shape} status={field.status} disabled={disabled} readOnly={readOnly}>
          {listed?.icon && <Icon icon={listed.icon} tone={disabled ? 'inherit' : 'soft'} />}
          <Input
            {...aria}
            ref={useFormField(reset, [input, ref, attachBox])}
            id={ids.control}
            className="ds-field__control"
            onChange={(event) => search(event.target.value)}
            placeholder={placeholder}
            data-testid={testID}
          />
          {!disabled && !readOnly && (
            <Clear
              size={size}
              onClear={() => {
                search('');
                // Buton yazıyla birlikte gider; imleç alanda kalır, hemen yeni bir şey aranır.
                input.current?.focus();
              }}
            />
          )}
          {readOnly ? null : waiting || disabled ? (
            // Basılmayan işaret de butonun yerini tutar: bekleme gelip gidince hiçbir şey kaymaz, hapın ucunda ok aynı hizadadır.
            <span className="ds-field-action" data-size={size} data-at="end" data-disabled={disabled || undefined}>
              {waiting ? <Spinner size="sm" delayed={false} label="" /> : <Icon icon={ChevronDownIcon} tone="inherit" />}
            </span>
          ) : (
            <Button className="ds-field-action ds-combobox__open ds-press" data-size={size} data-look="quiet" data-at="end" data-shown={preview || undefined} aria-label={messages.open}>
              <Icon icon={ChevronDownIcon} tone="inherit" className="ds-combobox__arrow" />
            </Button>
          )}
        </FieldBox>
      </FieldShell>
      <OptionLayer box={box} title={field.label} size={size} more={more}>
        <ListBox className="ds-options" {...(preview && { 'aria-label': field.label, selectionMode: 'single', selectedKeys: chosen === null ? [] : [chosen] })} renderEmptyState={() => <span className="ds-option-list__notice">{loading ? <span className={waiting ? undefined : 'ds-hidden'}>{messages.loading}</span> : empty}</span>}>
          {optionRows([...rows, ...hidden], size)}
        </ListBox>
      </OptionLayer>
    </AriaCombobox>
  );
}

/** Seçimi ve yazıyı siler. Klavyede aynı iş yazıyı silmektir, Tab bu yüzden burada durmaz. */
function Clear({ size, onClear }: { size: ComboboxSize; onClear: () => void }) {
  const messages = useMessages(ComboboxTexts);
  const state = use(ComboBoxStateContext);
  if (!state || state.inputValue === '') return null;
  return (
    <FieldAction
      icon={CloseCircleIcon}
      label={messages.clear}
      size={size}
      at="middle"
      skipTab
      onPress={() => {
        state.setInputValue('');
        onClear();
      }}
    />
  );
}
