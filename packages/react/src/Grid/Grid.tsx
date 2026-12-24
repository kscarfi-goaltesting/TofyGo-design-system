import type { CSSProperties } from 'react';
import { realLimit, type GridProps as CoreGridProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface GridProps extends CoreGridProps, WebProps {
  /** HTML öğesi. Kartlar bir listeyse `ul`; o zaman her kart bir `li` içinde durur. */
  as?: 'div' | 'section' | 'ul' | 'ol' | undefined;
}

export function Grid({ children, itemWidth = 'md', maxColumns, gap = 'sm', as: Tag = 'div', testID, className, id, ref }: GridProps) {
  // `Infinity` sınır yok demektir; CSS onunla hesap yapamaz.
  const most = realLimit(maxColumns);
  return (
    <Tag
      ref={ref as never}
      id={id}
      className={cx('tg-grid', className)}
      style={most ? ({ '--_most': most } as CSSProperties) : undefined}
      data-item={itemWidth}
      data-gap={gap}
      data-testid={testID}
    >
      {children}
    </Tag>
  );
}
