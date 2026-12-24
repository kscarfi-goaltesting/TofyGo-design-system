/** Yazılarak süzülen listenin ortak parçaları: Combobox ve TagInput. İkisi de React Aria'nın `ComboBox` parçası içinde çizilir. */
import { use, useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { destroyAnnouncer } from 'react-aria/private/live-announcer/LiveAnnouncer';
import { ListBoxContext, ListStateContext } from 'react-aria-components/ListBox';
import { PopoverContext } from 'react-aria-components/Popover';
import { ComboBoxStateContext } from 'react-aria-components/ComboBox';
import { ComboboxTexts, useMessages, type ControlSize } from '@tofygo/core';
import { optionSizes } from './option-list.tsx';
import { AnchoredLayer } from './overlay.tsx';
import { PreviewContext } from './preview.ts';

/** Alanın kutusunu girişinden bulur: liste kutunun genişliğindedir. İkinci değer girişin `ref`idir. */
export function useFieldBox() {
  const box = useRef<HTMLElement>(null);
  const attach = useCallback((control: HTMLElement | null) => {
    box.current = control?.closest<HTMLElement>('.tg-field__box') ?? null;
  }, []);
  return [box, attach] as const;
}

export interface OptionLayerProps {
  /** Alanın kutusu: liste onun altında ve onun genişliğinde durur. */
  box: RefObject<HTMLElement | null>;
  title: string;
  size: ControlSize;
  /** Listeye sığmayan seçenekler var: sonunda yazmaya devam etmesi söylenir. */
  more?: boolean | undefined;
  children: ReactNode;
}

/** Listenin kabı. Dar pencerede de alanın yanında kalır: yazılan yazı panelin altında kaybolmasın. */
export function OptionLayer({ box, title, size, more, children }: OptionLayerProps) {
  const messages = useMessages(ComboboxTexts);
  const state = use(ComboBoxStateContext);
  const preview = use(PreviewContext);
  // React Aria genişliği yalnızca girişle açma butonundan ölçer; kutunun boşluğu ve temizleme butonu dışarıda kalırdı.
  const popover = use(PopoverContext);
  const [width, setWidth] = useState(0);
  const isOpen = state?.isOpen ?? false;
  useLayoutEffect(() => {
    if (!isOpen || !box.current) return;
    const observer = new ResizeObserver(() => setWidth(box.current?.offsetWidth ?? 0));
    observer.observe(box.current);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- genişlik ancak çizildikten sonra ölçülür; ilk karede yanlış durmasın
    setWidth(box.current.offsetWidth);
    return () => observer.disconnect();
  }, [isOpen, box]);
  // React Aria seçenekleri önce görünmeyen bir ağaçta toplar; orada durum yoktur, satırlar yine de çizilir.
  if (!state) return children;
  // Belge görünümünde birkaç liste yan yana açık durur. Alana bağlansalar her biri ötekini okuyucudan gizlerdi: liste orada tek başınadır.
  if (preview)
    return (
      <AnchoredLayer list className="tg-option-list" size={optionSizes[size]} title={title} anchor={{ ref: box, isOpen: true, onOpenChange: () => {} }}>
        <ListStateContext value={null}>
          <ListBoxContext value={null}>{children}</ListBoxContext>
        </ListStateContext>
      </AnchoredLayer>
    );
  return (
    <PopoverContext value={{ ...popover, style: { '--trigger-width': `${width}px` } as CSSProperties }}>
      <AnchoredLayer stay list className="tg-option-list" size={optionSizes[size]} title={title} placement="bottom start" anchor={{ ref: box, isOpen, onOpenChange: (open) => !open && state.close() }}>
        {children}
        {more && <span className="tg-option-list__notice">{messages.more}</span>}
      </AnchoredLayer>
    </PopoverContext>
  );
}

/** Listenin durumunu söyler: kaç sonuç var, bekleniyor mu, sonuç yok mu. */
export function OptionStatus({ field, loading, empty, more }: Pick<OptionLayerProps, 'more'> & { field: RefObject<HTMLElement | null>; loading?: boolean | undefined; empty: string }) {
  const messages = useMessages(ComboboxTexts);
  const state = use(ComboBoxStateContext);
  const preview = use(PreviewContext);
  const open = !preview && state !== null && state.isOpen;
  const count = state?.collection.size ?? 0;
  useQuietPage(open, field);
  useEffect(() => {
    // React Aria sayıyı kendi metniyle de söyler ve Türkçesi bozuktur. Onunki silinir, aynı şey iki kez okunmaz.
    if (open) queueMicrotask(destroyAnnouncer);
  }, [open, count]);
  return (
    // İşaret, React Aria'nın sayfayı gizlerken bu bölgeyi açık bırakmasını sağlar.
    <span className="tg-hidden" role="status" data-live-announcer="">
      {!open ? '' : count > 0 ? (more ? messages.more : messages.results(count)) : loading ? messages.loading : empty}
    </span>
  );
}

/**
 * Yazılan alanın listesi açıkken React Aria sayfanın kalanını ekran okuyucudan gizler ama dokunuşa açık bırakır:
 * dışarı dokunan, alttaki butona da basardı. Gizlenen her şey o sürede `inert` olur; alanın kendi butonları çalışır.
 */
function useQuietPage(open: boolean, field: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    let quiet: HTMLElement[] = [];
    // React Aria işaretini aynı anda koyar; bir kare sonra hepsi yerindedir.
    const frame = requestAnimationFrame(() => {
      quiet = [...document.querySelectorAll<HTMLElement>('[aria-hidden="true"]')].filter((part) => part instanceof HTMLElement && !part.inert && !field.current?.contains(part));
      for (const part of quiet) part.inert = true;
    });
    return () => {
      cancelAnimationFrame(frame);
      for (const part of quiet) part.inert = false;
    };
  }, [open, field]);
}
