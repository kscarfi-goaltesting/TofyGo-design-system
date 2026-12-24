import { Children, type CSSProperties, type ReactNode } from 'react';
import { longestWord, titleLetterWidth, type HeadingLevel, type HeadingProps as CoreHeadingProps, type HeadingSize } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface HeadingProps extends CoreHeadingProps, WebProps<HTMLHeadingElement> {}

const sizeOf = (level: HeadingLevel): HeadingSize => (level === 1 ? 'display' : level === 2 ? 'title' : 'card');

/** Başlığın düz yazısı. İçinde başka bir parça varsa ölçülmez. */
const plainText = (children: ReactNode) => {
  const parts = Children.toArray(children);
  return parts.every((part) => typeof part === 'string' || typeof part === 'number') ? parts.join('') : null;
};

export function Heading({ children, level, size = sizeOf(level), align, lang, testID, className, id, ref }: HeadingProps) {
  const Tag = `h${level}` as const;
  const text = plainText(children);
  return (
    <Tag ref={ref} id={id} lang={lang} className={cx('tg-heading', className)} data-size={size} data-align={align} data-testid={testID}>
      {text === null ? (
        children
      ) : (
        <span className="tg-heading__text" style={{ '--_longest': longestWord(text) * titleLetterWidth } as CSSProperties}>
          {children}
        </span>
      )}
    </Tag>
  );
}
