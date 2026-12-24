import { useControllableState } from './controllable.ts';

/** Kaç öğe seçilebilir? */
export type SelectionMode = 'single' | 'multiple';

/** Seçimin kuralı. */
export interface SelectionRules {
  mode?: SelectionMode | undefined;
  /** Seçim boş kalmasın. */
  required?: boolean | undefined;
}

/** Öğeyi seçer ya da seçimden çıkarır. Değişiklik yoksa aynı dizi döner. */
export function toggleSelected(selected: readonly string[], id: string, rules: SelectionRules = {}): readonly string[] {
  const { mode = 'single', required = false } = rules;
  if (selected.includes(id)) {
    return required && selected.length === 1 ? selected : selected.filter((held) => held !== id);
  }
  return mode === 'single' ? [id] : [...selected, id];
}

/** Kutulu listede bir seçeneği işaretler ya da bırakır. Sıra seçeneklerindir; o an listede olmayan seçimler başta kalır. */
export function toggleOption(options: readonly { value: string }[], picked: readonly string[], changed: string): readonly string[] {
  const listed = options.map((option) => option.value);
  return [...picked.filter((value) => !listed.includes(value)), ...listed.filter((value) => picked.includes(value) !== (value === changed))];
}

/** Listenin ne kadarı seçili? "Tümünü seç" kutusu bunu gösterir. */
export function selectionExtent(ids: readonly string[], selected: readonly string[]): 'none' | 'some' | 'all' {
  const count = ids.filter((id) => selected.includes(id)).length;
  if (count === 0) return 'none';
  return count === ids.length ? 'all' : 'some';
}

/** Hepsini seçer; hepsi seçiliyse hepsini bırakır. Listede olmayan seçimlere dokunmaz. */
export function toggleAll(ids: readonly string[], selected: readonly string[]): readonly string[] {
  const others = selected.filter((id) => !ids.includes(id));
  return selectionExtent(ids, selected) === 'all' ? others : [...others, ...ids];
}

/** `useSelection` ayarları. */
export interface SelectionOptions extends SelectionRules {
  selected?: readonly string[] | undefined;
  defaultSelected?: readonly string[] | undefined;
  onChange?: ((selected: readonly string[]) => void) | undefined;
}

/** Tekli ya da çoklu seçim, kontrollü ya da kontrolsüz. */
export function useSelection(options: SelectionOptions = {}) {
  const { selected: value, defaultSelected = [], onChange } = options;
  const [selected, setSelected] = useControllableState({ value, defaultValue: defaultSelected, onChange });
  return {
    selected,
    isSelected: (id: string) => selected.includes(id),
    extent: (ids: readonly string[]) => selectionExtent(ids, selected),
    set: setSelected,
    toggle: (id: string) => setSelected(toggleSelected(selected, id, options)),
    toggleAll: (ids: readonly string[]) => setSelected(toggleAll(ids, selected)),
    clear: () => setSelected([]),
  };
}
