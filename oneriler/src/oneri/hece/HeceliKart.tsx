import { useEffect, useId, useState, type CSSProperties } from 'react';
import { loadWord, type WordName } from '@ds/art';
import { letterWidth, longestWord } from '@ds/core';

export interface HeceliKartProps {
  text: string;
  word: WordName;
  size: 'md' | 'lg';
  parts: string[];
  /** Kelime parçalandı mı? */
  split: boolean;
  /** Şu an duyulan parça. Ses çalmıyorsa boştur. */
  current: number | null;
}

/** WordCard'ın kopyası. Değişen tek yer: kelime parçalanınca kendi yerinde ayrılır, duyulan parça yanar. */
export function HeceliKart({ text, word, size, parts, split, current }: HeceliKartProps) {
  const id = useId();
  const [svg, setSvg] = useState('');
  useEffect(() => {
    let live = true;
    void loadWord(word).then((art) => live && setSvg(art));
    return () => {
      live = false;
    };
  }, [word]);
  // Açılan kelimenin yazı boyu bir daha değişmez: parçalar birleşince kelime kartta küçülmez.
  const [opened, setOpened] = useState(split);
  if (split && !opened) setOpened(true);
  return (
    <article className="ds-word-card" data-size={size} data-status="idle" aria-labelledby={id}>
      <span className="ds-word-card__content" lang="en">
        <span className="ds-word-face on-hece__yuz" data-size={size}>
          <span className="ds-art ds-word-face__art ds-spot" data-ready={svg ? true : undefined} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
          <span id={id} className="ds-hidden">
            {text}
          </span>
          <span
            className="on-hece__satir"
            data-opened={opened || undefined}
            data-split={split || undefined}
            data-many={parts.length > 4 || undefined}
            aria-hidden="true"
            style={{ '--_longest': longestWord(text) * letterWidth, '--_count': parts.length } as CSSProperties}
          >
            <span className="ds-word-face__text on-hece__kelime">
              {parts.map((part, index) => (
                <span key={index} className="on-hece__parca" data-now={index === current || undefined} data-theme={index === current ? 'light' : undefined} style={{ '--_index': index } as CSSProperties}>
                  {part}
                </span>
              ))}
            </span>
          </span>
        </span>
      </span>
    </article>
  );
}
