import { useId, type CSSProperties } from 'react';
import { clampNumber, formatNumber, ProgressBarTexts, ratioOf, useLocale, useMessages, warnOnce, type ProgressBarProps as CoreProgressBarProps } from '@tofygo/core';
import { CheckCircleIcon } from '@tofygo/icons';
import { useTofy } from '../TofyProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { Mark } from '../internal/Mark.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface ProgressBarProps extends CoreProgressBarProps, WebProps<HTMLDivElement> {}

export function ProgressBar({ label, hideLabel, value, max: whole = 100, valueLabel, size = 'md', testID, className, id, ref }: ProgressBarProps) {
  const messages = useMessages(ProgressBarTexts);
  const { locale } = useLocale();
  const { audience } = useTofy();
  const labelId = useId();
  // Boş ders ya da daha gelmemiş sayı: çubuk boş durur.
  const max = clampNumber(whole, { min: 0 });
  const number = value === null ? null : clampNumber(value, { min: 0, max });
  const written = [number ?? 0, max].map((part) => formatNumber(part, locale)) as [string, string];
  const text = number === null ? messages.unknown : (valueLabel ?? messages.short(...written));
  const done = max > 0 && number === max;
  warnOnce(audience === 'child' && !!valueLabel?.includes('%') && 'progress-bar:percent', `Çocuk ekranında yüzde yazılmaz: "${valueLabel}". "6 / 10" gibi sayılabilen bir şey yaz.`);
  return (
    <div ref={ref} id={id} className={cx('tg-progress-bar', className)} data-size={size} data-beside={hideLabel || undefined} data-testid={testID}>
      <span id={labelId} className={hideLabel ? 'tg-hidden' : 'tg-progress-bar__label'}>
        {label}
      </span>
      <span className="tg-progress-bar__value" aria-hidden="true">
        <Mark icon={CheckCircleIcon} visible={done} tone="correct" />
        {text}
      </span>
      <div
        className="tg-progress-bar__track"
        role="progressbar"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={number ?? undefined}
        aria-valuetext={number === null ? messages.unknown : (valueLabel ?? messages.value(...written))}
      >
        <span className="tg-progress-bar__fill" data-waiting={number === null || undefined} style={{ '--_ratio': ratioOf(number ?? 0, max) } as CSSProperties} />
      </div>
    </div>
  );
}
