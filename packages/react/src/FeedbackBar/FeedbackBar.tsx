import { Fragment, memo, useEffect, useEffectEvent, useRef, useState, type RefObject } from 'react';
import { hasCharacter } from '@ds/brand';
import { answerTimeline, feedbackWords, FeedbackBarTexts, PlayerContext, timing, useMessages, usePresence, useMoment, type FeedbackBarProps as CoreFeedbackBarProps } from '@ds/core';
import { CheckCircleIcon, LightbulbIcon, NotYetIcon } from '@ds/icons';
import { characterClips } from '@ds/motion';
import { Button } from '../Button/Button.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { Announce } from '../internal/announce.tsx';
import { trimOf } from '../internal/character-trim.ts';
import { cx } from '../internal/cx.ts';
import { listenAll, useInterrupt } from '../internal/interrupt.ts';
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
const sentences = /\S.*?(?:[.!?…](?= |$)|$)/g;

export function FeedbackBar({ keepSpace = false, testID, className, id, ref, ...content }: FeedbackBarProps) {
  const messages = useMessages(FeedbackBarTexts);
  const { kind, playKey } = content;
  const { isMounted, phase, finish } = usePresence(kind !== null, timing.close);
  const bar = useRef<HTMLDivElement>(null);
  usePinned(bar, isMounted);
  const pressed = useLastPress();
  const text = kind && [feedbackWords(messages, { ...content, kind }).title, content.message].filter(Boolean).join(' ');
  return (
    <div ref={useMergedRef(bar, ref)} id={id} className={cx('ds-feedback-bar', className)} data-space={keepSpace || undefined} data-testid={testID}>
      {/* Her zaman sayfada durur; sonuç ancak böyle duyurulur. Odak butona geçtikten sonra söylenir, sonra silinir: cümle iki kez okunmaz. */}
      <Announce key={playKey} text={text ?? ''} />
      {isMounted && (
        <div className="ds-feedback-bar__clip" data-phase={phase} inert={phase === 'closing'} onAnimationEnd={(event) => phase === 'closing' && event.animationName === 'ds-fade-out' && finish()}>
          <Panel key={playKey} {...content} pressed={pressed} />
        </div>
      )}
    </div>
  );
}

/**
 * Çocuğun son bastığı öğe. Safari basılan butona odak vermez; geri bildirim gelince hangi şıkta olunduğu buradan bilinir.
 * Dokunulan ama odak almayan parça (nesnelerin arandığı resim) `data-pressable` taşır.
 */
function useLastPress(): RefObject<Element | null> {
  const pressed = useRef<Element | null>(null);
  useEffect(
    () =>
      listenAll(['pointerdown'], ({ target }) => {
        pressed.current = target instanceof Element ? target.closest('button, a[href], [tabindex], [data-pressable]') : null;
      }),
    [],
  );
  return pressed;
}

/**
 * Basılan parça çubuğun ya da karakterin arkasında mı? Görünüyorsa ekran kımıldamaz. Giren panel yolda olabilir, varacağı yer
 * çubuğun dibinden sayılır. Karakterin saçı kartın iç payına girebilir, kelimeye değmez.
 */
function isCovered(part: Element, panel: HTMLElement, bar: Element): boolean {
  const { left, bottom } = part.getBoundingClientRect();
  const edge = bar.getBoundingClientRect().bottom - panel.offsetHeight;
  const character = panel.querySelector('[data-covers]');
  if (!character || bottom > edge) return bottom > edge;
  const { top, right, width, height } = character.getBoundingClientRect();
  const { trim } = characterClips[panel.dataset.kind as 'correct' | 'not-yet'];
  const hair = edge + top - panel.getBoundingClientRect().top + trim.top * height;
  return left < right - trim.end * width && bottom - parseFloat(getComputedStyle(part).paddingInlineStart) > hair;
}

