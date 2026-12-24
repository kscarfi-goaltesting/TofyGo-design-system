import { useId } from 'react';
import { isTofyPose, warnOnce, type EmptyStateProps as CoreEmptyStateProps } from '@tofygo/core';
import { PawIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { TofyStage } from '../TofyStage/TofyStage.tsx';
import { useTofy } from '../TofyProvider/context.ts';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface EmptyStateProps extends CoreEmptyStateProps, WebProps<HTMLElement> {}

export function EmptyState({ title, description, action, icon = PawIcon, tofy, size = 'md', testID, className, id, ref }: EmptyStateProps) {
  const { audience } = useTofy();
  const titleId = useId();
  if (tofy && audience === 'adult') warnOnce('empty-state:tofy', `Yetişkin ekranında Tofy durmaz, yerine ikon çizildi: "${title}".`);
  return (
    <section ref={ref} id={id} className={cx('tg-empty-state', className)} data-size={size} data-testid={testID} aria-labelledby={titleId}>
      {tofy && audience === 'child' ? (
        <TofyStage {...(isTofyPose(tofy) ? { pose: tofy } : { motion: tofy })} size={size === 'lg' ? 'xl' : size} alt="" />
      ) : (
        <span className="tg-empty-state__place">
          <Icon icon={icon} size={size} tone="primary" />
        </span>
      )}
      <div className="tg-empty-state__text">
        <p id={titleId} className="tg-heading" data-size={size === 'lg' ? 'title' : 'card'}>
          {title}
        </p>
        {description && <p className="tg-text">{description}</p>}
      </div>
      {action}
    </section>
  );
}
