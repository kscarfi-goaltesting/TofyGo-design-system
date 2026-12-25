import { useId } from 'react';
import { hasCharacter } from '@ds/brand';
import { isCharacterPose, warnOnce, type EmptyStateProps as CoreEmptyStateProps } from '@ds/core';
import { EmblemIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { useApp } from '../AppProvider/context.ts';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface EmptyStateProps extends CoreEmptyStateProps, WebProps<HTMLElement> {}

export function EmptyState({ title, description, action, icon = EmblemIcon, character, size = 'md', testID, className, id, ref }: EmptyStateProps) {
  const { audience } = useApp();
  const titleId = useId();
  const drawn = hasCharacter && audience === 'child' ? character : undefined;
  const still = !drawn || isCharacterPose(drawn);
  warnOnce(!!character && audience === 'adult' && 'empty-state:character', `Yetişkin ekranında karakter durmaz, yerine ikon çizildi: "${title}".`);
  return (
    <section ref={ref} id={id} className={cx('ds-empty-state', className)} data-size={size} data-still={still || undefined} data-testid={testID} aria-labelledby={titleId}>
      {drawn ? (
        <CharacterStage {...(isCharacterPose(drawn) ? { pose: drawn } : { motion: drawn })} size={size === 'lg' ? 'xl' : size} alt="" />
      ) : (
        <span className="ds-empty-state__place">
          <Icon icon={icon} size={size} tone="primary" />
        </span>
      )}
      <div className="ds-empty-state__text">
        <p id={titleId} className="ds-heading" data-size={size === 'lg' ? 'title' : 'card'}>
          {title}
        </p>
        {description && <p className="ds-text">{description}</p>}
      </div>
      {action}
    </section>
  );
}
