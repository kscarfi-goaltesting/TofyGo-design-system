import { clampNumber, warnOnce, type IndicatorProps as CoreIndicatorProps } from '@ds/core';
import { useApp } from '../AppProvider/context.ts';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface IndicatorProps extends CoreIndicatorProps, WebProps<HTMLSpanElement> {}

export function Indicator({ label, children, count: given, size = 'md', visible = true, testID, className, id, ref }: IndicatorProps) {
  const { audience } = useApp();
  const count = given === undefined ? undefined : clampNumber(given, { min: 0 });
  const counted = count !== undefined && audience === 'adult';
  warnOnce(count !== undefined && !counted && 'indicator:count', `Çocuk ekranında sayı kullanılmaz, yalnızca nokta çizildi: ${label}.`);
  const shown = visible && count !== 0;
  const dot = (
    <span className="ds-indicator__dot" data-count={counted || undefined} aria-hidden="true">
      {counted && (count > 9 ? '9+' : count)}
    </span>
  );
  return (
    <span ref={ref} id={id} className={cx('ds-indicator', className)} data-size={size} data-visible={shown || undefined} data-testid={testID}>
      {children}
      {children ? <span className="ds-indicator__corner">{dot}</span> : dot}
      {shown && <span className="ds-hidden">{counted ? `${label}: ${count}` : label}</span>}
    </span>
  );
}
