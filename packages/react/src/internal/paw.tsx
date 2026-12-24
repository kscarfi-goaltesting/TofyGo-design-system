import type { ReactNode } from 'react';
import { pawShape } from '@tofygo/art';
import { cx } from './cx.ts';

export interface PawGlyphProps {
  className?: string | undefined;
  /** Yalnızca iz: tek renk, dolu katman çizilmez. */
  flat?: boolean | undefined;
  /** Parmak başına durum: `data-` öznitelikleri. */
  toe?: ((index: number) => Record<`data-${string}`, string | number | boolean | undefined>) | undefined;
  children?: ReactNode;
}

/** Dört parmak ve yastık. Pati izinden gelen her şey bu biçimi okur: Spinner, PawProgress, LoadingPaws, Surface izi. */
export function PawGlyph({ className, flat, toe, children }: PawGlyphProps) {
  return (
    <svg className={cx('tg-paw', className)} viewBox={pawShape.viewBox} data-flat={flat || undefined} aria-hidden="true" focusable="false">
      <g className="tg-paw__pad">
        <path d={pawShape.pad} />
        {!flat && <path className="tg-paw__full" d={pawShape.pad} />}
      </g>
      {pawShape.toes.map(({ cx: x, cy: y, rx, ry, rotate }, index) => (
        <g key={index} transform={`rotate(${rotate} ${x} ${y})`}>
          <g className="tg-paw__toe" data-toe={index} {...toe?.(index)}>
            <ellipse cx={x} cy={y} rx={rx} ry={ry} />
            {!flat && <ellipse className="tg-paw__full" cx={x} cy={y} rx={rx} ry={ry} />}
          </g>
        </g>
      ))}
      {children}
    </svg>
  );
}
