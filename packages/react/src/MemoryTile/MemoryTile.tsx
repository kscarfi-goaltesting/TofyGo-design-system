import { MemoryTileTexts, useMessages, type MemoryTileProps as CoreMemoryTileProps } from '@tofygo/core';
import { useEffects } from '../TofyProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { Flip, useTurn } from '../internal/flip.tsx';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';
import { FaceBadge, FacePaw, WordFace } from '../internal/word-face.tsx';

export interface MemoryTileProps extends CoreMemoryTileProps, WebProps<HTMLButtonElement> {}

export function MemoryTile({ text, word, source, position, status, onPress, size = 'md', testID, className, id, ref }: MemoryTileProps) {
  const messages = useMessages(MemoryTileTexts);
  const effects = useEffects();
  const open = status !== 'hidden';
  // Sonradan açılan taş önce döner, sonra basar. Eşi o dönerken bekler: ikisi iki pati gibi arka arkaya basar.
  const { turning, from, cut, end } = useTurn(status, (before) => {
    if (status === 'matched' && before === 'hidden') effects.sound('match');
  });
  const { props } = usePress({ onPress, inactive: open, sound: 'card-flip', ref, id });
  const matched = status === 'matched' && !turning;
  const second = from === 'hidden';
  const name = status === 'matched' ? messages.matched(text) : status === 'flipped' ? messages.flipped(text, position) : messages.hidden(position);
  return (
    <div className={cx('tg-memory-tile', className)} data-size={size} data-status={status} data-matched={matched || undefined} data-second={(matched && second) || undefined} data-cut={cut || undefined}>
      <button {...props} type="button" className="tg-memory-tile__card tg-press" data-testid={testID} data-open={open || undefined} aria-label={name} aria-disabled={open || undefined}>
        <Flip
          open={open}
          turning={turning}
          onEnd={end}
          front={
            <span className="tg-memory-tile__face tg-memory-tile__face--closed">
              <span className="tg-memory-tile__tone" />
              <FacePaw />
            </span>
          }
          back={
            <span className="tg-memory-tile__face">
              <span className="tg-state" data-visible={matched || undefined} />
              <WordFace text={text} word={word} source={source} size={size === 'md' ? 'sm' : 'md'} caption={matched} />
              <FaceBadge status={matched ? 'correct' : null} />
            </span>
          }
        />
      </button>
      {/* Odak taşın üstünde kalır; değişen adını her okuyucu kendiliğinden söylemez. Çift bir kez duyurulur. */}
      <span className="tg-hidden" role="status">
        {turning || !second || !open ? '' : status === 'matched' ? name : text}
      </span>
    </div>
  );
}
