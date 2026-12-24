/**
 * Açılan katmanların ortak parçası. Davranış React Aria'dan gelir; yer, görünüş, hareket ve modlar burada bir kez yazılır.
 *
 *   AnchoredLayer   Bir butona bağlı panel: Popover, menü, Select, Combobox, DatePicker, TimePicker.
 *                   Pencere `md`den darsa aynı içerik alttan açılan panele girer.
 *   ModalLayer      Perdeli pencere: Dialog ve Sheet.
 *   OverlayPreview  İçindeki açık katmanı bulunduğu yere çizer: belge, kural çizimi, görsel test.
 *
 * Kendi butonu olan bileşen `anchor` verir. React Aria'nın Select, ComboBox ve DatePicker parçaları içinde `anchor` verilmez;
 * hangi butona bağlı ve açık mı olduğu bağlamdan gelir:
 *   <Select><Button />…<AnchoredLayer title={label}><ListBox>…</ListBox></AnchoredLayer></Select>
 */
import { use, useEffect, useEffectEvent, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode, type Ref, type RefObject } from 'react';
import { setInteractionModality } from 'react-aria/useFocusVisible';
import { Dialog, OverlayTriggerStateContext } from 'react-aria-components/Dialog';
import { I18nProvider } from 'react-aria-components/I18nProvider';
import { Modal, ModalOverlay } from 'react-aria-components/Modal';
import { Popover, type PopoverProps } from 'react-aria-components/Popover';
import { commonTexts, useMessages } from '@tofygo/core';
import { CloseIcon } from '@tofygo/icons';
import { breakpoints } from '@tofygo/tokens';
import { Heading } from '../Heading/Heading.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { Text } from '../Text/Text.tsx';
import { cx } from './cx.ts';
import { useDragAway } from './drag.ts';
import { useInterrupt } from './interrupt.ts';
import { useLayer } from './layer.ts';
import { PreviewContext } from './preview.ts';
import { useMergedRef } from './refs.ts';
import { SurfaceContext } from './surface.ts';
import { TriggerProvider } from './trigger.tsx';

const wide = `(min-width: ${breakpoints.md}px)`;
const watchWidth = (notify: () => void) => {
  const query = window.matchMedia(wide);
  query.addEventListener('change', notify);
  return () => query.removeEventListener('change', notify);
};
/** Gövdeye çizilen katmanın kabı penceredir; dar mı diye ona bakılır. */
export const useNarrowWindow = (): boolean =>
  !useSyncExternalStore(
    watchWidth,
    () => window.matchMedia(wide).matches,
    () => true,
  );

interface LayerProps {
  className?: string | undefined;
  id?: string | undefined;
  testID?: string | undefined;
  size?: string | undefined;
  children?: ReactNode;
  /** Katmanın adı. Başlık satırı yoksa yalnızca okunur. */
  title: string;
}

export interface AnchoredLayerProps extends LayerProps {
  ref?: Ref<HTMLElement> | undefined;
  /** Bağlı olduğu öğe ve açık mı. React Aria bağlamının içinde verilmez. */
  anchor?: { ref: RefObject<Element | null>; isOpen: boolean; onOpenChange: (open: boolean) => void; /** Kapanınca odağın döneceği yer, butonu değilse: menü satırdan açıldıysa satır. */ returnTo?: RefObject<Element | null> | undefined } | undefined;
  /** İstenen yön. Sığmazsa karşı yana geçer. */
  placement?: PopoverProps['placement'];
  /** Geniş pencerede de başlık ve kapatma butonu olsun. Dar pencerede her zaman vardır. */
  header?: boolean | undefined;
  /** Dar pencerede de öğesinin yanında kalsın: klavye açıkken yazılan Combobox. */
  stay?: boolean | undefined;
  /** İçerik bir satır listesiyse kap dar boşluk bırakır: satırların kendi iç boşluğu vardır. */
  list?: boolean | undefined;
  /** Yer bir öğeden değil bir noktadan ölçülecekse: sağ tık. */
  getTargetRect?: PopoverProps['getTargetRect'];
}

