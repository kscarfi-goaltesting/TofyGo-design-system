import { useId, type CSSProperties } from 'react';
import { clampNumber, formatNumber, ProgressBarTexts, ratioOf, useLocale, useMessages, warnOnce, type ProgressBarProps as CoreProgressBarProps } from '@ds/core';
import { CheckCircleIcon } from '@ds/icons';
import { useApp } from '../AppProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { StatusIcon } from '../internal/field.tsx';
import { Mark } from '../internal/Mark.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface ProgressBarProps extends CoreProgressBarProps, WebProps<HTMLDivElement> {}

export function ProgressBar({ label, hideLabel, value, max: whole = 100, valueLabel, status = 'default', message, size = 'md', testID, className, id, ref }: ProgressBarProps) {
  const messages = useMessages(ProgressBarTexts);
  const { locale } = useLocale();
  const { audience } = useApp();
  const labelId = useId();
  const messageId = useId();
  const stopped = status === 'danger';
  useAdultOnly('danger', stopped);
  warnOnce(stopped && !message && 'progress-bar:message', `Duran işin nedeni yazmıyor: "${label}". Renk tek başına anlatmaz, \`message\` ile ne olduğunu ve ne yapılacağını yaz.`);
  // Boş ders ya da daha gelmemiş sayı: çubuk boş durur.
  const max = clampNumber(whole, { min: 0 });
  const number = value === null ? null : clampNumber(value, { min: 0, max });
  const written = [number ?? 0, max].map((part) => formatNumber(part, locale)) as [string, string];
  const text = number === null ? messages.unknown : (valueLabel ?? messages.short(...written));
  const done = max > 0 && number === max;
  warnOnce(audience === 'child' && !!valueLabel?.includes('%') && 'progress-bar:percent', `Çocuk ekranında yüzde yazılmaz: "${valueLabel}". "6 / 10" gibi sayılabilen bir şey yaz.`);
  return (
    <div ref={ref} id={id} className={cx('ds-progress-bar', 'ds-wide', className)} data-size={size} data-beside={hideLabel || undefined} data-status={status} data-testid={testID}>
      <span id={labelId} className={hideLabel ? 'ds-hidden' : 'ds-progress-bar__label'}>
        {label}
      </span>
      <span className="ds-progress-bar__value" aria-hidden="true">
        {/* İşaretin yeri baştan ayrılır. Çubuğun yanında o yer boşluk gibi görünürdü; dolu çubukla sayı orada yeter. */}
        {!hideLabel && <Mark icon={CheckCircleIcon} visible={done} tone="correct" />}
        {text}
      </span>
      <div
        className="ds-progress-bar__track"
        role="progressbar"
        aria-labelledby={labelId}
        aria-describedby={message ? messageId : undefined}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={number ?? undefined}
        aria-valuetext={number === null ? messages.unknown : (valueLabel ?? messages.value(...written))}
      >
        <span className="ds-progress-bar__fill" data-waiting={(number === null && !stopped) || undefined} style={{ '--_ratio': ratioOf(number ?? 0, max) } as CSSProperties} />
      </div>
      {message && (
        <span id={messageId} className="ds-progress-bar__message">
          <StatusIcon status={status} />
          {message}
        </span>
      )}
      {stopped && <Announce text={message ?? ''} urgent />}
    </div>
  );
}
