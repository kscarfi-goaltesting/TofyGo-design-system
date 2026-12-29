import { useEffect, useEffectEvent, useId, useRef, useState, type PointerEvent } from 'react';
import { timing, useCountdown, usePresence, type BannerProps as CoreBannerProps } from '@ds/core';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { useHiddenPause } from '../internal/hidden-pause.ts';
import { useInterrupt } from '../internal/interrupt.ts';
import { Notice, tintOf, useNoticeText } from '../internal/notice.tsx';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { TimeLine } from '../internal/time-line.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface BannerProps extends CoreBannerProps, WebProps<HTMLElement> {}

export function Banner({ title, description, tone = 'info', variant, icon, action, closeAfter, onClose, testID, className, id, ref }: BannerProps) {
  const titleId = useId();
  const text = useNoticeText(tone, title, description);
  const still = useReducedMotion();
  const [open, setOpen] = useState(true);
  const { phase, isMounted, finish } = usePresence(open, timing.answerBar);
  const from = useRef<EventTarget | null>(null);

  // Uygulama şeridi hareket bitince kaldırır. Dokunuş beklemez: hareketi bitirir, haber o an gider.
  const closed = useEffectEvent(() => onClose?.());
  useEffect(() => {
    if (!isMounted) closed();
  }, [isMounted]);
  useInterrupt(phase === 'closing', finish);

  const close = () => {
    setOpen(false);
    // Odak kaybolan butonla birlikte gitmez, geldiği yere döner.
    if (from.current instanceof HTMLElement && from.current.isConnected) from.current.focus({ preventScroll: true });
  };

  // Süre, haber okunurken ya da kullanılırken işlemez (WCAG 2.2.1).
  const time = useCountdown(open && closeAfter ? closeAfter : null, close);
  useHiddenPause(time);
  const touch = (event: PointerEvent, down: boolean) => {
    if (event.pointerType === 'mouse') return;
    if (down) time.pause('touch');
    else time.resume('touch');
  };

  if (!isMounted) return null;
  return (
    <section
      ref={ref}
      id={id}
      className={cx('ds-banner', className)}
      data-tone={tone}
      {...tintOf(tone, variant)}
      data-phase={phase}
      data-still={still || undefined}
      data-testid={testID}
      aria-labelledby={titleId}
      inert={phase === 'closing'}
      onFocus={(event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return;
        from.current = event.relatedTarget;
        time.pause('focus');
      }}
      onBlur={(event) => event.currentTarget.contains(event.relatedTarget) || time.resume('focus')}
      onPointerEnter={(event) => event.pointerType === 'mouse' && time.pause('hover')}
      onPointerLeave={() => time.resume('hover')}
      onPointerDownCapture={(event) => touch(event, true)}
      onPointerUpCapture={(event) => touch(event, false)}
      onPointerCancelCapture={(event) => touch(event, false)}
    >
      <Announce text={text} urgent={tone === 'danger'} />
      <div className="ds-banner__clip">
        <div className="ds-banner__panel" onAnimationEnd={(event) => event.target === event.currentTarget && finish()}>
          <div className="ds-banner__content">
            <Notice tone={tone} variant={variant} icon={icon} title={title} titleId={titleId} action={action} onClose={onClose && close}>
              {description}
            </Notice>
          </div>
          {closeAfter !== undefined && time.left !== null && <TimeLine tone={tone} time={{ left: time.left, total: closeAfter, paused: time.paused }} />}
        </div>
      </div>
    </section>
  );
}
