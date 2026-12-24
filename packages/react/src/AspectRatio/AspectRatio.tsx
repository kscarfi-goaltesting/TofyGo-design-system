import type { CSSProperties } from 'react';
import type { AspectRatioProps as CoreAspectRatioProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface AspectRatioProps extends CoreAspectRatioProps, WebProps<HTMLDivElement> {}

export function AspectRatio({ children, ratio = '4:3', testID, className, id, ref }: AspectRatioProps) {
  return (
    <div ref={ref} id={id} className={cx('tg-aspect-ratio', className)} style={{ '--_ratio': ratio.replace(':', '/') } as CSSProperties} data-testid={testID}>
      {children}
    </div>
  );
}
