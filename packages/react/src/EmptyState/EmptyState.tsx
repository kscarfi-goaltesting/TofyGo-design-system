import { useId } from 'react';
import { hasCharacter } from '@ds/brand';
import { isCharacterPose, titleLetterWidth, warnOnce, type EmptyStateProps as CoreEmptyStateProps } from '@ds/core';
import { EmblemIcon } from '@ds/icons';
import { useApp } from '../AppProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { EmptyArt } from '../internal/empty-art.tsx';
import type { WebProps } from '../internal/web-props.ts';
import { Whole } from '../internal/whole.tsx';

export interface EmptyStateProps extends CoreEmptyStateProps, WebProps<HTMLElement> {}

export function EmptyState({ title, description, action, icon = EmblemIcon, character, size = 'md', testID, className, id, ref }: EmptyStateProps) {
  const { audience } = useApp();
  const titleId = useId();
  const drawn = hasCharacter && audience === 'child' ? character : undefined;
  const still = !drawn || isCharacterPose(drawn);
  warnOnce(!!character && audience === 'adult' && 'empty-state:character', `Yetişkin ekranında karakter durmaz, yerine ikon çizildi: "${title}".`);
  return (
    <section ref={ref} id={id} className={cx('ds-empty-state', 'ds-wide', className)} data-size={size} data-still={still || undefined} data-testid={testID} aria-labelledby={titleId}>
      <EmptyArt icon={icon} character={drawn} size={size} />
      <div className="ds-empty-state__text">
        <p id={titleId} className="ds-heading" data-size={size === 'lg' ? 'title' : 'card'}>
          <Whole letter={titleLetterWidth}>{title}</Whole>
        </p>
        {description && <p className="ds-text">{description}</p>}
      </div>
      {action}
    </section>
  );
}
