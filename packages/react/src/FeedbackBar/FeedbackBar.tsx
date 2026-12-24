import { memo, useEffect, useEffectEvent, useRef, useState, type RefObject } from 'react';
import { answerMoment, FeedbackBarTexts, timing, useMessages, usePresence, type FeedbackBarProps as CoreFeedbackBarProps } from '@tofygo/core';
import { CheckCircleIcon, LightbulbIcon, NotYetIcon } from '@tofygo/icons';
import { Button } from '../Button/Button.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { useEffects } from '../TofyProvider/context.ts';
import { TofyStage } from '../TofyStage/TofyStage.tsx';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { useInterrupt } from '../internal/interrupt.ts';
import { usePinned } from '../internal/pinned.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface FeedbackBarProps extends CoreFeedbackBarProps, WebProps<HTMLDivElement> {}

type Kind = NonNullable<FeedbackBarProps['kind']>;
const icons = {
  correct: { icon: CheckCircleIcon, tone: 'correct' },
  revealed: { icon: CheckCircleIcon, tone: 'correct' },
  'not-yet': { icon: NotYetIcon, tone: 'not-yet' },
  hint: { icon: LightbulbIcon, tone: 'primary' },
} as const satisfies Record<Kind, object>;

export function FeedbackBar({ testID, className, id, ref, ...content }: FeedbackBarProps) {
  const messages = useMessages(FeedbackBarTexts);
  const { kind, playKey } = content;
  const { isMounted, phase, finish } = usePresence(kind !== null, timing.close);
  const bar = useRef<HTMLDivElement>(null);
  usePinned(bar, isMounted);
  const pressed = useLastPress();
  const text = kind && [content.title ?? messages[kind], content.message].filter(Boolean).join(' ');
  return (
    <div ref={useMergedRef(bar, ref)} id={id} className={cx('tg-feedback-bar', className)} data-testid={testID}>
      {/* Her zaman sayfada durur; sonuç ancak böyle duyurulur. Odak butona geçtikten sonra söylenir, sonra silinir: cümle iki kez okunmaz. */}
      <Announce key={playKey} text={text ?? ''} />
      {isMounted && (
        <div className="tg-feedback-bar__clip" data-covers="" data-phase={phase} inert={phase === 'closing'} onAnimationEnd={(event) => phase === 'closing' && event.animationName === 'tg-fade-out' && finish()}>
          <Panel key={playKey} {...content} pressed={pressed} />
        </div>
      )}
    </div>
  );
}

/**
 * Çocuğun son bastığı öğe. Safari basılan butona odak vermez; geri bildirim gelince hangi şıkta olunduğu buradan bilinir.
 */
function useLastPress(): RefObject<Element | null> {
  const pressed = useRef<Element | null>(null);
  useEffect(() => {
    const look = ({ target }: Event) => {
      pressed.current = target instanceof Element ? target.closest('button, a[href], [tabindex]') : null;
    };
    window.addEventListener('pointerdown', look, true);
    return () => window.removeEventListener('pointerdown', look, true);
  }, []);
  return pressed;
}

/** Kapanırken son içeriğiyle kalır: `kind` boşalınca yeniden çizilmez. */
const Panel = memo(
  function Panel({ kind, title, message, actionLabel, onAction, tofy = true, pressed }: Omit<FeedbackBarProps, 'testID' | 'className' | 'id' | 'ref'> & { pressed: RefObject<Element | null> }) {
    const messages = useMessages(FeedbackBarTexts);
    const effects = useEffects();
    const reduced = useReducedMotion();
    const panel = useRef<HTMLDivElement>(null);
    const action = useRef<HTMLButtonElement>(null);
    const [settled, setSettled] = useState(false);

    const announce = useEffectEvent((now: Kind) => {
      effects.sound(now === 'revealed' ? 'hint' : now);
      effects.haptic(now === 'correct' || now === 'not-yet' ? now : 'tap');
    });
    /** Basılan şık çubuğun üstünde kalır. Yapışmayan çubuk ise sayfanın sonundadır, sayfa ona iner. */
    const keepInView = useEffectEvent((from: Element | null) => {
      if (!from || from === document.body || !panel.current || panel.current.contains(from)) return;
      const target = panel.current.closest('[data-loose]') ? panel.current : from;
      target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    });
    useEffect(() => {
      if (!kind) return;
      announce(kind);
      // Odak butona geçer, çocuk aramaz. Çubuk kapanınca geldiği şıkka döner.
      const focused = document.activeElement;
      const from = focused === document.body && pressed.current?.isConnected ? pressed.current : focused;
      action.current?.focus({ preventScroll: true });
      keepInView(from);
      return () => {
        if (from instanceof HTMLElement && from.isConnected && (document.activeElement === document.body || document.activeElement === null)) from.focus({ preventScroll: true });
      };
    }, [kind, pressed]);
    useInterrupt(!settled, () => setSettled(true));

    if (!kind) return null;
    const moment = answerMoment(kind).steps.find((step) => step.part === 'tofy');
    const motion = tofy && (kind === 'correct' || kind === 'not-yet') ? kind : null;
    return (
      <div ref={panel} className="tg-feedback-bar__panel" data-kind={kind} data-tofy={motion !== null || undefined} data-settled={settled || undefined}>
        <div className="tg-feedback-bar__row">
          {motion && moment && (
            <div className="tg-feedback-bar__tofy">
              <TofyStage motion={motion} delay={moment.start} alt="" />
            </div>
          )}
          <div className="tg-feedback-bar__text">
            <div className="tg-feedback-bar__title">
              <Icon {...icons[kind]} size="md" />
              <span className="tg-feedback-bar__words">{title ?? messages[kind]}</span>
            </div>
            {message && <div className="tg-feedback-bar__message">{message}</div>}
          </div>
          <Button ref={action} onPress={onAction} className="tg-feedback-bar__action">
            {actionLabel ?? messages[`${kind}-action`]}
          </Button>
        </div>
      </div>
    );
  },
  (_previous, next) => next.kind === null,
);
