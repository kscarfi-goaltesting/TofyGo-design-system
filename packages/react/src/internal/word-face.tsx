import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { loadWord, type WordName } from '@ds/art';
import { letterWidth, longestWord, tightParts, timing, useLastShown, usePresence, type ImageSource } from '@ds/core';
import { CheckIcon, NotYetIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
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
  /** Kart renksizdir: çizim renkli bir lekenin üstünde durur, krem parçaları silinmez. Renkli kartta gerekmez. */
  spot?: boolean | undefined;
  /** Kelimenin parçaları. Verilince kelime yerinde ayrılır, kaldırılınca birleşir. */
  parts?: readonly string[] | undefined;
  /** Şu an duyulan parçanın sırası. */
  spokenPart?: number | null | undefined;
}

/** Kelimenin yüzü: çizim üstte ve büyük, kelime altında. WordCard, MemoryTile, FlashCard ve MatchPair aynı yüzü taşır. */
export function WordFace({ text, word, source, size, caption = true, speaking, spot, parts, spokenPart }: WordFaceProps) {
  const picture = source !== undefined || word !== undefined;
  return (
    <span className="ds-word-face" data-size={size} data-quiet={(picture && !caption) || undefined} data-speaking={speaking || undefined}>
      {source !== undefined && <img className="ds-word-face__art" src={String(source)} alt="" draggable={false} />}
      {source === undefined && word && <SvgArt className={spot ? 'ds-word-face__art ds-spot' : 'ds-word-face__art'} name={word} load={() => loadWord(word)} />}
      {/* Öğretilen kelime ortadan bölünmez: kart en uzun kelimeye dar gelirse yazı o kadar küçülür. */}
      <span className="ds-word-face__text" lang="en" style={{ '--_longest': longestWord(text) * letterWidth } as CSSProperties}>
        <Word text={text} parts={parts} spokenPart={spokenPart} />
      </span>
    </span>
  );
}

/**
 * Kelime ve parçaları. Bütün kelime yerini ve okunuşunu hep korur; parçalar onun harflerinin üstünden ayrılır, birleşince aynı yere
 * döner. Kartın boyu bu yüzden değişmez.
 */
function Word({ text, parts, spokenPart }: Pick<WordFaceProps, 'text' | 'parts' | 'spokenPart'>) {
  const isSplit = parts !== undefined && parts.length > 1;
  const { phase, isMounted } = usePresence(isSplit, timing.place);
  const shown = useLastShown(isSplit, parts);
  const row = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    // Parçalar karta sığsın diye harf küçülmüş olabilir: hareket bütün kelimenin boyundan başlar ve orada biter.
    const size = (one: Element) => parseFloat(getComputedStyle(one).fontSize);
    if (row.current) row.current.style.setProperty('--_whole', String(size(row.current.parentElement!) / size(row.current)));
  }, [isMounted, shown]);
  if (!isMounted || !shown) return text;
  return (
    <>
      <span className="ds-word-face__whole">{text}</span>
      <span
        ref={row}
        className="ds-word-face__parts"
        aria-hidden="true"
        data-phase={phase}
        data-tight={shown.length >= tightParts || undefined}
        style={{ '--_longest': longestWord(shown.join('')) * letterWidth, '--_count': shown.length } as CSSProperties}
      >
        {shown.map((part, index) => (
          <span key={index} className="ds-word-face__part" data-lit={index === spokenPart || undefined} style={{ '--_index': index } as CSSProperties}>
            {part}
          </span>
        ))}
      </span>
    </>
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
    <span className="ds-face-badge" data-status={status} data-size={size} aria-hidden="true">
      <span key={status} className="ds-face-badge__pill">
        {!plain && (
          <span className="ds-face-badge__icon">
            <Icon icon={status === 'not-yet' ? NotYetIcon : CheckIcon} size={size === 'sm' ? 'sm' : undefined} tone="inherit" />
          </span>
        )}
        {label !== undefined && <span className="ds-face-badge__word">{label}</span>}
      </span>
    </span>
  );
}
