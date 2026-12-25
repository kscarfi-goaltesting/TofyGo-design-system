import { useEffect, useEffectEvent, useId, useRef, useState } from 'react';
import { timing, usePresence, type BannerProps as CoreBannerProps } from '@ds/core';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { useInterrupt } from '../internal/interrupt.ts';
import { Notice, useNoticeText } from '../internal/notice.tsx';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface BannerProps extends CoreBannerProps, WebProps<HTMLElement> {}

export function Banner({ title, description, tone = 'info', icon, action, onClose, testID, className, id, ref }: BannerProps) {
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

  if (!isMounted) return null;
  return (
    <section
      ref={ref}
      id={id}
      className={cx('ds-banner', className)}
      data-tone={tone}
      data-phase={phase}
      data-still={still || undefined}
      data-testid={testID}
      aria-labelledby={titleId}
      inert={phase === 'closing'}
      onFocus={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) from.current = event.relatedTarget;
      }}
    >
      <Announce text={text} urgent={tone === 'danger'} />
      <div className="ds-banner__clip">
        <div className="ds-banner__panel" onAnimationEnd={(event) => event.target === event.currentTarget && finish()}>
          <div className="ds-banner__content">
            <Notice tone={tone} icon={icon} title={title} titleId={titleId} action={action} onClose={onClose && close}>
              {description}
            </Notice>
          </div>
        </div>
      </div>
    </section>
  );
}
