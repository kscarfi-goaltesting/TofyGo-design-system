import { useFresh, type BadgeProps as CoreBadgeProps, type BadgeTone, type IconTone } from '@ds/core';
import { Icon } from '../Icon/Icon.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface BadgeProps extends CoreBadgeProps, WebProps<HTMLSpanElement> {}

/** Bu üç yumuşak zemin her temada ışıklıdır. */
const lit: readonly BadgeTone[] = ['correct', 'not-yet', 'accent'];
/** Yumuşak zeminde ikon durumun rengini taşır; öbür tonlarda yazının rengindedir. */
const iconTones: Partial<Record<BadgeTone, IconTone>> = { primary: 'primary', correct: 'correct', 'not-yet': 'not-yet', danger: 'danger', info: 'info' };

export function Badge({ children, tone = 'neutral', emphasis = 'subtle', icon, size = 'md', testID, className, id, ref }: BadgeProps) {
  useAdultOnly('danger', tone === 'danger');
  const [key, fresh] = useFresh(String(children));
  return (
    <span ref={ref} id={id} className={cx('ds-badge', className)} data-tone={tone} data-emphasis={emphasis} data-lit={(emphasis === 'subtle' && lit.includes(tone)) || undefined} data-size={size} data-icon={icon ? '' : undefined} data-testid={testID}>
      {icon && <Icon icon={icon} tone={(emphasis === 'subtle' && iconTones[tone]) || 'inherit'} />}
      <span key={key} className="ds-badge__label" data-fresh={fresh}>
        {children}
      </span>
    </span>
  );
}
