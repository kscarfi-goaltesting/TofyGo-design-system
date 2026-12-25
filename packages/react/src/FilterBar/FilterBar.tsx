import { use, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { PopoverContext } from 'react-aria-components/Popover';
import { activeFilters, FilterBarTexts, filterWords, useAskedResult, useControllableState, useMessages, withFilter, type FilterBarProps as CoreFilterBarProps, type FilterOption, type FilterValue } from '@ds/core';
import { FilterIcon } from '@ds/icons';
import { breakpoints } from '@ds/tokens';
import { Button } from '../Button/Button.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { AnchoredLayer } from '../internal/overlay.tsx';
import { PanelFoot } from '../internal/panel-foot.tsx';
import { isLong, PickField, PickGroup, type PickGroupProps } from '../internal/pick-list.tsx';
import { PreviewContext } from '../internal/preview.ts';
import { useMergedRef } from '../internal/refs.ts';
import { withWord } from '../internal/spoken.tsx';
import { TriggerProvider } from '../internal/trigger.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface FilterBarProps extends CoreFilterBarProps, WebProps<HTMLDivElement> {}

/** Listeler butonun eninden geniş açılır. Kutu, ikon ve kelime dar listeye sığmaz, kelime bölünürdü. */
const roomy = { style: { '--ds-option-list-min-width': 'var(--ds-filter-bar-list-width)' } as CSSProperties };

export function FilterBar({ label, filters, value: given, defaultValue = {}, onChange, result, size = 'md', testID, className, id, ref }: FilterBarProps) {
  useAdultOnly('FilterBar');
  const messages = useMessages(FilterBarTexts);
  const preview = use(PreviewContext);
  const root = useRef<HTMLDivElement>(null);
  const [value, setValue] = useControllableState<FilterValue>({ value: given, defaultValue, onChange });
  // Açık liste. `width`: butonun açılırkenki eni, satır ona göre bölünür. Önizlemede ilki açıktır.
  const [open, setOpen] = useState<{ id: string; width?: number | undefined } | null>(preview && filters[0] ? { id: filters[0].id } : null);
  const [cleared, setCleared] = useState(false);
  const [said, ask] = useAskedResult(result);
  const folded = useFolded(root, [size, ...filters.map((filter) => filter.label)].join());
  const any = activeFilters(value) > 0;

  const change = (next: FilterValue) => {
    ask();
    setCleared(activeFilters(next) === 0);
    setValue(next);
  };
  const pick = (filter: FilterOption, picked: readonly string[]) => change(withFilter(value, filter.id, picked));

  return (
    <div ref={useMergedRef(root, ref)} id={id} role="group" aria-label={label} className={cx('ds-filter-bar', className)} data-size={size} data-testid={testID}>
      <PopoverContext value={roomy}>
        {folded ? (
          <FilterMenu label={label} filters={filters} value={value} onPick={pick} onClear={() => change({})} result={result} size={size} />
        ) : (
          filters.map((filter, index) => {
            const { id: key, label: name, options, multiple } = filter;
            const picked = value[key] ?? [];
            const words = filterWords(options, picked);
            const isOpen = open?.id === key;
            return (
              <div key={key} className="ds-filter-bar__filter" data-chosen={words ? '' : undefined} data-open={isOpen || undefined} style={{ flexBasis: isOpen ? open.width : undefined }}>
                <PickField
                  box={{ size, className: 'ds-filter-bar__box ds-press' }}
                  title={name}
                  text={words ? withWord((choice) => messages.chosen(name, choice), words.first, options.find((option) => picked.includes(option.value))?.lang) : name}
                  more={words?.more}
                  spoken={words ? messages.chosen(name, words.more > 0 ? messages.more(words.first, words.more) : words.first) : name}
                  options={options}
                  picked={picked}
                  onPick={(next) => pick(filter, next)}
                  single={!multiple}
                  searchable={isLong(options)}
                  open={isOpen}
                  onOpenChange={(next) => setOpen(next ? { id: key, width: (root.current?.children[index] as HTMLElement).offsetWidth } : null)}
                />
              </div>
            );
          })
        )}
      </PopoverContext>
      <div className="ds-filter-bar__outcome">
        {result && <span className="ds-filter-bar__result">{result}</span>}
        {!folded && (
          // Yeri baştan ayrılır: ilk seçimde altındaki liste kaymaz.
          <div className="ds-filter-bar__clear" data-visible={any || undefined} inert={!any}>
            <Button
              variant="quiet"
              size={size}
              onPress={() => {
                change({});
                // Buton seçimle birlikte gider, odak boşta kalmaz.
                root.current?.querySelector('button')?.focus();
              }}
            >
              {messages.clear}
            </Button>
          </div>
        )}
      </div>
      {/* Açık liste sayfanın geri kalanını okuyucudan gizler, bu bölge açık kalır. */}
      <span className="ds-hidden" data-live-announcer="">
        <Announce text={cleared ? messages.cleared : ''} />
        <Announce text={said} />
      </span>
    </div>
  );
}

interface FilterMenuProps extends Pick<FilterBarProps, 'label' | 'filters' | 'result'> {
  value: FilterValue;
  onPick: (filter: FilterOption, picked: readonly string[]) => void;
  onClear: () => void;
  size: NonNullable<FilterBarProps['size']>;
}

/** Dar kap: tek buton ve bütün süzgeçlerin durduğu panel. */
function FilterMenu({ label, filters, value, onPick, onClear, result, size }: FilterMenuProps) {
  const messages = useMessages(FilterBarTexts);
  const preview = use(PreviewContext);
  const panelId = useId();
  const button = useRef<HTMLElement>(null);
  const done = useRef<HTMLButtonElement>(null);
  const [isOpen, setOpen] = useState(preview);
  const [start, setStart] = useState<PickGroupProps['start']>(true);
  const count = activeFilters(value);
  return (
    <div className="ds-filter-bar__filter">
      <TriggerProvider
        value={{
          ref: button,
          onPress: () => {
            setStart(button.current?.matches(':focus-visible') ? 'first' : true);
            setOpen(!isOpen);
          },
          props: { 'aria-haspopup': 'dialog', 'aria-expanded': isOpen, 'aria-controls': isOpen ? panelId : undefined },
        }}
      >
        <Button variant="quiet" size={size} icon={FilterIcon}>
          {messages.open(count)}
        </Button>
      </TriggerProvider>
      <AnchoredLayer list id={panelId} className="ds-option-list" title={label} placement="bottom start" anchor={{ ref: button, isOpen, onOpenChange: setOpen }}>
        <div className="ds-pick-list">
          <div className="ds-options ds-pick-list__rows">
            {filters.map((filter, index) => (
              <PickGroup key={filter.id} title={filter.label} options={filter.options} picked={value[filter.id] ?? []} onPick={(next) => onPick(filter, next)} single={!filter.multiple} size={size} start={index === 0 && !preview && start} />
            ))}
          </div>
          <PanelFoot
            onClear={
              count > 0 &&
              (() => {
                onClear();
                done.current?.focus();
              })
            }
            clear={messages.clear}
            onDone={() => setOpen(false)}
            done={done}
          >
            {result && <span className="ds-panel-foot__words">{result}</span>}
          </PanelFoot>
        </div>
      </AnchoredLayer>
    </div>
  );
}

/**
 * Süzgeçler tek butona iner mi? Dar kapta iner; geniş kapta da iki satırı aşacaksa iner. Aşıp aşmadığı yazının enine
 * bağlıdır: çizilir, tarayıcı ekrana vermeden ölçülür. Kap değişince yeniden bakılır, seçim düzeni değiştirmez:
 * kişi bir şey seçerken butonlar altından gitmez.
 */
function useFolded(root: RefObject<HTMLElement | null>, names: string): boolean {
  const [width, setWidth] = useState(0);
  const [over, setOver] = useState({ names, width: 0 });
  const folded = width > 0 && (width < breakpoints.md || (over.names === names && width <= over.width));
  const focused = useRef(false);
  useLayoutEffect(() => {
    const box = root.current;
    if (!box) return;
    const measure = () => {
      focused.current = box.contains(document.activeElement);
      if (box.offsetWidth > 0) setWidth(box.offsetWidth);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [root]);
  useLayoutEffect(() => {
    const box = root.current;
    if (!box || folded || width === 0) return;
    const parts = [...box.querySelectorAll<HTMLElement>(':scope > div')].filter((part) => part.offsetWidth > 0);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- kaç satır tuttuğu ancak çizilince bilinir; ekrana verilmeden düzelir
    if (parts.filter((part) => part.offsetLeft === parts[0]?.offsetLeft).length > 2) setOver({ names, width: box.offsetWidth });
  }, [root, names, width, folded]);
  // Odaktaki buton düzenle birlikte sayfadan çıkar; odak yerine gelene geçer.
  useEffect(() => {
    if (focused.current && !root.current?.contains(document.activeElement)) root.current?.querySelector('button')?.focus();
  }, [root, folded]);
  return folded;
}
