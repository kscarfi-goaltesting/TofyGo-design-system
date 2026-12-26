import type { CSSProperties } from 'react';
import type { IconData } from '@ds/icons';
import { kok } from './Kitap.tsx';
import type { Kapak } from './kapaklar.ts';

/** Kapağın içinden parçanın durduğu yer. Kitaptaki gibi iki temanın görseli de yazılır, görünmeyen inmez. */
export function Kesim({ kapak: [, gorsel, en, boy, x, y, kesim, zemin], className }: { kapak: Kapak; className: string }) {
  const style = { '--en': en / kesim, '--x': -x / kesim, '--y': -y / kesim, ...(zemin && { backgroundColor: `var(--ds-${zemin})` }) } as CSSProperties;
  return (
    <span className={`on-duvar__kesim ${className}`} style={style}>
      {(['acik', 'koyu'] as const).map((tema) => (
        <img key={tema} className={tema} src={`${kok}gorsel/${gorsel}${tema === 'koyu' ? '-koyu' : ''}.png`} width={en} height={boy} alt="" loading="lazy" decoding="async" />
      ))}
    </span>
  );
}

/** Kitabın kendi ikon biçimi: `.ikon` sınıfı ve ikon paketindeki çizim. */
export const Ikon = ({ ikon }: { ikon: IconData }) => (
  <svg className="ikon" aria-hidden="true" viewBox={`0 0 ${ikon.grid} ${ikon.grid}`} fill="currentColor">
    {ikon.paths.map(({ d, evenOdd }) => (
      <path key={d} d={d} fillRule={evenOdd ? 'evenodd' : undefined} />
    ))}
  </svg>
);