/** Bir öğeye bağlı panel. Genişliğini bileşenin sınıfı `--_width` ile verir. */
export function AnchoredLayer({ anchor, title, header = false, stay = false, list = false, placement = 'bottom', getTargetRect, size, className, id, testID, children, ref }: AnchoredLayerProps) {
  const layer = useLayer();
  const inherited = use(OverlayTriggerStateContext);
  const narrow = useNarrowWindow() && !stay;
  const preview = use(PreviewContext);
  const titled = header || (narrow && !preview);
  const titleId = useId();
  const popover = useMergedRef(layer.ref, ref);
  const close = () => (anchor ? anchor.onOpenChange(false) : inherited?.close());
  useKeyboardFocus(anchor?.isOpen ?? false);
  const root = { ...layer.root, id, 'data-size': size, 'data-list': list || undefined, 'data-testid': testID, 'aria-label': titled ? undefined : title, 'aria-labelledby': titled ? titleId : undefined, className: cx('tg-overlay tg-scope', className) };
  const content = (sheet: boolean) => (
    <Frame title={titled ? title : undefined} titleId={titleId} onClose={close} drag={sheet}>
      {children}
    </Frame>
  );
  if (preview && anchor)
    return anchor.isOpen ? (
      <div {...root} ref={ref as Ref<HTMLDivElement>} role="group" data-form="anchored" data-preview="" data-entering="">
        <div className="tg-overlay__panel">{content(false)}</div>
      </div>
    ) : null;
  return (
    <I18nProvider locale={layer.locale}>
      <Popover
        {...root}
        {...(anchor && { triggerRef: anchor.ref, isOpen: anchor.isOpen, onOpenChange: anchor.onOpenChange, restoreFocus: (anchor.returnTo ?? anchor.ref) as RefObject<HTMLElement | null> })}
        ref={popover}
        placement={placement}
        getTargetRect={getTargetRect}
        data-form={narrow ? 'sheet' : 'anchored'}
        style={{ zIndex: 'var(--tg-layer-overlay)' }}
      >
        <Settle root={layer.ref} />
        {narrow && <span className="tg-overlay__scrim" />}
        <div className="tg-overlay__panel">{content(narrow)}</div>
      </Popover>
    </I18nProvider>
  );
}

export interface ModalLayerProps extends LayerProps {
  ref?: Ref<HTMLElement> | undefined;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** `window` ortada durur, dar pencerede alta yaslanır. `sheet` her zaman alttadır ve sürüklenir. */
  form: 'window' | 'sheet';
  description?: string | undefined;
  actions?: ReactNode;
  closeOnOutsidePress?: boolean | undefined;
  /** Açılınca odağın gideceği öğe: yazılacak alan. Verilmezse odak pencerenin kendisindedir, silme penceresinde zararsız butondadır. */
  firstFocus?: string | undefined;
}

/** Geri alınamayan bir iş varsa odak ondan önceki, zararsız butona gider: hemen basılan Enter hiçbir şeyi silmez. */
const SAFE_ACTION = ".tg-overlay__actions:has(> [data-variant='critical']) > :not([data-variant='critical'])";

/** Perdeli pencere. Açılınca odak pencereye geçer, kapanınca geldiği yere döner; arkası okunmaz ve kaymaz. */
export function ModalLayer({ open, onOpenChange, form, size, title, description, actions, closeOnOutsidePress = true, firstFocus = SAFE_ACTION, className, id, testID, children, ref }: ModalLayerProps) {
  const layer = useLayer();
  const preview = use(PreviewContext);
  const titleId = useId();
  const descriptionId = useId();
  useKeyboardFocus(open);
  const labels = { 'aria-labelledby': titleId, 'aria-describedby': description ? descriptionId : undefined };
  const root = { ...layer.root, className: 'tg-overlay tg-scope', 'data-form': form, 'data-modal': '' };
  const panel = { id, 'data-size': size, 'data-testid': testID, className: cx('tg-overlay__panel', className) };
  const content = (
    <Frame title={title} titleId={titleId} description={description} descriptionId={descriptionId} actions={actions} onClose={() => onOpenChange(false)} drag={form === 'sheet'}>
      {children}
    </Frame>
  );
  if (preview)
    return open ? (
      <div {...root} data-preview="" data-entering="">
        {form === 'sheet' && <span className="tg-overlay__scrim" />}
        <div {...panel} {...labels} ref={ref as Ref<HTMLDivElement>} role="group">
          {content}
        </div>
      </div>
    ) : null;
  return (
    <I18nProvider locale={layer.locale}>
      <ModalOverlay {...root} ref={layer.ref as Ref<HTMLDivElement>} isOpen={open} onOpenChange={onOpenChange} isDismissable={closeOnOutsidePress}>
        <Settle root={layer.ref} />
        <span className="tg-overlay__scrim" />
        <Modal {...panel} ref={ref as Ref<HTMLDivElement>}>
          <Dialog {...labels} className="tg-overlay__dialog">
            <FirstFocus root={layer.ref} on={firstFocus} />
            {content}
          </Dialog>
        </Modal>
      </ModalOverlay>
    </I18nProvider>
  );
}

