import type { StackProps as CoreStackProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface StackProps extends CoreStackProps, WebProps {
  /** HTML öğesi. Bölüm için `section`, liste için `ul`. */
  as?: 'div' | 'section' | 'article' | 'main' | 'header' | 'footer' | 'nav' | 'ul' | 'ol' | 'li' | 'form' | undefined;
}

export function Stack({ children, direction = 'vertical', gap = 'sm', align, justify, wrap, horizontalFrom, padding = 'none', grow, as: Tag = 'div', testID, className, id, ref }: StackProps) {
  return (
    <Tag
      ref={ref as never}
      id={id}
      className={cx('tg-stack', className)}
      data-direction={direction}
      data-gap={gap}
      data-padding={padding === 'none' ? undefined : padding}
      data-align={align}
      data-justify={justify}
      data-wrap={wrap || undefined}
      data-from={horizontalFrom}
      data-grow={grow || undefined}
      data-testid={testID}
    >
      {children}
    </Tag>
  );
}
