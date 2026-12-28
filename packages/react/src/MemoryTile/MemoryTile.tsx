import { useId } from 'react';
import { MemoryTileTexts, sayPlace, useMessages, useMoment, type MemoryTileProps as CoreMemoryTileProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { Flip, useTurn } from '../internal/flip.tsx';
import { usePress } from '../internal/press.ts';
import { withWord } from '../internal/spoken.tsx';
import { StampShape } from '../internal/stamp-shape.tsx';
import type { WebProps } from '../internal/web-props.ts';
import { FaceBadge, WordFace } from '../internal/word-face.tsx';

export interface MemoryTileProps extends CoreMemoryTileProps, WebProps<HTMLButtonElement> {}

export function MemoryTile({ text, word, source, position, status, onPress, size = 'md', testID, className, id, ref }: MemoryTileProps) {
  const messages = useMessages(MemoryTileTexts);
  const place = sayPlace(position, messages.position);
  const nameId = useId();
  const moment = useMoment();
  const open = status !== 'hidden';
  // Sonradan açılan taş önce döner, sonra basar. Eşi o dönerken bekler: ikisi iki amblem gibi arka arkaya basar.
  const { turning, from, cut, end } = useTurn(status, (before) => {
    if (status === 'matched' && before === 'hidden') moment('match');
  });
  const { props } = usePress({ onPress, inactive: open, moment: 'card-flip', ref, id });
  const matched = status === 'matched' && !turning;
  const second = from === 'hidden';
  const name = status === 'hidden' ? messages.hidden(place) : withWord((held) => (status === 'matched' ? messages.matched(held) : messages.flipped(held, place)), text);
  return (
    <div className={cx('ds-memory-tile', className)} data-size={size} data-status={status} data-matched={matched || undefined} data-second={(matched && second) || undefined} data-cut={cut || undefined}>
      <button {...props} type="button" className="ds-memory-tile__card ds-press" data-testid={testID} data-open={open || undefined} aria-labelledby={nameId} aria-disabled={open || undefined}>
        <Flip
          open={open}
          turning={turning}
          onEnd={end}
          front={
            <span className="ds-memory-tile__face ds-memory-tile__face--closed">
              <span className="ds-memory-tile__tone" />
              <span className="ds-memory-tile__place">
                <StampShape />
              </span>
            </span>
          }
          back={
            <span className="ds-memory-tile__face" data-lit={matched || undefined}>
              <span className="ds-state" data-visible={matched || undefined} />
              <WordFace text={text} word={word} source={source} size={size === 'md' ? 'sm' : 'md'} caption={matched} spot={!matched} />
              <FaceBadge status={matched ? 'correct' : null} />
            </span>
          }
        />
      </button>
      <span id={nameId} hidden>
        {name}
      </span>
      {/* Odak taşın üstünde kalır; değişen adını her okuyucu kendiliğinden söylemez. Çift bir kez duyurulur. */}
      <span className="ds-hidden" role="status">
        {turning || !second || !open ? '' : status === 'matched' ? name : <span lang="en">{text}</span>}
      </span>
    </div>
  );
}
