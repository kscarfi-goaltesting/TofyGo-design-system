import type { HeadingLevel, HeadingProps as CoreHeadingProps, HeadingSize } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface HeadingProps extends CoreHeadingProps, WebProps<HTMLHeadingElement> {}

const sizeOf = (level: HeadingLevel): HeadingSize => (level === 1 ? 'display' : level === 2 ? 'title' : 'card');

export function Heading({ children, level, size = sizeOf(level), align, lang, testID, className, id, ref }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag ref={ref} id={id} lang={lang} className={cx('tg-heading', className)} data-size={size} data-align={align} data-testid={testID}>
      {children}
    </Tag>
  );
}
