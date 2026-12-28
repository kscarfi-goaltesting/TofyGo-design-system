import { useId, type CSSProperties, type ReactNode, type Ref } from 'react';
import type { LetterTileSize, LetterTileStatus } from '@ds/core';
import { cx } from './cx.ts';
import { usePress } from './press.ts';
import { FaceBadge } from './word-face.tsx';

export interface LetterBoxProps {
  /** `null`: kelimede boş yer. */
  letter: string | null;
  /** Ekran okuyucunun söylediği ad. Harf kendi dilini taşır: `withWord`. */
  name: ReactNode;
  status?: LetterTileStatus | undefined;
  size?: LetterTileSize | undefined;
  onPress?: (() => void) | undefined;
  /** Sıradaki harf buraya düşer. */
  next?: boolean | undefined;
  /** Kelime tamamlanınca basma sırası, soldan sağa. */
  wave?: number | undefined;
  /** Harf yuvadan yuvaya gider: sesi basınca değil, varınca gelir ve onu satır ister. */
  flies?: boolean | undefined;
  testID?: string | undefined;
  className?: string | undefined;
  id?: string | undefined;
  ref?: Ref<HTMLElement> | undefined;
}

/**
 * Harfin yuvası ve üstündeki taş. LetterTile ile SpellRow aynı parçayı çizer.
 * Harf gidince yuva yerinde kalır: ne tepsi kayar ne de odak kaybolur.
 */
export function LetterBox({ letter, name, status = 'idle', size = 'lg', onPress, next, wave, flies, testID, className, id, ref }: LetterBoxProps) {
  const away = letter === null || status === 'placed';
  const inactive = away || status === 'correct' || status === 'disabled';
  const { props } = usePress<HTMLElement>({ onPress, inactive, moment: flies ? null : 'letter', ref, id });
  const mark = status === 'correct' || status === 'not-yet' ? status : null;
  const nameId = useId();
  const inside = (
    <>
      <span id={nameId} hidden>
        {name}
      </span>
      {!away && (
        <span className="ds-letter__face" data-lit={mark ? true : undefined} lang="en">
          <span className="ds-state" data-visible={mark ? true : undefined} />
          {letter}
          {/* Taşın köşesinden dışarı taşar: harfin hiçbir parçasını örtmez. */}
          <FaceBadge status={mark} size="sm" />
        </span>
      )}
    </>
  );
  const box = {
    className: cx('ds-letter', onPress && 'ds-press', className),
    'data-size': size,
    'data-status': letter === null ? 'empty' : status,
    'data-next': next || undefined,
    'data-wave': wave === undefined ? undefined : '',
    'data-disabled': (onPress && inactive) || undefined,
    'data-testid': testID,
    'aria-labelledby': nameId,
    style: wave === undefined ? undefined : ({ '--_order': wave } as CSSProperties),
  };
  if (!onPress)
    return (
      <span {...box} role="img" id={id} ref={ref}>
        {inside}
      </span>
    );
  return (
    // Boş yuva Tab sırasında durmaz, ama odak üstündeyse orada kalır.
    <button {...props} {...box} ref={props.ref as Ref<HTMLButtonElement>} type="button" aria-disabled={inactive || undefined} tabIndex={away ? -1 : undefined}>
      {inside}
    </button>
  );
}
