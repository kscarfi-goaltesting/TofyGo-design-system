import { useEffect, useRef } from 'react';
import type { IconProps as CoreIconProps } from '@ds/core';
import { iconEasings, motionFor, type IconData } from '@ds/icons';
import { useAdultOnly } from '../internal/adult-only.ts';
import { cx } from '../internal/cx.ts';
import { useMergedRef } from '../internal/refs.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface IconProps extends CoreIconProps, WebProps<SVGSVGElement> {}

const units = { rotate: 'deg', translateX: 'px', translateY: 'px' } as const;

/** İkonun kendi hareketini bir kez oynatır. Yalnızca `transform` ve `opacity`. */
function play(svg: SVGSVGElement, icon: IconData, forever: boolean): Animation[] {
  const motion = motionFor(icon);
  if (!motion) return [];
  const running: Animation[] = [];
  for (const [part, tracks] of Object.entries(motion.parts)) {
    const targets = part === 'all' ? [svg.querySelector('g')] : [...svg.querySelectorAll(`[data-part='${part}']`)];
    for (const target of targets) {
      if (!target) continue;
      tracks.forEach((track, index) => {
        const unit = units[track.property as keyof typeof units] ?? '';
        running.push(
          target.animate(
            track.keyframes.map((k) => ({
              offset: k.at,
              easing: `cubic-bezier(${iconEasings[track.easing].join(',')})`,
              ...(track.property === 'opacity' ? { opacity: k.value } : { transform: `${track.property}(${k.value}${unit})`, transformOrigin: `${track.origin[0]}px ${track.origin[1]}px` }),
            })),
            { duration: motion.duration, iterations: forever ? Infinity : 1, composite: index > 0 && track.property !== 'opacity' ? 'add' : 'replace' },
          ),
        );
      });
    }
  }
  return running;
}

export function Icon({ icon, size = 'sm', tone, label, playing = false, playKey, testID, className, id, ref }: IconProps) {
  useAdultOnly('danger', tone === 'danger');
  const svg = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();
  const lastKey = useRef(playKey);

  useEffect(() => {
    const once = playKey !== lastKey.current;
    lastKey.current = playKey;
    if (reduced || !svg.current || !(playing || once)) return;
    const running = play(svg.current, icon, playing);
    // Durunca yarım kalan tur silinir, ikon son hâline döner.
    return () => running.forEach((animation) => animation.cancel());
  }, [icon, playing, playKey, reduced]);

  return (
    <svg
      ref={useMergedRef(svg, ref)}
      id={id}
      className={cx('ds-icon', className)}
      viewBox={`0 0 ${icon.grid} ${icon.grid}`}
      data-size={size}
      data-tone={tone}
      data-testid={testID}
      focusable="false"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <g>
        {icon.paths.map((path, index) => (
          <path key={index} d={path.d} data-part={path.part} data-tone={path.tone} fillRule={path.evenOdd ? 'evenodd' : undefined} clipRule={path.evenOdd ? 'evenodd' : undefined} />
        ))}
      </g>
    </svg>
  );
}
