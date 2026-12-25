import { useRef, useState, type CSSProperties } from 'react';
import { waveformShapes, type WaveformProps as CoreWaveformProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { useLevel } from '../internal/level.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface WaveformProps extends CoreWaveformProps, WebProps<HTMLSpanElement> {}

export function Waveform({ state = 'idle', level = 0, progress, size = 'md', tone, testID, className, id, ref }: WaveformProps) {
  const element = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const listening = state === 'listening' && !reduced;
  useLevel(element, listening ? level : 1);
  // Çalma bitince çubuklar oldukları yerde kesilmez, yerlerine oturur.
  const [played, setPlayed] = useState(false);
  if (state === 'playing' && !played) setPlayed(true);
  const bars = waveformShapes[size];
  return (
    <span
      ref={useMergedRef(element, ref)}
      id={id}
      className={cx('ds-waveform', className)}
      data-size={size}
      data-tone={tone}
      data-state={state}
      data-flat={(listening && level === 0) || undefined}
      data-settle={(state === 'idle' && played) || undefined}
      data-testid={testID}
      aria-hidden="true"
    >
      {bars.map((height, index) => (
        <span
          key={index}
          className="ds-waveform__bar"
          data-empty={(progress !== undefined && (index + 0.5) / bars.length > progress) || undefined}
          style={{ '--_share': height, '--_gain': 2 - height, '--_index': index } as CSSProperties}
        >
          <span className="ds-waveform__body" />
        </span>
      ))}
    </span>
  );
}
