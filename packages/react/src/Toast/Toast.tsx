import { createContext, use, useEffect, useMemo, useRef, useState, type FocusEvent, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { createToastQueue, timing, ToastTexts, useMessages, usePresence, useToastQueue, useMoment, type ToastActions, type ToastContent, type ToastProps as CoreToastProps, type ToastProviderProps, type ToastQueue } from '@ds/core';
import { AppContext, useApp } from '../AppProvider/context.ts';
import { Button } from '../Button/Button.tsx';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { useDragAway } from '../internal/drag.ts';
import { useHiddenPause } from '../internal/hidden-pause.ts';
import { useInterrupt } from '../internal/interrupt.ts';
import { useLayer } from '../internal/layer.ts';
import { Notice, tintOf, useNoticeText } from '../internal/notice.tsx';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { TimeContext, TimeLine, type NoticeTime } from '../internal/time-line.tsx';
import type { WebProps } from '../internal/web-props.ts';

export type { ToastActions, ToastContent, ToastProviderProps } from '@ds/core';
export interface ToastProps extends CoreToastProps, WebProps<HTMLDivElement> {}

/** Haberin kutusu. Uygulamada `useToast` çizer; belgede ve görsel testte tek başına durur. */
export function Toast({ title, description, tone = 'neutral', variant, showTime, icon, action, onClose, testID, className, id, ref }: ToastProps) {
  const time = use(TimeContext);
  return (
    <div ref={ref} id={id} className={cx('ds-toast', className)} data-tone={tone} {...tintOf(tone, variant)} data-testid={testID}>
      <Notice
        tone={tone}
        variant={variant}
        icon={icon}
        title={title}
        onClose={onClose}
        action={
          action && (
            <Button size="sm" variant="secondary" onPress={action.onPress}>
              {action.label}
            </Button>
          )
        }
      >
        {description}
      </Notice>
      {showTime && time !== null && <TimeLine tone={tone} time={time ?? null} />}
    </div>
  );
}

const ToastContext = createContext<ToastActions | null>(null);

/** Haber gösterir: `const toast = useToast(); toast.show({ title: 'Report saved' })`. */
export function useToast(): ToastActions {
  const toast = use(ToastContext);
  if (!toast) throw new Error('useToast: ekranın üstünde ToastProvider yok. Uygulamanın köküne, AppProvider’ın içine bir kez koy.');
  // Haberi kök çizer ama çağıran ekran söyler: boyunu, sözünü ve kırmızıya izni onun kitlesi belirler.
  const { audience } = useApp();
  return useMemo(() => ({ ...toast, show: (content, options) => toast.show({ audience, ...content }, options) }), [toast, audience]);
}

/** Haberlerin çizildiği yer. Uygulamanın kökünde, AppProvider'ın içinde bir kez durur. */
export function ToastProvider({ children, queue: given }: ToastProviderProps) {
  const [own] = useState(() => createToastQueue<ToastContent>());
  const queue = given ?? own;
  const actions = useMemo<ToastActions>(() => ({ show: queue.show, dismiss: queue.dismiss }), [queue]);
  return (
    <ToastContext value={actions}>
      {children}
      <ToastRegion queue={queue} />
    </ToastContext>
  );
}

/** Ekrandaki tek haber. Üstten gelir: ana buton her zaman alttadır, haber onu örtmez. */
function ToastRegion({ queue }: { queue: ToastQueue<ToastContent> }) {
  const { current } = useToastQueue(queue);
  const reduced = useReducedMotion();
  // Sıradaki haber, önceki gittikten sonra gelir.
  const [held, setHeld] = useState(current);
  const isOpen = current !== null && current.id === held?.id;
  const { phase, isMounted, finish } = usePresence(isOpen, reduced ? timing.reduced : timing.close);
  if (held !== current && (isOpen || !isMounted)) setHeld(current);
  useInterrupt(phase === 'closing', finish);
  const app = useApp();
  const audience = held?.content.audience ?? app.audience;
  const scope = useMemo(() => ({ ...app, audience }), [app, audience]);

  useHiddenPause(queue);

  return (
    held && (
      <AppContext value={scope}>
        <ToastSpot key={held.id} content={held.content} duration={held.duration} isTimed={held.isTimed} closing={phase === 'closing'} queue={queue} />
      </AppContext>
    )
  );
}

function ToastSpot({ content, duration, isTimed, closing, queue }: { content: ToastContent; duration: number | null; isTimed: boolean; closing: boolean; queue: ToastQueue<ToastContent> }) {
  const messages = useMessages(ToastTexts);
  const moment = useMoment();
  const layer = useLayer();
  const said = useNoticeText(content.tone ?? 'neutral', content.title, content.description);
  const cameFrom = useRef<Element | null>(null);
  const arrived = useRef(moment);
  useEffect(() => void arrived.current('notice'), []);

  // Klavyeyle ve ekran okuyucuyla habere ulaşmak zaman alır: içinde iş olan haber kapatılana kadar durur (WCAG 2.2.1).
  // Uygulama kendi süresini verdiyse o geçerlidir.
  // Hata da okunup kapatılmadan gitmez.
  const { action, tone } = content;
  const waits = (Boolean(action) || tone === 'danger') && !isTimed;
  useEffect(() => {
    if (!waits) return;
    queue.pause('focus');
    return () => queue.resume('focus');
  }, [waits, queue]);

  // Giderken çizgi olduğu yerde kalır: sıradaki haberin süresi buraya yazılmaz.
  const { left, paused } = useToastQueue(queue);
  const running = !closing && !waits && duration !== null && left !== null ? { left, total: duration, paused } : null;
  const [time, setTime] = useState<NoticeTime | null>(running);
  if (running && (running.left !== time?.left || running.paused !== time.paused || running.total !== time.total)) setTime(running);

  const close = () => {
    const root = layer.ref.current;
    // Odak kapanan haberdeyse geldiği yere döner, sayfanın başına düşmez.
    if (root?.contains(document.activeElement)) (cameFrom.current as HTMLElement | null)?.focus({ preventScroll: true });
    queue.dismiss();
  };
  const drag = useDragAway({ box: '.ds-toasts__hold', toward: 'up', onClose: close });
  const touch = (event: PointerEvent, down: boolean) => {
    if (event.pointerType === 'mouse') return;
    if (down) queue.pause('touch');
    else queue.resume('touch');
  };
  return createPortal(
    <div
      {...layer.root}
      ref={layer.ref as React.Ref<HTMLDivElement>}
      role="region"
      aria-label={messages.region}
      className="ds-toasts ds-scope"
      data-exiting={closing || undefined}
      // React Aria'nın açık penceresi haberi de örtülü saymasın, habere dokunmak pencereyi kapatmasın.
      data-react-aria-top-layer="true"
      onPointerEnter={(event) => event.pointerType === 'mouse' && queue.pause('hover')}
      onPointerLeave={() => queue.resume('hover')}
      onPointerDownCapture={(event) => touch(event, true)}
      onPointerUpCapture={(event) => touch(event, false)}
      onPointerCancelCapture={(event) => touch(event, false)}
      onFocus={(event: FocusEvent<HTMLElement>) => {
        if (event.currentTarget.contains(event.relatedTarget)) return;
        cameFrom.current = event.relatedTarget;
        queue.pause('focus');
      }}
      onBlur={(event: FocusEvent<HTMLElement>) => waits || event.currentTarget.contains(event.relatedTarget) || queue.resume('focus')}
      onKeyDown={(event) => event.key === 'Escape' && close()}
    >
      <Announce text={said} urgent={tone === 'danger'} />
      <div {...drag} className="ds-toasts__hold">
        <TimeContext value={time}>
          <Toast
            {...content}
            onClose={close}
            action={
              action && {
                label: action.label,
                onPress: () => {
                  action.onPress();
                  close();
                },
              }
            }
          />
        </TimeContext>
      </div>
    </div>,
    document.body,
  );
}
