import { use, useId } from 'react';
import { ErrorSummaryTexts, FormContext, useMessages, type ErrorSummaryProps as CoreErrorSummaryProps, type FormProblem } from '@ds/core';
import { CheckCircleIcon, ChevronRightIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { StatusIcon } from '../internal/field.tsx';
import { arriving, moving } from '../internal/moving.ts';
import { usePress } from '../internal/press.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ErrorSummaryProps extends CoreErrorSummaryProps, WebProps<HTMLDivElement> {}

const rows = moving('.ds-error-summary__item');

export function ErrorSummary({ errors, title, onSelect, testID, className, id, ref }: ErrorSummaryProps) {
  useAdultOnly('ErrorSummary');
  const messages = useMessages(ErrorSummaryTexts);
  const form = use(FormContext);
  const auto = useId();
  const box = useMergedRef(ref, arriving);
  if (errors.length === 0) return null;
  const left = errors.filter(({ fixed }) => !fixed).length;
  const done = left === 0;
  const heading = done ? messages.allFixed : (title ?? messages.title(left));
  const name = `${id ?? auto}-title`;
  return (
    <div ref={box} id={id} role="group" aria-labelledby={name} tabIndex={-1} className={cx('ds-error-summary', 'ds-wide', className)} data-done={done || undefined} data-testid={testID}>
      {/* Formda odak buraya taşınır ve kutunun adı okunur. Tek başına çizilen listeyi ve son düzelen satırı duyuru söyler. */}
      {(!form || done) && <Announce text={heading} />}
      <p id={name} className="ds-error-summary__title">
        {done ? <Icon icon={CheckCircleIcon} tone="inherit" className="ds-status-icon" /> : <StatusIcon status="danger" />}
        <span>{heading}</span>
      </p>
      <ul ref={rows} role="list" className="ds-error-summary__list">
        {errors.map((problem) => (
          <li key={problem.name} className="ds-error-summary__item">
            <Row {...problem} onPress={(problem.hasField ?? onSelect) ? () => (onSelect ? onSelect(problem.name) : form?.focus(problem.name)) : undefined} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Düzelen satır aynı yazıyla ve aynı boyda kalır: sonundaki ok tike döner. */
function Row({ label, message, fixed, onPress }: Pick<FormProblem, 'label' | 'message' | 'fixed'> & { onPress: (() => void) | undefined }) {
  const messages = useMessages(ErrorSummaryTexts);
  const { props } = usePress({ onPress });
  const words = (
    <span className="ds-error-summary__words">
      {label && <span className="ds-error-summary__name">{label}</span>} <span className={label ? undefined : 'ds-error-summary__name'}>{message}</span>
    </span>
  );
  // Rengi yazınınkidir: koyu yüksek karşıtlıkta yeşil ikon yeşil zeminde kaybolurdu.
  const tick = fixed && <Icon icon={CheckCircleIcon} tone="inherit" label={messages.fixed} />;
  const row = { className: cx('ds-error-summary__row', onPress && 'ds-press'), 'data-fixed': fixed || undefined };
  if (!onPress)
    return (
      <div {...row}>
        {words}
        {tick}
      </div>
    );
  return (
    <button {...props} {...row} type="button">
      {words}
      {tick || <Icon icon={ChevronRightIcon} tone="inherit" />}
    </button>
  );
}
