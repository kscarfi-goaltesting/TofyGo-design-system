import { use, useEffect, useEffectEvent, useId, useLayoutEffect, useRef, useState } from 'react';
import { hasCharacter } from '@ds/brand';
import { CoachMarkTexts, ControlGroupContext, createStore, timing, useMessages, usePresence, useStore, warnOnce, type CoachMarkProps as CoreCoachMarkProps, type Placement } from '@ds/core';
import { useApp } from '../AppProvider/context.ts';
import { Button } from '../Button/Button.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { Announce } from '../internal/announce.tsx';
import { trimOf } from '../internal/character-trim.ts';
import { cx } from '../internal/cx.ts';
import { listenAll } from '../internal/interrupt.ts';
import { watchSight } from '../internal/pinned.ts';
import { PreviewContext } from '../internal/preview.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { useMergedRef } from '../internal/refs.ts';
import { TriggerProvider } from '../internal/trigger.tsx';
import type { WebProps } from '../internal/web-props.ts';

/** `className`, `id` ve `ref` balonundur; gösterilen öğeninkiler `children` içindekine verilir. */
export interface CoachMarkProps extends CoreCoachMarkProps, WebProps<HTMLDivElement> {}

const opposite = { top: 'bottom', bottom: 'top', start: 'end', end: 'start' } as const;

/** Balonu öğenin yanına koyar. İstenen yana sığmazsa karşısına, oraya da sığmazsa altına ya da üstüne geçer. */
function settle(target: HTMLElement, root: HTMLElement, wanted: Placement): void {
  const box = target.getBoundingClientRect();
  const [offset, tail, radius, edge] = read(root, 'coach-mark-offset', 'coach-mark-tail', 'coach-mark-radius', 'overlay-edge') as [number, number, number, number];
  const { width, height } = root.getBoundingClientRect();
  const { clientWidth, clientHeight } = document.documentElement;
  const [left, right] = getComputedStyle(target).direction === 'rtl' ? (['end', 'start'] as const) : (['start', 'end'] as const);
  const free = { top: box.top, bottom: clientHeight - box.bottom, [left]: box.left, [right]: clientWidth - box.right } as Record<Placement, number>;
  const isUpright = (side: Placement) => side === 'top' || side === 'bottom';
  const side = [wanted, opposite[wanted], 'bottom' as const, 'top' as const].find((name) => free[name] >= offset + edge + (isUpright(name) ? height : width)) ?? (free.top > free.bottom ? 'top' : 'bottom');

  const keep = (value: number, from: number, to: number) => Math.floor(Math.max(from, Math.min(value, to)));
  const [x, y] = [box.left + box.width / 2, box.top + box.height / 2];
  const from = isUpright(side)
    ? { x: keep(x - width / 2, edge, clientWidth - edge - width), y: Math.round(side === 'top' ? box.top - offset - height : box.bottom + offset) }
    : { x: Math.round(side === left ? box.left - offset - width : box.right + offset), y: keep(y - height / 2, edge, clientHeight - edge - height) };
  // Kuyruk öğenin ortasına bakar, köşenin yuvarlağına girmez.
  const corner = radius + tail / 2;
  root.dataset['side'] = side;
  root.style.setProperty('--_tail', `${isUpright(side) ? keep(x - from.x, corner, width - corner) : keep(y - from.y, corner, height - corner)}px`);
  move(root, from.x, from.y);
}

/** Dolgun çerçeveyi öğenin arkasına, onun köşesiyle koyar. */
function surround(target: HTMLElement, halo: HTMLElement, preview: boolean): void {
  const { x, y, width, height } = preview ? within(target, halo.offsetParent) : target.getBoundingClientRect();
  const [spread] = read(halo, 'coach-mark-halo') as [number];
  const corner = getComputedStyle(target).borderTopLeftRadius;
  const round = Math.min(width, height) / 2;
  const own = corner.endsWith('%') ? round : Math.min(round, parseFloat(corner));
  halo.style.width = `${width + 2 * spread}px`;
  halo.style.height = `${height + 2 * spread}px`;
  // Köşesiz öğenin çerçevesi de köşesizdir.
  halo.style.borderRadius = `${own && own + spread}px`;
  if (!preview) return move(halo, x - spread, y - spread);
  halo.style.left = `${x - spread}px`;
  halo.style.top = `${y - spread}px`;
}

