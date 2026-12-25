import { use, useId } from 'react';
import { ErrorSummaryTexts, FormContext, useMessages, type ErrorSummaryProps as CoreErrorSummaryProps } from '@ds/core';
import { ChevronRightIcon } from '@ds/icons';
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
  const heading = title ?? messages.title(errors.length);
  const name = `${id ?? auto}-title`;
  return (
    <div ref={box} id={id} role="group" aria-labelledby={name} tabIndex={-1} className={cx('ds-error-summary', className)} data-testid={testID}>
      {/* Formda odak buraya taşınır ve kutunun adı okunur. Tek başına çizilen listeyi duyuru söyler. */}
      {!form && <Announce text={heading} />}
      <p id={name} className="ds-error-summary__title">
        <StatusIcon status="danger" />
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

function Row({ label, message, onPress }: { label?: string | undefined; message: string; onPress: (() => void) | undefined }) {
  const { props } = usePress({ onPress });
  const words = (
    <span className="ds-error-summary__words">
      {label && <span className="ds-error-summary__name">{label}</span>} <span className={label ? undefined : 'ds-error-summary__name'}>{message}</span>
    </span>
  );
  if (!onPress) return <div className="ds-error-summary__row">{words}</div>;
  return (
    <button {...props} type="button" className="ds-error-summary__row ds-press">
      {words}
      <Icon icon={ChevronRightIcon} tone="inherit" />
    </button>
  );
}
