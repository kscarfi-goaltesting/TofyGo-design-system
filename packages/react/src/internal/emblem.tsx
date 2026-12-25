import type { ReactNode, SVGProps } from 'react';
import { emblemShape, segmentTransform, type Segment } from '@ds/brand';
import { cx } from './cx.ts';

/** Parçanın biçimi: markanın yolu varsa odur, yoksa elipstir. */
export function SegmentShape({ segment: { d, cx: x, cy: y, rx, ry }, ...props }: { segment: Segment } & Omit<SVGProps<SVGPathElement & SVGEllipseElement>, 'd' | 'cx' | 'cy' | 'rx' | 'ry'>) {
  return d === undefined ? <ellipse {...props} cx={x} cy={y} rx={rx} ry={ry} /> : <path {...props} d={d} />;
}

export interface EmblemGlyphProps {
  className?: string | undefined;
  /** Yalnızca iz: tek renk, dolu katman çizilmez. */
  flat?: boolean | undefined;
  /** Parça başına durum: `data-` öznitelikleri. */
  segment?: ((index: number) => Record<`data-${string}`, string | number | boolean | undefined>) | undefined;
  children?: ReactNode;
}

/** Dört parça ve varsa taban. Amblemden gelen her şey bu biçimi okur: Spinner, SkillProgress, LoadingState, Surface izi. */
export function EmblemGlyph({ className, flat, segment, children }: EmblemGlyphProps) {
  const { viewBox, base, segments } = emblemShape;
  return (
    <svg className={cx('ds-emblem', className)} viewBox={viewBox} data-flat={flat || undefined} aria-hidden="true" focusable="false">
      {base && (
        <g className="ds-emblem__base">
          <path d={base} />
          {!flat && <path className="ds-emblem__full" d={base} />}
        </g>
      )}
      {segments.map((shape, index) => (
        <g key={index} transform={segmentTransform(shape)}>
          <g className="ds-emblem__segment" data-segment={index} {...segment?.(index)}>
            <SegmentShape segment={shape} />
            {!flat && <SegmentShape segment={shape} className="ds-emblem__full" />}
          </g>
        </g>
      ))}
      {children}
    </svg>
  );
}
