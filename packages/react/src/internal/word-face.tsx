import type { CSSProperties, ReactNode } from 'react';
import { loadWord, type WordName } from '@tofygo/art';
import { letterWidth, longestWord, type ImageSource } from '@tofygo/core';
import { CheckIcon, NotYetIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { PawGlyph } from './paw.tsx';
import { SvgArt } from './SvgArt.tsx';

export type WordFaceSize = 'sm' | 'md' | 'lg';

export interface WordFaceProps {
  text: string;
  word?: WordName | undefined;
  source?: ImageSource | undefined;
  size: WordFaceSize;
  /** Çizimin altındaki kelime. `false`: yalnızca çizim görünür, kelimenin yeri hazır bekler. Çizimsiz yüzde kelime hep görünür. */
  caption?: boolean | undefined;
  /** Kelime çalıyor: çizim kalkar, susunca yerine basar. */
  speaking?: boolean | undefined;
  /** Kart renksizdir: çizim lila bir lekenin üstünde durur, krem parçaları silinmez. Renkli kartta gerekmez. */
  spot?: boolean | undefined;
}

/** Kelimenin yüzü: çizim üstte ve büyük, kelime altında. WordCard, MemoryTile, FlashCard ve MatchPair aynı yüzü taşır. */
export function WordFace({ text, word, source, size, caption = true, speaking, spot }: WordFaceProps) {
  const picture = source !== undefined || word !== undefined;
  return (
    <span className="tg-word-face" data-size={size} data-quiet={(picture && !caption) || undefined} data-speaking={speaking || undefined}>
      {source !== undefined && <img className="tg-word-face__art" src={String(source)} alt="" draggable={false} />}
      {source === undefined && word && <SvgArt className={spot ? 'tg-word-face__art tg-spot' : 'tg-word-face__art'} name={word} load={() => loadWord(word)} />}
      {/* Öğretilen kelime ortadan bölünmez: kart en uzun kelimeye dar gelirse yazı o kadar küçülür. */}
      <span className="tg-word-face__text" lang="en" style={{ '--_longest': longestWord(text) * letterWidth } as CSSProperties}>
        {text}
      </span>
    </span>
  );
}

export type FaceStatus = 'selected' | 'correct' | 'not-yet' | 'disabled';

export interface FaceBadgeProps {
  /** Boşken işaret yoktur. */
  status: FaceStatus | null;
  /** İşaretin sözü. Kart darsa kendiliğinden çekilir ve yalnızca ikon kalır; verilmezse hep ikondur. */
  label?: ReactNode;
  /** İkonsuz işaret: sonuç henüz belli değilse ya da şık daha önce denendiyse. */
  plain?: boolean | undefined;
  /** `sm` harf taşı içindir. */
  size?: 'sm' | 'md' | undefined;
}

/**
 * Sonucun kartlardaki tek işareti: sağ üst köşeye, kenarın üstüne basılır. Eğik gelir, düz oturur.
 * Ekran okuyucu görmez: durumu kartın adı söyler.
 */
export function FaceBadge({ status, label, plain, size = 'md' }: FaceBadgeProps) {
  if (!status) return null;
  return (
    <span className="tg-face-badge" data-status={status} data-size={size} aria-hidden="true">
      <span key={status} className="tg-face-badge__pill">
        {!plain && (
          <span className="tg-face-badge__icon">
            <Icon icon={status === 'not-yet' ? NotYetIcon : CheckIcon} size={size === 'sm' ? 'sm' : undefined} tone="inherit" />
          </span>
        )}
        {label !== undefined && <span className="tg-face-badge__word">{label}</span>}
      </span>
    </span>
  );
}

export interface FacePawProps {
  /** Yazılı kartta izin durduğu köşe. İz, kabının (`position: relative`) içinde kalır; kap kartın boş yeridir. Verilmezse yazısız yüzün dev izidir. */
  corner?: 'top' | 'bottom' | undefined;
}

/** Renkli kart yüzünün pati izi. Rengi `--_empty` verir. */
export const FacePaw = ({ corner }: FacePawProps) => (
  <span className="tg-face-paw" data-corner={corner}>
    <PawGlyph flat />
  </span>
);