/** Kapanırken son içeriğiyle kalır: `kind` boşalınca yeniden çizilmez. */
const Panel = memo(
  function Panel({ kind, onAction, character = true, pressed, ...content }: Omit<FeedbackBarProps, 'testID' | 'className' | 'id' | 'ref'> & { pressed: RefObject<Element | null> }) {
    const messages = useMessages(FeedbackBarTexts);
    const moment = useMoment();
    const reduced = useReducedMotion();
    const panel = useRef<HTMLDivElement>(null);
    const action = useRef<HTMLButtonElement>(null);
    /** Çubuk gelirken odağın durduğu yer. */
    const came = useRef<Element | null>(null);
    const [settled, setSettled] = useState(false);

    const sound = useEffectEvent((now: Kind) => {
      moment(now === 'revealed' ? 'hint' : now);
    });
    // Doğrunun iki notası vardır: ilki renkle, güçlü olanı işaretle duyulur. Ötekiler tek vuruştur, işaretle aynı karededir.
    // Azaltılmış harekette işaret beklemez, ses de beklemez.
    const wait = useEffectEvent((now: Kind) => (reduced || now === 'correct' ? 0 : timing.answerColor));
    useEffect(() => {
      if (!kind) return;
      const timer = setTimeout(sound, wait(kind), kind);
      return () => clearTimeout(timer);
    }, [kind]);
    /**
     * Basılan şık çubuğun üstünde kalır. Yapışmayan çubuk ise sayfanın sonundadır, sayfa ona iner.
     * İşi biten parça (söz duyuldu, mikrofon) için ekran kaymaz: çubuk onu örtüyorsa parça çekilir, çubuk yerini alır.
     */
    const keepInView = useEffectEvent((from: Element | null) => {
      const bar = panel.current?.closest('.ds-feedback-bar');
      if (!from || from === document.body || !bar || bar.contains(from)) return;
      const isLoose = bar.closest('[data-loose]') !== null;
      const finished = from.closest<HTMLElement>('[data-finished]');
      if (finished && !isLoose) {
        const isCovered = finished.getBoundingClientRect().bottom > bar.getBoundingClientRect().top;
        finished.toggleAttribute('data-covered', isCovered);
        return () => finished.removeAttribute('data-covered');
      }
      if (!isLoose && !isCovered(from, panel.current!, bar)) return;
      (isLoose ? panel.current! : from).scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    });
    useEffect(() => {
      if (!kind) return;
      // Odak butona geçer, çocuk aramaz. Çubuk kapanınca geldiği şıkka döner.
      // Etki ikinci kez koşarsa (StrictMode, değişen sonuç) odak çoktan butondadır: geldiği yer ilkinde yazılıdır.
      const focused = document.activeElement;
      if (!panel.current?.contains(focused)) came.current = focused === document.body && pressed.current?.isConnected ? pressed.current : focused;
      const from = came.current;
      action.current?.focus({ preventScroll: true });
      const uncover = keepInView(from);
      return () => {
        uncover?.();
        if (from instanceof HTMLElement && from.isConnected && (document.activeElement === document.body || document.activeElement === null)) from.focus({ preventScroll: true });
      };
    }, [kind, pressed]);
    useInterrupt(!settled, () => setSettled(true));

    if (!kind) return null;
    const turn = answerTimeline(kind).steps.find((step) => step.part === 'character');
    const motion = hasCharacter && character && (kind === 'correct' || kind === 'not-yet') ? kind : null;
    const { title, action: label } = feedbackWords(messages, { ...content, kind });
    return (
      <div ref={panel} className="ds-feedback-bar__panel" data-kind={kind} data-character={motion !== null || undefined} data-settled={settled || undefined}>
        <div className="ds-feedback-bar__row">
          {motion && turn && (
            <div className="ds-feedback-bar__character" data-covers="" style={trimOf(motion)}>
              {/* Cevap anında tek ses vardır, sonucunki: karakter susar. */}
              <PlayerContext value={null}>
                <div className="ds-feedback-bar__rise">
                  <CharacterStage motion={motion} delay={turn.start} alt="" />
                </div>
              </PlayerContext>
            </div>
          )}
          <div className="ds-feedback-bar__text">
            <div className="ds-feedback-bar__title">
              <Icon {...icons[kind]} size="md" />
              <span className="ds-feedback-bar__words">
                {title.match(sentences)?.map((sentence, index) => (
                  <Fragment key={sentence}>
                    {index > 0 && ' '}
                    <span className="ds-feedback-bar__sentence">{sentence}</span>
                  </Fragment>
                ))}
              </span>
            </div>
            {content.message && <div className="ds-feedback-bar__message">{content.message}</div>}
          </div>
          <Button ref={action} onPress={onAction} className="ds-feedback-bar__action">
            {label}
          </Button>
        </div>
      </div>
    );
  },
  (_previous, next) => next.kind === null,
);
