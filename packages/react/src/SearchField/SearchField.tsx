import { useRef } from 'react';
import { SearchFieldTexts, useLoadingDelay, useMessages, type SearchFieldProps as CoreSearchFieldProps } from '@ds/core';
import { CloseCircleIcon, SearchIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { FieldAction } from '../internal/field-action.tsx';
import { FieldBox, FieldShell, useField } from '../internal/field.tsx';
import { useTextEntry } from '../internal/form-field.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface SearchFieldProps extends CoreSearchFieldProps, WebProps<HTMLInputElement>, WebFieldProps {}

export function SearchField({ defaultValue = '', loading = false, resultCount, emptyMessage, size = 'md', className, id, ref, ...field }: SearchFieldProps) {
  const messages = useMessages(SearchFieldTexts);
  const input = useRef<HTMLInputElement>(null);
  const { text, setText, disabled, props } = useTextEntry({ ...field, defaultValue }, [input, ref]);
  const phase = useLoadingDelay(loading);
  const searching = phase === 'loading' || phase === 'long';
  const message = resultCount === 0 && text !== '' && !searching ? (emptyMessage ?? messages.empty) : undefined;
  const { ids, aria } = useField({ ...field, id, message });
  return (
    <FieldShell
      {...field}
      ids={ids}
      message={message}
      className={className}
      aside={
        <span className="ds-hidden" role="status">
          {searching ? messages.loading : resultCount ? messages.results(resultCount) : ''}
        </span>
      }
    >
      <FieldBox size={size} shape={field.shape} disabled={disabled}>
        <span className="ds-search-field__lead">{searching ? <Spinner size="sm" delayed={false} label="" /> : <Icon icon={SearchIcon} tone={disabled ? 'inherit' : 'soft'} />}</span>
        <input
          {...aria}
          {...props}
          id={ids.control}
          type="search"
          className="ds-field__control ds-search-field__control"
          onKeyDown={(event) => {
            props.onKeyDown(event);
            // Harf birleştiren klavyede (IME) Esc birleştirmeyi bırakır.
            if (event.key === 'Escape' && text !== '' && !event.nativeEvent.isComposing) {
              // Dolu alanda Esc yalnızca yazıyı siler. Alan bir pencerenin içindeyse pencereyi sonraki Esc kapatır.
              event.preventDefault();
              event.stopPropagation();
              setText('');
            }
          }}
          enterKeyHint="search"
          // Aranan çoğu zaman bir addır: tarayıcı onu düzeltmez, eski aramaları sonuçların üstüne açmaz.
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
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
