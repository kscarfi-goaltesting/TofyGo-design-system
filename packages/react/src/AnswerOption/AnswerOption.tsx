import { AnswerOptionTexts, useLocale, useMessages, type AnswerOptionProps as CoreAnswerOptionProps } from '@ds/core';
import { loadWord } from '@ds/art';
import { CheckIcon, NotYetIcon } from '@ds/icons';
import { cx } from '../internal/cx.ts';
import { Mark } from '../internal/Mark.tsx';
import { usePress } from '../internal/press.ts';
import { SvgArt } from '../internal/SvgArt.tsx';
import type { WebProps } from '../internal/web-props.ts';
import { FaceBadge } from '../internal/word-face.tsx';

export interface AnswerOptionProps extends CoreAnswerOptionProps, WebProps<HTMLButtonElement> {
  /** Grubun tek Tab durağı. `AnswerGroup` kendisi verir. */
  tabIndex?: number | undefined;
  /** Klavye bu şıkka gelince çalışır. Grup, okların nerede olduğunu bununla izler. */
  onFocus?: (() => void) | undefined;
}

export function AnswerOption({ value, label, status = 'idle', onChoose, word, source, size = 'lg', layout = 'list', lang = 'en', tabIndex, onFocus, testID, className, id, ref }: AnswerOptionProps) {
  const messages = useMessages(AnswerOptionTexts);
  const { tag } = useLocale();
  const grid = layout === 'grid';
  const open = status === 'idle' && onChoose !== undefined;
  const { props } = usePress({ onPress: () => onChoose?.(value), inactive: !open, moment: 'select', ref, id });
  const found = status === 'correct' || status === 'revealed';
  const missed = status === 'not-yet';
  return (
    <button
      {...props}
      type="button"
      role="radio"
      className={cx('ds-answer-option', 'ds-wide', 'ds-press', className)}
      data-size={size}
      data-layout={layout}
      data-status={status}
      data-lit={found || missed || undefined}
      data-inert={!open || undefined}
      data-testid={testID}
      // Uygulamanın açtığı cevabı çocuk seçmedi: seçili sayılmaz, "This one" sözü yeter.
      aria-checked={status === 'correct' || status === 'selected'}
      aria-disabled={!open || undefined}
      lang={lang}
      tabIndex={tabIndex}
      onFocus={onFocus}
    >
      <span className="ds-state" data-visible={(status !== 'idle' && status !== 'disabled') || undefined} />
      {source !== undefined && <img className="ds-answer-option__art" src={String(source)} alt="" />}
      {source === undefined && word && <SvgArt className={cx('ds-answer-option__art', !found && !missed && 'ds-spot')} name={word} load={() => loadWord(word)} />}
      <span className="ds-answer-option__label">
        {label}
      </span>
      {grid ? (
        // Resim ve kelime yerinden oynamaz: sonuç öbür kartlardaki gibi köşeye basılır.
        status !== 'idle' && (
          <>
            <span className="ds-hidden" lang={tag}>
              {messages[status]}
            </span>
            <FaceBadge status={status === 'revealed' ? 'correct' : status} label={messages[status]} plain={status === 'selected' || status === 'disabled'} />
          </>
        )
      ) : (
        <span className="ds-answer-option__result" lang={tag}>
          {status !== 'idle' && (
            <span key={status} className="ds-answer-option__word">
              {messages[status]}
            </span>
          )}
          <span className="ds-answer-option__marks">
            <Mark icon={CheckIcon} visible={found} tone="correct" enter />
            <Mark icon={NotYetIcon} visible={missed} tone="not-yet" turn enter />
          </span>
        </span>
      )}
    </button>
  );
}
