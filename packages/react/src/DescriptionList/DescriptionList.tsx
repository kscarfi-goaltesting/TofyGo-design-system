import { DescriptionListTexts, useMessages, type DescriptionListProps as CoreDescriptionListProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface DescriptionListProps extends CoreDescriptionListProps, WebProps<HTMLDListElement> {}

export function DescriptionList({ items, emptyText, size = 'md', testID, className, id, ref }: DescriptionListProps) {
  const messages = useMessages(DescriptionListTexts);
  return (
    <dl ref={ref} id={id} className={cx('tg-description-list', className)} data-size={size} data-testid={testID}>
      {items.map(({ id: key, term, description }) => {
        const empty = description === null || description === '';
        return (
          <div key={key} className="tg-description-list__row">
            <dt>{term}</dt>
            <dd data-empty={empty || undefined}>{empty ? (emptyText ?? messages.empty) : description}</dd>
          </div>
        );
      })}
    </dl>
  );
}
