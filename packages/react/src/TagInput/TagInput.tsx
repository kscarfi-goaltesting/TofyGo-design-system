import { useEffect, useEffectEvent, useId, useLayoutEffect, useRef, useState, type ClipboardEvent, type ComponentProps, type KeyboardEvent } from 'react';
import { ComboBox as AriaCombobox, Input } from 'react-aria-components/ComboBox';
import { ListBox } from 'react-aria-components/ListBox';
import { searchItems, TagInputTexts, useMessages, useTagInput, useMoment, type TagInputProps as CoreTagInputProps } from '@ds/core';
import { CloseIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { FieldBox, FieldShell, useField, useWrongStatus } from '../internal/field.tsx';
import { useAfterPress, useFormField } from '../internal/form-field.ts';
import { useFormProps } from '../internal/form-props.ts';
import { optionRows } from '../internal/option-list.tsx';
import { usePress } from '../internal/press.ts';
import { useRoving } from '../internal/roving.ts';
import { OptionLayer, OptionStatus, useFieldBox } from '../internal/typed-options.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface TagInputProps extends CoreTagInputProps, WebProps<HTMLInputElement>, WebFieldProps {}

/** Etiket ve kaldırma butonu. Ses kaldırma sonucundadır, dokunuş ayrıca ses vermez. */
function Tag({ tag, onRemove, ...row }: { tag: string; onRemove: () => void } & ComponentProps<'div'>) {
  const messages = useMessages(TagInputTexts);
  const { props } = usePress({ onPress: onRemove, moment: null });
  return (
    <div
      {...row}
      role="row"
      aria-label={tag}
      className="ds-tag-input__tag"
      onKeyDown={(event) => {
        // Basılı tutulan tuş listeyi boşaltmaz: her basış bir etikettir.
        if ((event.key !== 'Delete' && event.key !== 'Backspace') || event.repeat) return;
        event.preventDefault();
        onRemove();
      }}
    >
      <span role="gridcell">
        <span className="ds-tag-input__text">{tag}</span>
        <button {...props} type="button" tabIndex={-1} aria-label={messages.remove(tag)} className="ds-tag-input__remove ds-press">
          <Icon icon={CloseIcon} tone="inherit" />
        </button>
      </span>
    </div>
  );
}

/** Kaldırılabilen etiketler tek Tab durağıdır, ok tuşlarıyla gezilir. */
function Tags({ label, tags, onRemove }: { label: string; tags: readonly string[]; onRemove: (tag: string) => void }) {
  const messages = useMessages(TagInputTexts);
  const { onKeyDown, item } = useRoving({ count: tags.length });
  const hint = useId();
  return (
    <>
      <div role="grid" aria-label={label} className="ds-tag-input__tags" onKeyDown={onKeyDown}>
        {tags.map((tag, index) => (
          <Tag key={tag} tag={tag} aria-describedby={hint} onRemove={() => onRemove(tag)} {...item(index)} />
        ))}
      </div>
      <span id={hint} hidden>
        {messages.removeKey}
      </span>
    </>
  );
}

export function TagInput({ value, defaultValue, onChange, suggestions, max, placeholder, size = 'md', disabled: off, readOnly, name, form, required, testID, className, id, ref, ...given }: TagInputProps) {
  const field = useFormProps({ ...given, id, name, onChange });
  const disabled = useDisabled(off);
  const messages = useMessages(TagInputTexts);
  const moment = useMoment();
  const [box, attachBox] = useFieldBox();
  const input = useRef<HTMLInputElement>(null);
  const { tags, text, news, isFull, write, add, remove, back, reset } = useTagInput({ tags: value, defaultTags: defaultValue, onChange: (next) => field.onChange?.([...next]), max });
  const inputRef = useFormField(reset, [input, ref, attachBox]);

  // Eklenmeyen etiketin nedeni herkese yazar. Eklenen ve silinen zaten görünür, yalnızca okunur.
  // Yeni yazmaya başlayınca kalkar.
  const wrong = useWrongStatus();
  const refused = news?.type === 'duplicate' && text === '' ? messages.duplicate(news.tags) : isFull && text !== '' ? messages.full(max!) : undefined;
  const shell = { ...field, description: field.description ?? (readOnly ? undefined : messages.hint), message: refused ?? field.message, status: refused ? wrong : field.status };
  const { ids, aria } = useField(shell, { extra: field.description !== undefined });

  // Kaldırma butonu etiketiyle birlikte gider: odak komşu etikete, son etiket de gittiyse yazılan yere geçer.
  const removed = useRef<number | null>(null);
  useLayoutEffect(() => {
    const at = removed.current;
    removed.current = null;
    if (at === null || (box.current?.contains(document.activeElement) && document.activeElement !== box.current)) return;
    const rows = box.current?.querySelectorAll<HTMLElement>('[role="row"]:not([inert])') ?? [];
    (rows[Math.min(at, rows.length - 1)] ?? input.current)?.focus();
  }, [tags, box]);
  const drop = (tag: string) => {
    removed.current = tags.indexOf(tag);
    remove(tag);
  };
  // Odaklanınca yazılacak yer açılır. Çıkarken hemen kapanmaz: alttaki buton, basan parmağın altından kaymasın.
  const [writing, setWriting] = useState(false);
  const afterPress = useAfterPress();
  const put = (tag?: string) => {
    if ((tag ?? text).trim() !== '') add(tag);
  };
  // Etiket virgülle, Enter ile ya da yapıştırınca da eklenir: ses yola değil sonuca bağlıdır.
  const happened = useEffectEvent(() => {
    if (news?.type !== 'added' && news?.type !== 'removed') return;
    moment(news.type === 'added' ? 'select' : 'tap');
  });
  useEffect(() => happened(), [news]);

  const filled = tags.length > 0;
  const control = {
    ...aria,
    ref: inputRef,
    id: ids.control,
    className: 'ds-field__control',
    placeholder: filled ? undefined : placeholder,
    autoComplete: 'off',
    autoCapitalize: 'none',
    spellCheck: false,
    enterKeyHint: 'done' as const,
    disabled,
    form,
    required: required && !filled,
    'data-testid': testID,
    onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
      // Harf birleştiren klavyede (IME) Enter kelimeyi onaylar, etiketi bitirmez.
      if (event.nativeEvent.isComposing) return;
      if (event.key === 'Backspace' && text === '' && filled && !event.repeat) back();
      // Öneri işaretliyse Enter onu seçer; yazılanı eklemek React Aria'nın işini ikiye katlar.
      if (event.key === 'Enter' && text.trim() !== '' && !event.currentTarget.getAttribute('aria-activedescendant')) {
        event.preventDefault();
        put();
      }
    },
    onPaste: (event: ClipboardEvent<HTMLInputElement>) => {
      const pasted = event.clipboardData.getData('text');
      if (!/[\n,;]/.test(pasted.trim())) return;
      event.preventDefault();
      put(text + pasted);
    },
    // Alandan çıkarken yarım kalan yazı da etiket olur: form gönderilince kaybolmasın.
    onFocus: () => setWriting(true),
    onBlur: () => {
      put();
      afterPress(() => setWriting(document.activeElement === input.current));
    },
  };
  const row = { className: 'ds-tag-input', 'data-size': size, 'data-filled': filled || undefined, 'data-removable': (filled && !disabled && !readOnly) || undefined, 'data-resting': (filled && !writing && text === '') || undefined };
  const values = name && !disabled && tags.map((tag) => <input key={tag} type="hidden" name={name} form={form} value={tag} />);

  const fixed = tags.map((tag) => (
    <li key={tag} className="ds-tag-input__tag" data-fixed="" data-disabled={disabled || undefined}>
      <span className="ds-tag-input__text">{tag}</span>
    </li>
  ));

  if (readOnly)
    return (
      <FieldShell {...shell} ids={ids} group className={className}>
        <FieldBox size={size} status={field.status} disabled={disabled} readOnly multiline tags>
          <ul {...row} ref={inputRef as never} id={ids.control} data-testid={testID} tabIndex={-1} role="list" aria-labelledby={ids.label} aria-describedby={aria['aria-describedby']}>
            {fixed}
          </ul>
          {values}
        </FieldBox>
      </FieldShell>
    );

  // Uyanlar başta durur, kalanını süzgeç eler: satırlar sonradan gelirse React Aria listeyi ancak bir sonraki harfte açar.
  const free = (suggestions ?? []).filter((tag) => !tags.includes(tag));
  const found = new Set(text.trim() === '' ? [] : searchItems(free, text, (tag) => tag));
  const rows = [...new Set([...found, ...free])].map((tag) => ({ value: tag, label: tag }));
  return (
    <FieldShell
      {...shell}
      ids={ids}
      className={className}
      aside={
        <>
          <span className="ds-hidden" role="status">
            {news?.type === 'added' ? messages.added(news.tags) : news?.type === 'removed' ? messages.removed(news.tags) : ''}
          </span>
          {field.description !== undefined && (
            <span id={ids.extra} className="ds-hidden">
              {messages.hint}
            </span>
          )}
        </>
      }
    >
      <FieldBox size={size} status={shell.status} disabled={disabled} multiline tags>
        <div {...row}>
          {filled && !disabled && <Tags label={field.label} tags={tags} onRemove={drop} />}
          {filled && disabled && (
            <ul role="list" aria-label={field.label} className="ds-tag-input__tags">
              {fixed}
            </ul>
          )}
          {suggestions ? (
            <AriaCombobox
              className="ds-tag-input__entry"
              aria-labelledby={ids.label}
              isDisabled={disabled}
              value={null}
              onChange={(key) => key !== null && put(String(key))}
              inputValue={text}
              defaultFilter={(tag) => found.has(tag)}
              allowsCustomValue
            >
              {/* Yazılan, girişin kendisinden dinlenir: React Aria seçimden sonra da "yazı değişti" der ve yeni etiketi geri alırdı. */}
              <Input {...control} onChange={(event) => write(event.target.value)} />
              <OptionStatus field={box} empty="" />
              <OptionLayer box={box} title={field.label} size={size}>
                <ListBox className="ds-options">{optionRows(rows, size)}</ListBox>
              </OptionLayer>
            </AriaCombobox>
          ) : (
            <span className="ds-tag-input__entry">
              <input {...control} type="text" value={text} onChange={(event) => write(event.target.value)} />
            </span>
          )}
        </div>
        {values}
      </FieldBox>
    </FieldShell>
  );
}
