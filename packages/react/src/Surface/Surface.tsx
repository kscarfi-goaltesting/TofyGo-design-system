import type { SurfaceProps as CoreSurfaceProps, SurfaceTone } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import { PawGlyph } from '../internal/paw.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface SurfaceProps extends CoreSurfaceProps, WebProps<HTMLDivElement> {}

/** `passport` ve `night` koyu bir zemindir; içindeki her bileşen kendiliğinden koyu moda geçer. */
const darkTones: readonly SurfaceTone[] = ['passport', 'night'];

export function Surface({ children, tone = 'morning', paw = 'none', padding = 'md', rounded, fill, testID, className, id, ref }: SurfaceProps) {
  const dark = darkTones.includes(tone);
  return (
    <div
      ref={ref}
      id={id}
      className={cx('tg-surface', className)}
      data-tone={tone}
      data-padding={padding === 'none' ? undefined : padding}
      data-rounded={rounded || undefined}
      data-fill={fill || undefined}
      data-testid={testID}
    >
      {paw !== 'none' && (
        <div className="tg-surface__paw" data-corner={paw} aria-hidden="true">
          <PawGlyph />
        </div>
      )}
      <div className="tg-surface__content" data-theme={dark ? 'dark' : undefined}>
        {children}
      </div>
    </div>
  );
}
