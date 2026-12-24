import type { ReactNode } from 'react';
import { loadWord, type WordName } from '@tofygo/art';
import type { ImageSource } from '@tofygo/core';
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
}

/** Kelimenin yüzü: çizim üstte ve büyük, kelime altında. WordCard, MemoryTile, FlashCard ve MatchPair aynı yüzü taşır. */
export function WordFace({ text, word, source, size, caption = true, speaking }: WordFaceProps) {
  const picture = source !== undefined || word !== undefined;
  return (
    <span className="tg-word-face" data-size={size} data-quiet={(picture && !caption) || undefined} data-speaking={speaking || undefined}>
      {source !== undefined && <img className="tg-word-face__art" src={String(source)} alt="" draggable={false} />}
      {source === undefined && word && <SvgArt className="tg-word-face__art" name={word} load={() => loadWord(word)} />}
      <span className="tg-word-face__text" lang="en">
        {text}
      </span>
    </span>
  );
}

export type FaceStatus = 'selected' | 'correct' | 'not-yet';

export interface FaceBadgeProps {
  /** Boşken işaret yoktur. */
  status: FaceStatus | null;
  /** İşaretin sözü. Verilmezse yalnızca işaret durur ve kartın köşesine geçer. */
  label?: ReactNode;
  /** Yazısı sola dayalı kartta işaret sağa geçer. */
  end?: boolean | undefined;
}

/** Kartın üst kenarına basılan işaret: eğik gelir, düz oturur. Ekran okuyucu görmez: durumu kartın adı söyler. */
export function FaceBadge({ status, label, end }: FaceBadgeProps) {
  if (!status) return null;
  return (
    <span className="tg-face-badge" data-status={status} data-corner={label === undefined || undefined} data-end={end || undefined} aria-hidden="true">
      <span key={status} className="tg-face-badge__pill">
        <span className="tg-face-badge__icon">
          <Icon icon={status === 'not-yet' ? NotYetIcon : CheckIcon} tone="inherit" />
        </span>
        {label}
      </span>
    </span>
  );
}

/** Renkli kart yüzünün dev pati izi. Rengi `--_empty` verir. */
export const FacePaw = () => (
  <span className="tg-face-paw">
    <PawGlyph flat />
  </span>
);
