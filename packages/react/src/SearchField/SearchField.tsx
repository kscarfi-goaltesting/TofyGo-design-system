import { useRef } from 'react';
import { SearchFieldTexts, useControllableState, useLoadingDelay, useMessages, type SearchFieldProps as CoreSearchFieldProps } from '@tofygo/core';
import { CloseCircleIcon, SearchIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { FieldAction } from '../internal/field-action.tsx';
import { FieldBox, FieldShell, useField } from '../internal/field.tsx';
import { useMergedRef } from '../internal/refs.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface SearchFieldProps extends CoreSearchFieldProps, WebProps<HTMLInputElement>, WebFieldProps {}

export function SearchField({
  label,
  hideLabel,
  value,
  defaultValue = '',
  onChange,
  onSubmit,
  placeholder,
  loading = false,
  resultCount,
  emptyMessage,
  size = 'md',
  disabled: off,
  name,
  form,
  required,
  testID,
  className,
  id,
  ref,
}: SearchFieldProps) {
  const disabled = useDisabled(off);
  const messages = useMessages(SearchFieldTexts);
  const input = useRef<HTMLInputElement>(null);
  const [text, setText] = useControllableState({ value, defaultValue, onChange });
  const phase = useLoadingDelay(loading);
  const searching = phase === 'loading' || phase === 'long';
  const message = resultCount === 0 && text !== '' && !searching ? (emptyMessage ?? messages.empty) : undefined;
  const { ids, aria } = useField({ id, label, message });
  return (
    <FieldShell
      ids={ids}
      label={label}
      hideLabel={hideLabel}
      message={message}
      className={className}
      aside={
        <span className="tg-hidden" role="status">
          {searching ? messages.loading : resultCount ? messages.results(resultCount) : ''}
        </span>
      }
    >
      <FieldBox size={size} disabled={disabled}>
        <span className="tg-search-field__lead">{searching ? <Spinner size="sm" delayed={false} label="" /> : <Icon icon={SearchIcon} tone={disabled ? 'inherit' : 'soft'} />}</span>
        <input
          {...aria}
          ref={useMergedRef(input, ref)}
          id={ids.control}
          type="search"
          className="tg-field__control tg-search-field__control"
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            // Harf birleştiren klavyede (IME) Enter kelimeyi onaylar, Esc birleştirmeyi bırakır.
            if (event.nativeEvent.isComposing) return;
            if (event.key === 'Enter') onSubmit?.(text);
            if (event.key === 'Escape' && text !== '') {
              // Dolu alanda Esc yalnızca yazıyı siler. Alan bir pencerenin içindeyse pencereyi sonraki Esc kapatır.
              event.preventDefault();
              event.stopPropagation();
              setText('');
            }
          }}
          enterKeyHint="search"
          placeholder={placeholder}
          // Aranan çoğu zaman bir addır: tarayıcı onu düzeltmez, eski aramaları sonuçların üstüne açmaz.
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          disabled={disabled}
          name={name}
          form={form}
          required={required}
          data-testid={testID}
        />
        {text !== '' && !disabled && (
          <FieldAction
            icon={CloseCircleIcon}
            label={messages.clear}
            size={size}
            onPress={() => {
              setText('');
              // Buton yazıyla birlikte gider; odak boşta kalmaz, hemen yeni bir şey aranır.
              input.current?.focus();
            }}
          />
        )}
      </FieldBox>
    </FieldShell>
  );
}
