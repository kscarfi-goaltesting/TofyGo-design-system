/** Seçimi hemen uygulanan açılan liste: MultiSelect ve FilterBar. Kabı `overlay.tsx`, satırları `option-list.tsx` çizer. */
import { use, useId, useRef, useState, type ComponentPropsWithRef, type KeyboardEvent, type ReactNode, type Ref, type RefObject } from 'react';
import { Autocomplete, FieldInputContext } from 'react-aria-components/Autocomplete';
import { ListBox, type ListBoxProps } from 'react-aria-components/ListBox';
import { ComboboxTexts, firstRows, MultiSelectTexts, realLimit, SearchFieldTexts, searchItems, timing, toggleOption, useMessages, useMoment, useTypeahead, type ChoiceOption, type ControlSize } from '@ds/core';
import { ChevronDownIcon, CloseCircleIcon, SearchIcon, type IconData } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { chain } from './chain.ts';
import type { ChoiceBoxProps } from './choice.tsx';
import { FieldAction } from './field-action.tsx';
import { FieldBox, type FieldBoxProps } from './field.tsx';
import { optionRows, optionSizes } from './option-list.tsx';
import { AnchoredLayer, useNarrowWindow } from './overlay.tsx';
import { PanelFoot } from './panel-foot.tsx';
import { usePress } from './press.ts';
import { PreviewContext } from './preview.ts';
import { useMergedRef } from './refs.ts';

/** On ikiye kadar seçenek göz gezdirerek bulunur; fazlasında arama kendiliğinden gelir. */
export const isLong = (options: readonly ChoiceOption[]): boolean => options.length > 12;

interface RowsProps {
  options: readonly ChoiceOption[];
  picked: readonly string[];
  onPick: (next: string[]) => void;
  /** Tek seçim: seçili satıra yeniden basmak seçimi kaldırır. */
  single?: boolean | undefined;
  /** En çok bu kadarı seçilir. */
  max?: number | undefined;
  size: ControlSize;
  /** Açılınca odağın gideceği satır. Fareyle açılınca `true`: seçili bir satır yoksa hiçbiri işaretlenmez. */
  start: ListBoxProps<object>['autoFocus'];
}

interface PickPanelProps extends RowsProps {
  /** Listenin adı. Dar pencerede panelin başlığıdır. */
  title: string;
  /** Üstte arama alanı olsun. */
  searchable: boolean;
  onDone: () => void;
}

export interface PickFieldProps extends Omit<PickPanelProps, 'onDone' | 'size' | 'start'> {
  /** Kutunun boyu ve durumu. */
  box: Omit<FieldBoxProps, 'children' | 'size'> & { size: ControlSize };
  /** Butonun adı, açıklaması ve formu. Adı verilmezse `spoken` okunur. */
  control?: (ComponentPropsWithRef<'button'> & { 'data-testid'?: string | undefined }) | undefined;
  /** Kutuda yazan: ilk seçim ya da ne seçileceği. */
  text: ReactNode;
  icon?: IconData | undefined;
  lang?: string | undefined;
  /** İlk seçimden sonra kalanın sayısı. */
  more?: number | undefined;
  /** Seçim yok, yazı soluktur. */
  empty?: boolean | undefined;
  /** Ekran okuyucunun söylediği: sayı da cümleyle. */
  spoken: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Kutunun içinde, butondan sonra: forma giden değer. */
  children?: ReactNode;
}

