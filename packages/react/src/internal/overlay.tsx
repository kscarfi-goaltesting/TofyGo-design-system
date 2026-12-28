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
import { commonTexts, ControlGroupContext, useLastShown, useMessages } from '@ds/core';
import { CloseIcon } from '@ds/icons';
import { breakpoints } from '@ds/tokens';
import { Heading } from '../Heading/Heading.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { Text } from '../Text/Text.tsx';
import { cx } from './cx.ts';
import { useDragAway } from './drag.ts';
import { useInterrupt } from './interrupt.ts';
import { useExitKey, useLayer } from './layer.ts';
import { DescribesContext } from './list.ts';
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
export function AnchoredLayer(props: AnchoredLayerProps) {
  const { anchor } = props;
  const { title, header = false, stay = false, list = false, placement = 'bottom', getTargetRect, size, className, id, testID, children, ref } = useLastShown(anchor?.isOpen ?? true, props);
  const layer = useLayer();
  const inherited = use(OverlayTriggerStateContext);
  const narrow = useNarrowWindow() && !stay;
  const preview = use(PreviewContext);
  const titled = header || (narrow && !preview);
  const titleId = useId();
  const popover = useMergedRef(layer.ref, ref);
  const exitKey = useExitKey(anchor?.isOpen ?? inherited?.isOpen ?? false, layer.ref);
  const body = useRef<HTMLDivElement>(null);
  const close = () => (anchor ? anchor.onOpenChange(false) : inherited?.close());
  useKeyboardFocus(anchor?.isOpen ?? false);
  const root = { ...layer.root, id, 'data-size': size, 'data-list': list || undefined, 'data-testid': testID, 'aria-label': titled ? undefined : title, 'aria-labelledby': titled ? titleId : undefined, className: cx('ds-overlay ds-scope', className) };
  const content = (sheet: boolean) => (
    <Frame body={body} title={titled ? title : undefined} titleId={titleId} onClose={close} drag={sheet}>
      {children}
    </Frame>
  );
  if (preview && anchor)
    return anchor.isOpen ? (
      <div {...root} ref={ref as Ref<HTMLDivElement>} role="group" data-form="anchored" data-preview="">
        <div className="ds-overlay__panel">{content(false)}</div>
      </div>
    ) : null;
  return (
    <I18nProvider locale={layer.locale}>
      <Popover
        key={exitKey}
        {...root}
        {...(anchor && { triggerRef: anchor.ref, isOpen: anchor.isOpen, onOpenChange: anchor.onOpenChange, restoreFocus: (anchor.returnTo ?? anchor.ref) as RefObject<HTMLElement | null> })}
        ref={popover}
        placement={placement}
        getTargetRect={getTargetRect}
        // Panel yeniden ölçülürken bir an ekran boyuna açılır. React Aria odaklanan satırı bu kutuda yerinde tutar, yoksa içerik başa kayar.
        scrollRef={body}
        data-form={narrow ? 'sheet' : 'anchored'}
        style={{ zIndex: 'var(--ds-layer-overlay)' }}
      >
        <WayBack open={anchor ? anchor.isOpen : inherited?.isOpen} />
        <Settle root={layer.ref} />
        {narrow && <span className="ds-overlay__scrim" />}
        <div className="ds-overlay__panel">{content(narrow)}</div>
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
  /** İki çıkışı olan pencere: kapatma butonu yoktur, yalnızca alttaki butonlarla ve Esc ile kapanır. */
  alert?: boolean | undefined;
  /** Açılınca odağın gideceği öğe: yazılacak alan. Verilmezse odak pencerenin kendisindedir, silme penceresinde zararsız butondadır. */
  firstFocus?: string | undefined;
}

/** Geri alınamayan bir iş varsa odak ondan önceki, zararsız butona gider: hemen basılan Enter hiçbir şeyi silmez. */
const SAFE_ACTION = ".ds-overlay__actions:has(> [data-variant='danger']) > :not([data-variant='danger'])";

/** Perdeli pencere. Açılınca odak pencereye geçer, kapanınca geldiği yere döner; arkası okunmaz ve kaymaz. */
export function ModalLayer(props: ModalLayerProps) {
  const { open, onOpenChange } = props;
  const { form, size, title, description, actions, alert = false, closeOnOutsidePress = !alert, firstFocus = SAFE_ACTION, className, id, testID, children, ref } = useLastShown(open, props);
  const layer = useLayer();
  const preview = use(PreviewContext);
  const titleId = useId();
  const descriptionId = useId();
  const bodyId = useId();
  useKeyboardFocus(open);
  const exitKey = useExitKey(open, layer.ref);
  // Pencere, onu açan öğenin yönünden büyür ve oraya döner. Odakta öğe yoksa ortasından.
  useLayoutEffect(() => {
    const from = open && document.querySelector(':focus')?.getBoundingClientRect();
    const box = layer.ref.current?.querySelector<HTMLElement>('.ds-overlay__panel');
    if (from && box) box.style.transformOrigin = `${from.x + from.width / 2 - box.offsetLeft}px ${from.y + from.height / 2 - box.offsetTop}px`;
  }, [open, layer.ref]);
  // Uyarı penceresinde silineceklerin listesi de açıklamadır: odak butondayken cümleyle birlikte okunur.
  const labels = { 'aria-labelledby': titleId, 'aria-describedby': alert && children ? bodyId : description ? descriptionId : undefined };
  const root = { ...layer.root, className: 'ds-overlay ds-scope', 'data-form': form, 'data-modal': '' };
  const panel = { id, 'data-size': size, 'data-testid': testID, className: cx('ds-overlay__panel', className) };
  const content = (
    <Frame title={title} titleId={titleId} description={description} descriptionId={descriptionId} bodyId={bodyId} actions={actions} onClose={() => onOpenChange(false)} fixed={alert} drag={form === 'sheet'}>
      {children}
    </Frame>
  );
  if (preview)
    return open ? (
      <div {...root} data-preview="">
        {form === 'sheet' && <span className="ds-overlay__scrim" />}
        <div {...panel} {...labels} ref={ref as Ref<HTMLDivElement>} role="group">
          {content}
        </div>
      </div>
    ) : null;
  return (
    <I18nProvider locale={layer.locale}>
      <ModalOverlay key={exitKey} {...root} ref={layer.ref as Ref<HTMLDivElement>} isOpen={open} onOpenChange={onOpenChange} isDismissable={closeOnOutsidePress}>
        <WayBack open={open} />
        <Settle root={layer.ref} />
        <span className="ds-overlay__scrim" />
        <Modal {...panel} ref={ref as Ref<HTMLDivElement>}>
          <Dialog {...labels} role={alert ? 'alertdialog' : 'dialog'} className="ds-overlay__dialog">
            <FirstFocus root={layer.ref} on={firstFocus} />
            {content}
          </Dialog>
        </Modal>
      </ModalOverlay>
    </I18nProvider>
  );
}

/**
 * Pencereyi açan öğe iş bitince sayfadan kalkmış olabilir: silinen satırın butonu. Odak o zaman sayfanın başına düşmez,
 * butonun durduğu yerden kalan en yakın kaba geçer: sonraki Tab oradan sürer, ekran okuyucu orada yazan sonucu okur.
 */
function WayBack({ open }: { open: boolean | undefined }) {
  // React Aria seçim listesinin içini kapalıyken de bir kez çizer. O çizim bir açılış değildir, geri dönülecek yeri yoktur.
  const around = useEffectEvent(() => {
    const boxes: HTMLElement[] = [];
    const opener = open && document.activeElement !== document.body ? document.activeElement : null;
    for (let at = opener?.parentElement; at && at !== document.body; at = at.parentElement) boxes.push(at);
    return boxes;
  });
  // Bir kez okunur: geliştirme kipi etkiyi yeniden koşturduğunda odak çoktan pencerenin içindedir.
  const found = useRef<HTMLElement[]>(null);
  useLayoutEffect(() => {
    const boxes = (found.current ??= around());
    const settle = () => {
      const place = boxes.find((box) => box.isConnected);
      if (document.activeElement !== document.body || !place) return;
      if (!place.hasAttribute('tabindex')) {
        // Kap basılacak bir şey değildir: halka çizilmez, odak ayrılınca iz kalmaz.
        place.tabIndex = -1;
        place.style.outline = 'none';
        place.addEventListener(
          'blur',
          () => {
            place.removeAttribute('tabindex');
            place.style.outline = '';
          },
          { once: true },
        );
      }
      place.focus({ preventScroll: true });
    };
    // React Aria odağı bir sonraki karede geri verir; yerini bulduysa burada iş kalmaz.
    return () => void requestAnimationFrame(() => requestAnimationFrame(settle));
  }, []);
  return null;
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

/**
 * Açılış sürerken panele dokunulursa ya da içinde tuşa basılırsa panel beklemeden yerine oturur.
 * Kapatan iş (Escape, dışarıya dokunmak) oturtmaz: panel bulunduğu yerden geri döner.
 * Kapanan panelde Enter ya da boşluğa basılırsa basış içerideki butona ulaşmaz: iş iki kez yapılmaz. Panelin kalkması
 * beklenmez, React Aria yavaş makinede bir basış kadar gecikebiliyor.
 */
function Settle({ root }: { root: RefObject<HTMLElement | null> }) {
  useInterrupt(true, (event) => {
    const layer = root.current;
    const { key } = event as KeyboardEvent;
    if (!layer || event.target === layer || !layer.contains(event.target as Node) || key === 'Escape') return;
    if (layer.hasAttribute('data-exiting') && (key === 'Enter' || key === ' ')) {
      event.preventDefault();
      event.stopPropagation();
    }
    for (const part of [layer, ...layer.children]) for (const animation of part.getAnimations()) animation.finish();
  });
  // React Aria seçili satıra kaydırırken küçük duran paneli ölçer ve eksik kaydırır. Tarayıcı kendi ölçüsüyle tamamlar.
  useEffect(() => {
    const frame = requestAnimationFrame(() => root.current?.querySelector('[data-list] [data-focused]')?.scrollIntoView({ block: 'nearest' }));
    return () => cancelAnimationFrame(frame);
  }, [root]);
  return null;
}

interface FrameProps {
  /** Kayan kutu, dışarıdan ona bakan varsa. */
  body?: RefObject<HTMLDivElement | null> | undefined;
  /** Verilmezse başlık satırı çizilmez. */
  title: string | undefined;
  titleId: string;
  description?: string | undefined;
  descriptionId?: string | undefined;
  bodyId?: string | undefined;
  actions?: ReactNode;
  drag: boolean;
  /** Başlık satırında kapatma butonu olmasın. */
  fixed?: boolean | undefined;
  onClose: () => void;
  children: ReactNode;
}

/** Panelin içi: başlık satırı, kayan içerik, altta sabit butonlar. */
function Frame({ body: outer, title, titleId, description, descriptionId, bodyId, actions, drag, fixed, onClose, children }: FrameProps) {
  const messages = useMessages(commonTexts);
  const head = useDragAway({ box: '.ds-overlay__panel', scrim: '.ds-overlay__scrim', toward: 'down', onClose });
  const own = useRef<HTMLDivElement>(null);
  const body = outer ?? own;
  const scrolls = useScrolls(body);
  return (
    // Dıştaki bir Tooltip'in bağı ve butonun durduğu grubun biçimi katmanın içindeki butonlara geçmesin.
    <TriggerProvider value={null}>
      <ControlGroupContext value={null}>
        {title !== undefined && (
          <div className="ds-overlay__head" data-scrolls={scrolls || undefined} {...(drag && head)}>
            {drag && <span className="ds-overlay__handle" aria-hidden="true" />}
            <Heading level={2} size="card" id={titleId} className="ds-overlay__title">
              {title}
            </Heading>
            {!fixed && (
              <div className="ds-overlay__close">
                <IconButton icon={CloseIcon} label={messages.close} size="md" onPress={onClose} />
              </div>
            )}
          </div>
        )}
        {(description || children) && (
          <div ref={body} id={bodyId} className="ds-overlay__body" data-titled={title === undefined ? undefined : fixed ? '' : 'closes'} {...(scrolls && { tabIndex: 0, role: 'region', 'aria-labelledby': title === undefined ? undefined : titleId })}>
            {description && (
              <Text id={descriptionId} tone="soft">
                {description}
              </Text>
            )}
            {/* Panel kendi zeminini çizer. */}
            <SurfaceContext value={null}>
              <DescribesContext value={fixed === true}>{children}</DescribesContext>
            </SurfaceContext>
          </div>
        )}
        {actions && (
          <div className="ds-overlay__actions" data-scrolls={scrolls || undefined}>
            {actions}
          </div>
        )}
      </ControlGroupContext>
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
