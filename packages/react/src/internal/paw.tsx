import type { ReactNode } from 'react';
import { pawShape } from '@tofygo/art';
import { cx } from './cx.ts';

/** Dört parmak ve yastık. Pati izinden gelen her şey bu biçimi okur: Spinner, PawProgress, LoadingPaws, Surface izi. */
export function PawGlyph({ className, toeClassName, padClassName, children }: { className?: string; toeClassName?: (index: number) => string | undefined; padClassName?: string; children?: ReactNode }) {
  return (
    <svg className={cx('tg-paw', className)} viewBox={pawShape.viewBox} aria-hidden="true" focusable="false">
      <path className={cx('tg-paw__pad', padClassName)} d={pawShape.pad} />
      {pawShape.toes.map((toe, index) => (
        <g key={index} transform={`rotate(${toe.rotate} ${toe.cx} ${toe.cy})`}>
          <ellipse data-index={index} className={cx('tg-paw__toe', toeClassName?.(index))} cx={toe.cx} cy={toe.cy} rx={toe.rx} ry={toe.ry} />
        </g>
      ))}
      {children}
    </svg>
  );
}