/** Öğenin kabındaki yeri. Belgedeki çizim büyütülüp küçültülür: ekrandaki ölçü orada geçmez. */
function within(target: HTMLElement, root: Element | null): DOMRect {
  const spot = new DOMRect(0, 0, target.offsetWidth, target.offsetHeight);
  for (let part: Element | null = target; part instanceof HTMLElement && part !== root; part = part.offsetParent) {
    spot.x += part.offsetLeft;
    spot.y += part.offsetTop;
  }
  return spot;
}

/** Token'ların bu kapsamdaki değeri, piksel. */
const read = (element: HTMLElement, ...names: string[]): number[] => {
  const style = getComputedStyle(element);
  return names.map((name) => parseFloat(style.getPropertyValue(`--ds-${name}`)));
};

/** Öğeyi pencerenin bu noktasına getirir. Hangi atasına göre durduğu bilinmez, aradaki fark kadar taşınır. */
function move(element: HTMLElement, x: number, y: number): void {
  const now = element.getBoundingClientRect();
  element.style.left = `${(parseFloat(element.style.left) || 0) + x - now.left}px`;
  element.style.top = `${(parseFloat(element.style.top) || 0) + y - now.top}px`;
}

/** Ekranda duran balon. İkincisi, ilki kapanınca ya da kayıp gidince gelir: ekranda tek balon, tek karakter ve tek hareket olur. */
const onScreen = createStore<string | null>(null);
/** Açık istenen ve öğesi ekranda olan balonlar. */
let wanted = 0;
/** "Next" ile geçilirken odak balonun içindeydi: sıradaki balon onu kendi butonuna alır. */
let handed = false;