/** React Aria odağı pencereye, içeride odaklanan bir öğe yoksa verir. Öğe ondan önce burada odaklanır. */
function FirstFocus({ root, on }: { root: RefObject<HTMLElement | null>; on: string }) {
  const first = useEffectEvent(() => root.current?.querySelector<HTMLElement>(on)?.focus({ preventScroll: true }));
  useEffect(() => first(), []);
  return null;
}

/**
 * Tarayıcı, butona Enter ile basılmasını ekran okuyucu tıklaması gibi bildirir; React Aria da odağı geçişler bitene kadar
 * bekletir. Odak halkası görünüyorsa basan klavyedir: odak beklemeden katmana geçer, hemen basılan Escape de çalışır.
 */
function useKeyboardFocus(isOpen: boolean) {
  useLayoutEffect(() => {
    if (isOpen && document.activeElement?.matches(':focus-visible')) setInteractionModality('keyboard');
  }, [isOpen]);
}

/** Geliş ya da gidiş sürerken ekrana dokunulursa katman beklemeden son hâline geçer. */
function Settle({ root }: { root: RefObject<HTMLElement | null> }) {
  useInterrupt(true, () => {
    const parts = [root.current, ...(root.current?.querySelectorAll(':scope > .tg-overlay__scrim, :scope > .tg-overlay__panel') ?? [])];
    for (const part of parts) for (const animation of part?.getAnimations() ?? []) if (animation instanceof CSSAnimation) animation.finish();
  });
  return null;
}

interface FrameProps {
  /** Verilmezse başlık satırı çizilmez. */
  title: string | undefined;
  titleId: string;
  description?: string | undefined;
  descriptionId?: string | undefined;
  actions?: ReactNode;
  drag: boolean;
  onClose: () => void;
  children: ReactNode;
}

/** Panelin içi: başlık satırı, kayan içerik, altta sabit butonlar. */
function Frame({ title, titleId, description, descriptionId, actions, drag, onClose, children }: FrameProps) {
  const messages = useMessages(commonTexts);
  const head = useDragAway({ box: '.tg-overlay__panel', scrim: '.tg-overlay__scrim', toward: 'down', onClose });
  const body = useRef<HTMLDivElement>(null);
  const scrolls = useScrolls(body);
  return (
    // Dıştaki bir Tooltip'in bağı katmanın içindeki butonlara geçmesin.
    <TriggerProvider value={null}>
      {title !== undefined && (
        <div className="tg-overlay__head" {...(drag && head)}>
          {drag && <span className="tg-overlay__handle" aria-hidden="true" />}
          <Heading level={2} size="card" id={titleId} className="tg-overlay__title">
            {title}
          </Heading>
          <div className="tg-overlay__close">
            <IconButton icon={CloseIcon} label={messages.close} size="md" onPress={onClose} />
          </div>
        </div>
      )}
      {(description || children) && (
        <div ref={body} className="tg-overlay__body" data-titled={title !== undefined || undefined} {...(scrolls && { tabIndex: 0, role: 'region', 'aria-labelledby': title === undefined ? undefined : titleId })}>
          {description && (
            <Text id={descriptionId} tone="soft">
              {description}
            </Text>
          )}
          {/* Panel kendi zeminini çizer. */}
          <SurfaceContext value={null}>{children}</SurfaceContext>
        </div>
      )}
      {actions && (
        <div className="tg-overlay__actions" data-scrolls={scrolls || undefined}>
          {actions}
        </div>
      )}
    </TriggerProvider>
  );
}

/** İçerik kabına sığmıyor mu? Sığmayan bölge klavyeyle de kayabilmeli, alttaki butonlar da ondan bir çizgiyle ayrılmalı. */
function useScrolls(box: RefObject<HTMLElement | null>): boolean {
  const [scrolls, setScrolls] = useState(false);
  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setScrolls(element.scrollHeight > element.clientHeight + 1));
    for (const part of [element, ...element.children]) observer.observe(part);
    return () => observer.disconnect();
  }, [box]);
  return scrolls;
}