/** Seçimi üstünde yazan kutu ve ona bağlı liste. Dar pencerede liste alttan açılır ve "Tamam" ile kapanır. */
export function PickField({ box, control = {}, text, icon, lang, more = 0, empty, spoken, open, onOpenChange, children, ...panel }: PickFieldProps) {
  const auto = useId();
  const { ref, id = auto, onKeyDown, ...named } = control;
  const { size, disabled } = box;
  const isOpen = open && !disabled;
  const button = useRef<HTMLButtonElement>(null);
  const [start, setStart] = useState<RowsProps['start']>(true);
  const openAt = (at: RowsProps['start']) => {
    setStart(at);
    onOpenChange(true);
  };
  const { props } = usePress<HTMLButtonElement>({
    ref: useMergedRef(button, ref),
    id,
    inactive: disabled,
    onPress: () => (isOpen ? onOpenChange(false) : openAt(button.current?.matches(':focus-visible') ? 'first' : true)),
  });
  return (
    <>
      <FieldBox {...box}>
        <button
          {...named}
          {...props}
          type="button"
          className="ds-field__control ds-select__button"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-controls={isOpen ? `${id}-panel` : undefined}
          aria-disabled={disabled || undefined}
          onKeyDown={chain(chain(props.onKeyDown, onKeyDown), (event) => {
            if (disabled || (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')) return;
            event.preventDefault();
            openAt(event.key === 'ArrowDown' ? 'first' : 'last');
          })}
        >
          <span className="ds-option-value" data-empty={(empty && !disabled) || undefined} aria-hidden="true">
            {icon && <Icon icon={icon} tone={disabled ? 'inherit' : 'soft'} />}
            <span className="ds-option-value__text" data-line={empty ? undefined : ''} lang={lang}>
              {text}
            </span>
            {more > 0 && <span className="ds-pick-field__count">+{more}</span>}
          </span>
          <span id={`${id}-value`} className="ds-hidden">
            {spoken}
          </span>
          <Icon icon={ChevronDownIcon} tone="inherit" className="ds-select__arrow" />
        </button>
        {children}
      </FieldBox>
      {!disabled && (
        <AnchoredLayer list id={`${id}-panel`} className="ds-option-list" size={optionSizes[size]} title={panel.title} placement="bottom start" anchor={{ ref: button, isOpen, onOpenChange }}>
          <PickPanel {...panel} size={size} start={start} onDone={() => onOpenChange(false)} />
        </AnchoredLayer>
      )}
    </>
  );
}

/** Panelin içi. Kapanınca sayfadan çıkar: aranan yazı bir sonraki açılışa kalmaz. */
function PickPanel({ title, options, picked, onPick, single = false, max, searchable, size, start, onDone }: PickPanelProps) {
  const messages = useMessages(MultiSelectTexts);
  const search = useMessages(SearchFieldTexts);
  const { more: keepTyping } = useMessages(ComboboxTexts);
  const preview = use(PreviewContext);
  const narrow = useNarrowWindow() && !preview;
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLButtonElement>(null);
  const wordsId = useId();
  const [query, setQuery] = useState('');
  const limit = realLimit(max);
  const full = !single && limit !== undefined && picked.length >= limit;
  const found = searchItems(options, query, (option) => option.label);
  const { rows, more } = firstRows(found);
  const shown = rows.map((option) => (full && !picked.includes(option.value) ? { ...option, disabled: true } : option));
  // Kapalı bir seçenek seçiliyse kişi onu listeden de bırakamaz.
  const locked = options.filter((option) => option.disabled && picked.includes(option.value)).map((option) => option.value);
  const clear = () => {
    onPick(locked);
    if (single) onDone();
    // Buton seçimle birlikte gider; odak boşta kalmaz. Dar pencerede aramaya gitseydi ekran klavyesi açılırdı.
    else (done.current ?? input.current ?? list.current)?.focus();
  };
  const type = useTypeToRow(list, shown);
  const described = single ? undefined : wordsId;
  const listbox = (
    <PickRows
      ref={list}
      className="ds-options ds-pick-list__rows"
      aria-label={title}
      aria-describedby={described}
      options={options}
      rows={shown}
      picked={picked}
      onPick={(next) => {
        onPick(next);
        if (single) onDone();
      }}
      single={single}
      max={max}
      size={size}
      box={single ? undefined : 'checkbox'}
      start={!searchable && !preview && start}
    />
  );
  return (
    <div role="presentation" className="ds-pick-list" onKeyDownCapture={searchable ? undefined : type}>
      {searchable ? (
        <Autocomplete inputValue={query} onInputChange={setQuery}>
          <PickSearch ref={input} text={query} onText={setQuery} focus={!narrow && !preview} describedBy={described} />
          {listbox}
          <span className="ds-hidden" role="status">
            {query.trim() === '' ? '' : found.length > 0 ? search.results(found.length) : messages.empty}
          </span>
        </Autocomplete>
      ) : (
        listbox
      )}
      {more && <span className="ds-option-list__notice">{keepTyping}</span>}
      {(!single || picked.length > 0) && (
        <PanelFoot onClear={picked.length > locked.length && clear} onDone={narrow && !single && onDone} done={done}>
          {!single && (
            <span id={wordsId} className="ds-panel-foot__words">
              <span>{messages.selected(picked.length)}</span>
              {limit !== undefined && (
                <span className="ds-pick-list__limit" data-full={full || undefined}>
                  {messages.full(limit)}
                </span>
              )}
            </span>
          )}
        </PanelFoot>
      )}
      <span className="ds-hidden" role="status">
        {full ? messages.full(limit) : ''}
      </span>
    </div>
  );
}

export interface PickGroupProps extends Omit<RowsProps, 'max'> {
  title: string;
}

/** Bir panelde birden çok liste durunca her biri: başlığı ve satırları. Tek seçimde satırın başında yuvarlak, çok seçimde kutu vardır. */
export function PickGroup({ title, ...rows }: PickGroupProps) {
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  return (
    <div role="presentation" className="ds-options__group" onKeyDownCapture={useTypeToRow(list, rows.options)}>
      <span id={id} className="ds-options__heading">
        {title}
      </span>
      <PickRows {...rows} ref={list} className="ds-options" aria-labelledby={id} rows={rows.options} box={rows.single ? 'radio' : 'checkbox'} />
    </div>
  );
}

interface PickRowsProps extends RowsProps, Pick<ListBoxProps<object>, 'aria-label' | 'aria-labelledby' | 'aria-describedby'> {
  /** Görünen satırlar: aramaya uyanlar. */
  rows: readonly ChoiceOption[];
  box: ChoiceBoxProps['kind'];
  className: string;
  ref: Ref<HTMLDivElement>;
}

function PickRows({ options, rows, picked, onPick, single, max, size, box, start, ...list }: PickRowsProps) {
  const messages = useMessages(MultiSelectTexts);
  const moment = useMoment();
  const limit = realLimit(max);
  const choose: ListBoxProps<object>['onSelectionChange'] = (keys) => {
    let next = picked;
    if (single) next = [...keys].map(String);
    else {
      // Shift ile bir aralık, Ctrl+A ile hepsi birden değişebilir: her biri tek tek uygulanır, sınır dolunca durulur.
      const wanted = (value: string) => (keys === 'all' ? picked.includes(value) || rows.some((row) => row.value === value && !row.disabled) : keys.has(value));
      for (const { value } of options)
        if (wanted(value) !== next.includes(value) && (next.includes(value) || limit === undefined || next.length < limit)) next = toggleOption(options, next, value);
      if (next === picked) return;
    }
    moment('select');
    onPick([...next]);
  };
  return (
    <ListBox
      {...list}
      selectionMode={single ? 'single' : 'multiple'}
      selectedKeys={picked}
      onSelectionChange={choose}
      // Esc seçimi silmez, paneli kapatır.
      escapeKeyBehavior="none"
      autoFocus={start}
      renderEmptyState={() => <span className="ds-option-list__notice">{messages.empty}</span>}
    >
      {optionRows(rows, size, box)}
    </ListBox>
  );
}

/** Yazarak gezme bizim aramamızla: "ı" ile "i" ayrılır, "isik" yazan da "Işık"ı bulur. React Aria'nınki tuşu görmeden alınır. */
function useTypeToRow(list: RefObject<HTMLElement | null>, rows: readonly ChoiceOption[]) {
  const find = useTypeahead({ labels: rows.map((row) => row.label), isDisabled: (index) => rows[index]?.disabled === true });
  const typedAt = useRef(Number.NEGATIVE_INFINITY);
  return (event: KeyboardEvent) => {
    const items = [...(list.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [])];
    const at = items.indexOf(event.target as HTMLElement);
    if ((at < 0 && event.target !== list.current) || event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
    // Yazının başında olmayan boşluk aramanın parçasıdır; tek başına satırı seçer.
    if (event.key === ' ' && event.timeStamp - typedAt.current > timing.typeahead) return;
    typedAt.current = event.timeStamp;
    event.preventDefault();
    event.stopPropagation();
    items[find(event.key, at)]?.focus();
  };
}

interface PickSearchProps {
  text: string;
  onText: (text: string) => void;
  focus: boolean;
  describedBy: string | undefined;
  ref: Ref<HTMLInputElement>;
}

/** Listenin üstündeki arama. Odak burada kalır, ok tuşları listede gezer: hangi satırda olunduğunu `Autocomplete` söyler. */
function PickSearch({ text, onText, focus, describedBy, ref }: PickSearchProps) {
  const messages = useMessages(MultiSelectTexts);
  const { clear } = useMessages(SearchFieldTexts);
  const { ref: attach, onChange, onKeyDown, ...given } = (use(FieldInputContext) ?? {}) as { ref?: Ref<HTMLInputElement>; onChange?: (text: string) => void; onKeyDown?: (event: KeyboardEvent) => void };
  const input = useRef<HTMLInputElement>(null);
  const reset = () => onText('');
  return (
    <FieldBox size="md">
      <span className="ds-search-field__lead">
        <Icon icon={SearchIcon} tone="soft" />
      </span>
      <input
        {...given}
        ref={useMergedRef(input, attach, ref)}
        type="text"
        role="combobox"
        aria-expanded
        className="ds-field__control"
        aria-label={messages.search}
        aria-describedby={describedBy}
        placeholder={messages.search}
        // Ekran klavyesi olan dar pencerede odak panelde kalır: klavye listenin yarısını kapatırdı.
        autoFocus={focus}
        value={text}
        onChange={(event) => onChange?.(event.target.value)}
        onKeyDown={(event) => {
          // Dolu alanda Esc yalnızca yazıyı siler, paneli sonraki Esc kapatır. Harf birleştiren klavyede birleştirmeyi bırakır.
          if (event.key === 'Escape' && text !== '' && !event.nativeEvent.isComposing) {
            event.preventDefault();
            event.stopPropagation();
            reset();
          } else onKeyDown?.(event);
        }}
        enterKeyHint="enter"
      />
      {text !== '' && (
        <FieldAction
          icon={CloseCircleIcon}
          label={clear}
          size="md"
          onPress={() => {
            reset();
            input.current?.focus();
          }}
        />
      )}
    </FieldBox>
  );
}
