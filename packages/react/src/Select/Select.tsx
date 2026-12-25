import { use, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ListBox } from 'react-aria-components/ListBox';
import { setInteractionModality } from 'react-aria/useFocusVisible';
import { Button, Select as AriaSelect } from 'react-aria-components/Select';
import { SelectTexts, timing, useControllableState, useMessages, useTypeahead, warnOnce, type SelectProps as CoreSelectProps } from '@ds/core';
import { ChevronDownIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useEffects } from '../AppProvider/context.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldBox, FieldShell, useField } from '../internal/field.tsx';
import { useFormField } from '../internal/form-field.ts';
import { optionRows, optionSizes } from '../internal/option-list.tsx';
import { AnchoredLayer } from '../internal/overlay.tsx';
import { PreviewContext } from '../internal/preview.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface SelectProps extends CoreSelectProps, WebProps<HTMLButtonElement>, WebFieldProps {}

export function Select({ options, value, defaultValue = null, onChange, placeholder, size = 'md', disabled: off, readOnly, name, form, required, testID, className, id, ref, ...field }: SelectProps) {
  warnOnce(options.length > 50 && `select:${field.label}`, `Select "${field.label}" ${options.length} seçenek taşıyor. 50'den uzun liste yazarak aranır: Combobox kullan.`);
  const disabled = useDisabled(off);
  const messages = useMessages(SelectTexts);
  const effects = useEffects();
  const preview = use(PreviewContext);
  const { ids, aria } = useField({ ...field, id });
  const valueId = `${ids.control}-value`;
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [chosen, setChosen, reset] = useControllableState<string | null>({ value, defaultValue, onChange: onChange && ((next) => next !== null && onChange(next)) });
  const buttonRef = useFormField(reset, [button, ref]);
  const [isOpen, setIsOpen] = useState(preview);
  const option = options.find((held) => held.value === chosen);

  const choose = (next: string) => {
    effects.sound('select');
    effects.haptic('tap');
    setChosen(next);
  };
  const setOpen = (open: boolean) => {
    if (open) {
      effects.sound('tap');
      effects.haptic('tap');
    }
    setIsOpen(open);
  };

  // React Aria basınca odağı butona kendisi verir; tarayıcı bunu klavye sanır ve fareyle açılan listede satır işaretli görünürdü.
  const pointed = useRef(false);
  useLayoutEffect(() => {
    if (isOpen && pointed.current) setInteractionModality('pointer');
    pointed.current = false;
  }, [isOpen]);

  // Yazarak seçme bizim aramamızla: "ı" ile "i" ayrılır, "isik" yazan da "Işık"ı bulur. React Aria'nınki tuşu görmeden alınır.
  const find = useTypeahead({ labels: options.map((held) => held.label), isDisabled: (index) => options[index]?.disabled === true });
  const typedAt = useRef(Number.NEGATIVE_INFINITY);
  const type = (event: KeyboardEvent) => {
    if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
    // Yazının başında olmayan boşluk aramanın parçasıdır; tek başına listeyi açar ya da satırı seçer.
    if (event.key === ' ' && event.timeStamp - typedAt.current > timing.typeahead) return;
    typedAt.current = event.timeStamp;
    event.preventDefault();
    event.stopPropagation();
    const rows = [...(list.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [])];
    const at = isOpen ? rows.indexOf(document.activeElement as HTMLElement) : options.findIndex((held) => held.value === chosen);
    const index = find(event.key, at);
    const next = options[index];
    if (!next) return;
    if (isOpen) rows[index]?.focus();
    else choose(next.value);
  };

  const face = (
    <span id={valueId} className="ds-option-value" data-empty={(!option && !disabled) || undefined}>
      {option?.icon && <Icon icon={option.icon} tone={disabled ? 'inherit' : 'soft'} />}
      <span className="ds-option-value__text" lang={option?.lang}>{option?.label ?? placeholder ?? messages.placeholder}</span>
    </span>
  );
  const arrow = <Icon icon={ChevronDownIcon} tone="inherit" className="ds-select__arrow" />;
  const control = { ref: buttonRef, id: ids.control, form, 'data-testid': testID, 'aria-labelledby': `${ids.label} ${valueId}`, className: 'ds-field__control ds-select__button' };
  const box = { size, shape: field.shape, status: field.status, disabled, readOnly };

  // Açılmayan alan React Aria'ya hiç girmez. Salt okunurken değer bir yazıdır: seçilir ve kopyalanır.
  if (disabled || readOnly)
    return (
      <FieldShell {...field} ids={ids} className={className}>
        <FieldBox {...box}>
          {disabled ? (
            <button {...aria} {...control} type="button" aria-haspopup="listbox" aria-expanded={false} aria-disabled>
              {face}
              {arrow}
            </button>
          ) : (
            <>
              {option?.icon && <Icon icon={option.icon} tone="soft" />}
              <input {...aria} {...control} ref={buttonRef as never} aria-labelledby={ids.label} className="ds-field__control" value={option?.label ?? ''} readOnly />
              {name && <input type="hidden" name={name} form={form} value={chosen ?? ''} />}
            </>
          )}
        </FieldBox>
      </FieldShell>
    );
  return (
    <AriaSelect className={className ?? ''} aria-labelledby={ids.label} name={name} form={form} isRequired={required} value={chosen} defaultValue={chosen} onChange={(key) => key !== null && choose(String(key))} isOpen={isOpen} onOpenChange={setOpen}>
      <div role="presentation" onPointerDownCapture={() => (pointed.current = !isOpen)} onKeyDownCapture={type}>
        <FieldShell {...field} ids={ids}>
          <FieldBox {...box}>
            <Button {...control} aria-describedby={aria['aria-describedby']} render={(props) => <button {...props} aria-invalid={aria['aria-invalid']} />}>
              {face}
              {arrow}
            </Button>
          </FieldBox>
        </FieldShell>
        <AnchoredLayer list className="ds-option-list" size={optionSizes[size]} title={field.label} placement="bottom start" anchor={{ ref: button, isOpen, onOpenChange: setOpen }}>
          <ListBox ref={list} className="ds-options" {...(preview && { autoFocus: false })}>
            {optionRows(options, size)}
          </ListBox>
        </AnchoredLayer>
      </div>
    </AriaSelect>
  );
}
