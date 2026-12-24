import { memo, useEffect, useEffectEvent, useId, useRef, useState } from 'react';
import { answerMoment, FeedbackBarTexts, timing, useMessages, usePresence, type FeedbackBarProps as CoreFeedbackBarProps } from '@tofygo/core';
import { CheckCircleIcon, LightbulbIcon, NotYetIcon } from '@tofygo/icons';
import { Button } from '../Button/Button.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { useEffects } from '../TofyProvider/context.ts';
import { TofyStage } from '../TofyStage/TofyStage.tsx';
import { cx } from '../internal/cx.ts';
import { useInterrupt } from '../internal/interrupt.ts';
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
  const text = kind && [content.title ?? messages[kind], content.message].filter(Boolean).join(' ');
  return (
    <div ref={ref} id={id} className={cx('tg-feedback-bar', className)} data-testid={testID}>
      {/* Her zaman sayfada durur; sonuç ancak böyle duyurulur. */}
      <span className="tg-hidden" role="status">
        {text}
      </span>
      {isMounted && (
        <div className="tg-feedback-bar__clip" data-phase={phase} inert={phase === 'closing'} onAnimationEnd={(event) => phase === 'closing' && event.animationName === 'tg-fade-out' && finish()}>
          <Panel key={playKey} {...content} />
        </div>
      )}
    </div>
  );
}

/** Kapanırken son içeriğiyle kalır: `kind` boşalınca yeniden çizilmez. */
const Panel = memo(
  function Panel({ kind, title, message, actionLabel, onAction, tofy = true }: Omit<FeedbackBarProps, 'testID' | 'className' | 'id' | 'ref'>) {
    const messages = useMessages(FeedbackBarTexts);
    const effects = useEffects();
    const titleId = useId();
    const action = useRef<HTMLButtonElement>(null);
    const [settled, setSettled] = useState(false);

    const announce = useEffectEvent((now: Kind) => {
      effects.sound(now === 'revealed' ? 'hint' : now);
      effects.haptic(now === 'correct' || now === 'not-yet' ? now : 'tap');
    });
    useEffect(() => {
      if (!kind) return;
      announce(kind);
      // Odak butona geçer, çocuk aramaz. Çubuk kapanınca geldiği şıkka döner.
      const from = document.activeElement;
      action.current?.focus({ preventScroll: true });
      return () => {
        if (from instanceof HTMLElement && from.isConnected && (document.activeElement === document.body || document.activeElement === null)) from.focus({ preventScroll: true });
      };
    }, [kind]);
    useInterrupt(!settled, () => setSettled(true));

    if (!kind) return null;
    const moment = answerMoment(kind).steps.find((step) => step.part === 'tofy');
    return (
      <div className="tg-feedback-bar__panel" role="group" aria-labelledby={titleId} data-kind={kind} data-settled={settled || undefined}>
        <div className="tg-feedback-bar__row">
          {tofy && moment && (kind === 'correct' || kind === 'not-yet') && <TofyStage motion={kind} size="sm" delay={moment.start} alt="" className="tg-feedback-bar__tofy" />}
          <div className="tg-feedback-bar__text">
            <div className="tg-feedback-bar__title">
              <Icon {...icons[kind]} size="md" />
              <span id={titleId}>{title ?? messages[kind]}</span>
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
