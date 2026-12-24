import { useState, type CSSProperties, type KeyboardEvent } from 'react';
import { clampNumber, formatDuration, sliderRatio } from '@tofygo/core';

/** Ok tuşunun ilerlettiği süre, saniye. */
const STEP = 5;

export interface ScrubberProps {
  label: string;
  /** Bulunduğu saniye. */
  position: number;
  /** Toplam saniye; daha bilinmiyorsa `null` ve çubuk kapalıdır. */
  duration: number | null;
  /** Ekran okuyucunun söylediği yer: "0:12 of 1:45". */
  describe: (current: string, total: string) => string;
  onSeek: (position: number) => void;
  /** Saatler çubuğun altında değil iki yanında durur: videonun alt sırası. */
  inline?: boolean | undefined;
}

/**
 * Sesin ve videonun ilerleme çubuğu. Gerçek kaydırıcı görünmez durur: klavye, dokunma ve ekran okuyucu tarayıcınındır.
 * Sürüklerken yalnızca çubuk ve saat oynar; ses parmak kalkınca oraya gider, arada kesik kesik çalmaz.
 */
export function Scrubber({ label, position, duration, describe, onSeek, inline }: ScrubberProps) {
  const [draft, setDraft] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const max = duration ?? 1;
  const shown = duration === null ? 0 : clampNumber(draft ?? position, { min: 0, max });
  const times = [formatDuration(shown), formatDuration(max)] as const;
  const finish = (commit: boolean) => {
    if (commit && draft !== null) onSeek(draft);
    setDraft(null);
    setDragging(false);
  };
  const step = (event: KeyboardEvent) => {
    const by = { ArrowRight: STEP, ArrowUp: STEP, ArrowLeft: -STEP, ArrowDown: -STEP }[event.key];
    if (by === undefined || duration === null) return;
    event.preventDefault();
    onSeek(clampNumber(shown + by, { min: 0, max }));
  };
  return (
    <span className="tg-scrubber" data-inline={inline || undefined} data-dragging={dragging || undefined} data-disabled={duration === null || undefined} style={{ '--_ratio': sliderRatio(shown, { min: 0, max }) } as CSSProperties}>
      <span className="tg-scrubber__lane">
        <span className="tg-scrubber__track">
          <span className="tg-scrubber__fill" />
        </span>
        <input
          type="range"
          className="tg-scrubber__input"
          min={0}
          max={max}
          step="any"
          value={shown}
          disabled={duration === null}
          aria-label={label}
          aria-valuetext={duration === null ? times[0] : describe(...times)}
          onChange={(event) => {
            const next = event.target.valueAsNumber;
            if (dragging) setDraft(next);
            else onSeek(next);
          }}
          onKeyDown={step}
          onPointerDown={() => setDragging(true)}
          onPointerUp={() => finish(true)}
          onPointerCancel={() => finish(false)}
        />
        <span className="tg-scrubber__rail">
          <span className="tg-scrubber__thumb" />
        </span>
      </span>
      <span className="tg-scrubber__times" aria-hidden="true">
        <span>{times[0]}</span>
        {duration !== null && <span>{times[1]}</span>}
      </span>
    </span>
  );
}
