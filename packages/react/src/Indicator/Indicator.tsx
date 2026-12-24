import { warnOnce, type IndicatorProps as CoreIndicatorProps } from '@tofygo/core';
import { useTofy } from '../TofyProvider/context.ts';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface IndicatorProps extends CoreIndicatorProps, WebProps<HTMLSpanElement> {}

export function Indicator({ label, children, count, size = 'md', visible = true, testID, className, id, ref }: IndicatorProps) {
  const { audience } = useTofy();
  const counted = count !== undefined && audience === 'adult';
  if (count !== undefined && !counted) warnOnce('indicator:count', `Çocuk ekranında sayı kullanılmaz, yalnızca nokta çizildi: ${label}.`);
  const shown = visible && count !== 0;
  const dot = (
    <span className="tg-indicator__dot" data-count={counted || undefined} aria-hidden="true">
      {counted && (count > 9 ? '9+' : count)}
    </span>
  );
  return (
    <span ref={ref} id={id} className={cx('tg-indicator', className)} data-size={size} data-visible={shown || undefined} data-testid={testID}>
      {children}
      {children ? <span className="tg-indicator__corner">{dot}</span> : dot}
      {shown && <span className="tg-hidden">{counted ? `${label}: ${count}` : label}</span>}
    </span>
  );
}