export function CoachMark({ children, open, onOpenChange, message, step, onNext, placement = 'bottom', testID, className, id, ref }: CoachMarkProps) {
  const messages = useMessages(CoachMarkTexts);
  const { audience } = useApp();
  const preview = use(PreviewContext);
  const reduced = useReducedMotion();
  const messageId = useId();
  const holder = useStore(onScreen);
  const [isSeen, setSeen] = useState(false);
  const isWanted = open && isSeen;
  const isTurn = holder === null || holder === messageId;
  const { phase, isMounted } = usePresence(preview ? open : isWanted && isTurn, reduced ? timing.reduced : timing.close);
  const isUp = phase === 'open';
  const target = useRef<HTMLElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const halo = useRef<HTMLSpanElement>(null);
  const position = step && messages.position(step.index, step.count);
  warnOnce(step !== undefined && step.count > 3 && 'CoachMark:step', 'CoachMark: üçten çok adım gösterilmez. Kalanı, sırası gelince kendi ekranında göster.');

  const holdsFocus = () => root.current?.contains(document.activeElement) ?? false;
  const next = () => {
    if (!onNext) return onOpenChange(false);
    handed = holdsFocus();
    // Sıradaki balon bu kapanınca gelir. Daha geç gelen başka bir balon odağı almaz.
    setTimeout(() => (handed = false), 3 * timing.close);
    onNext();
  };

  // Dışarıya ve öğenin kendisine dokunmak balonu kapatır. Olay engellenmez, dokunulan iş yine yapılır.
  const dismiss = useEffectEvent((event: Event) => {
    const at = event.target as Node;
    // Görünmeyen balonu kişi kapatmış sayılmaz. Onu yalnızca öğenin kendisini kullanmak kapatır: gösterilecek bir şey kalmamıştır.
    if (!isUp && !(event.type === 'click' && target.current?.contains(at))) return;
    if (event.type === 'keydown') {
      if ((event as KeyboardEvent).key !== 'Escape') return;
      // Yalnızca balon kapansın; içinde durduğu pencere açık kalsın.
      event.stopPropagation();
    } else if (root.current?.contains(at)) return;
    onOpenChange(false);
  });
  useEffect(() => {
    if (!open || preview) return;
    const box = target.current;
    warnOnce(!box && 'CoachMark:target', 'CoachMark bir butonu gösterir: Button, IconButton ya da SpeakButton. İçinde basılan bir öğe yok.');
    if (!box) return;
    // Öğe görünür yere gelince balon açılır, kayıp gizlenince kapanır: hiçbir zaman boşluğu göstermez.
    box.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const unwatch = watchSight(box, setSeen);
    // `click` klavyeyle basılanı da yakalar.
    const stop = listenAll(['pointerdown', 'click', 'keydown'], (event) => dismiss(event));
    return () => {
      stop();
      unwatch();
    };
  }, [open, preview]);
  useEffect(() => {
    if (!isWanted) return;
    wanted += 1;
    warnOnce(wanted > 1 && 'CoachMark:one', 'Aynı anda iki CoachMark açıldı, ikincisi ilkinin kapanmasını bekliyor. Sıradakini öncekinin `onNext` işlevinde aç.');
    return () => {
      wanted -= 1;
    };
  }, [isWanted]);

  useLayoutEffect(() => {
    const [box, balloon, ring] = [target.current, root.current, halo.current];
    if (!isMounted || !box || !balloon || !ring) return;
    if (preview) {
      const size = new ResizeObserver(() => surround(box, ring, preview));
      for (const part of [box, balloon, balloon.parentElement!]) size.observe(part);
      return () => size.disconnect();
    }
    if (onScreen.get() !== null) return;
    onScreen.set(messageId);
    // Sayfanın en üst katmanı: taşan içeriği kesen kap balonu kesmez, sırası öğeden sonra kalır. Eski tarayıcıda sabit konumla durur.
    balloon.showPopover?.();
    let known = '';
    const place = () => {
      const { x, y, width, height } = box.getBoundingClientRect();
      const now = [x, y, width, height, balloon.offsetWidth, balloon.offsetHeight, window.innerWidth, window.innerHeight].join();
      if (now === known) return;
      known = now;
      settle(box, balloon, placement);
      surround(box, ring, preview);
    };
    place();
    // Gelişi bir geçiştir: yeri ölçülürken kapalı hâli hesaplandı, buradan açılır.
    for (const part of [balloon, ring]) part.dataset['shown'] = '';
    if (handed) balloon.querySelector('button')?.focus({ preventScroll: true });
    handed = false;
    // Öğe her yoldan yer değiştirir: sayfa kayar, üstüne içerik gelir, yazı büyür. Yeri her karede sorulur, değişmediyse bir şey yazılmaz.
    let frame = requestAnimationFrame(function follow() {
      place();
      frame = requestAnimationFrame(follow);
    });
    return () => {
      cancelAnimationFrame(frame);
      onScreen.set(null);
    };
  }, [isMounted, placement, preview, messageId]);

  // Kapanan balonda odak kalmaz. Temizlikte taşınmaz: React çizim bitince odağı eski yerine koyar.
  useLayoutEffect(() => {
    if (phase === 'closing' && holdsFocus()) target.current?.focus({ preventScroll: true });
  }, [phase]);

  const rootRef = useMergedRef(root, ref);
  const motion = { 'data-motion': reduced ? 'reduce' : undefined, 'data-closing': phase === 'closing' || undefined } as const;
  const balloon = isMounted && (
    <div
      key="balloon"
      {...motion}
      ref={rootRef}
      id={id}
      className={cx('ds-coach-mark ds-scope', className)}
      role="group"
      aria-labelledby={messageId}
      popover={preview ? undefined : 'manual'}
      data-lit
      data-side={preview ? placement : undefined}
      data-shown={preview || undefined}
      data-testid={testID}
    >
      <div className="ds-coach-mark__balloon">
        {hasCharacter && audience === 'child' && (
          <div className="ds-coach-mark__character" style={trimOf('point')}>
            <CharacterStage motion="point" size="sm" alt="" paused={preview} delay={timing.answerBar} />
          </div>
        )}
        <div className="ds-coach-mark__words">
          <p id={messageId} className="ds-coach-mark__message">
            {message}
          </p>
          <div className="ds-coach-mark__end">
            {position && <span className="ds-coach-mark__step">{position}</span>}
            {/* Balonu saran grup ya da açıklama bu butonu kendi parçası saymasın. */}
            <TriggerProvider value={null}>
              <ControlGroupContext value={null}>
                <Button variant="secondary" size="sm" onPress={next}>
                  {onNext ? messages.next : messages.done}
                </Button>
              </ControlGroupContext>
            </TriggerProvider>
          </div>
        </div>
        <svg className="ds-coach-mark__tail" viewBox="0 0 32 32" aria-hidden="true">
          <path className="ds-coach-mark__tail-fill" d="M0 0V1C7 1 9.5 15 16 15S25 1 32 1V0Z" />
          <path className="ds-coach-mark__tail-line" d="M0 1C7 1 9.5 15 16 15S25 1 32 1" />
        </svg>
      </div>
      {!preview && <Announce text={position ? `${message} ${position}` : message} />}
    </div>
  );
  const parts = [
    isMounted && <span key="halo" {...motion} ref={halo} className="ds-coach-mark-halo" data-shown={preview || undefined} aria-hidden="true" />,
    <TriggerProvider key="target" value={{ ref: target }}>
      {children}
    </TriggerProvider>,
    balloon,
  ];
  return preview ? (
    <div className="ds-coach-mark-spot" data-side={placement}>
      {parts}
    </div>
  ) : (
    parts
  );
}
