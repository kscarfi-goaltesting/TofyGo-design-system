import type { CSSProperties } from 'react';
import type { TextProps as CoreTextProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';
import { Whole } from '../internal/whole.tsx';

export interface TextProps extends CoreTextProps, WebProps {
  /** HTML öğesi. Cümlenin içindeki parça için `span`, form etiketi için `label`. */
  as?: 'p' | 'span' | 'div' | 'strong' | 'em' | undefined;
}

export function Text({ children, size = 'body', strong, tone, align, lang, maxLines, as: Tag = 'p', testID, className, id, ref }: TextProps) {
  return (
    <Tag
      ref={ref as never}
      id={id}
      lang={lang}
      className={cx('tg-text', className)}
      data-size={size}
      data-strong={strong || undefined}
      data-tone={tone}
      data-align={align}
      data-clamp={maxLines ? '' : undefined}
      style={maxLines ? ({ '--_lines': maxLines } as CSSProperties) : undefined}
      data-testid={testID}
    >
      {/* Öğretilen kelime ortadan bölünmez. */}
      {size === 'word' ? <Whole>{children}</Whole> : children}
    </Tag>
  );
}
