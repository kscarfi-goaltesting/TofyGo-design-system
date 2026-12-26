import { Stamp } from '@ds/ui';
import bread from '@cizim/word/bread.svg';
import map from '@cizim/word/map.svg';
import ticket from '@cizim/word/ticket.svg';

/*
 * Kâğıtlar 170×240 birimlik küçük sayfalardır. Bir birim masaüstünde 1 piksel, telefonda yarımdır (`--_u`): sayfa bütün olarak küçülür.
 * Kâğıt koyu temada da beyazdır, `data-theme="light"` içindeki renkleri açık temadan alır.
 */

/** Kesilen kelime kartları. Sınıfın kelimelerinden markanın çizdikleri resimlidir, öbürlerinde yalnızca yazı durur. */
export function WordPaper({ words }: { words: string[] }) {
  const first = words.slice(0, WordPaper.perPage);
  return (
    <div className="on-yazdir__paper on-yazdir__paper--words" data-theme="light" role="img" aria-label={`Word cards: ${first.join(', ')}`}>
      {first.map((word) => {
        const picture = WordPaper.pictures[word];
        return (
          <div key={word} className="on-yazdir__word">
            {picture && <img src={picture} alt="" />}
            {word}
          </div>
        );
      })}
    </div>
  );
}
WordPaper.perPage = 6;
WordPaper.pictures = { bread, map, ticket } as Record<string, string>;

/** Harf çizgileri: ilk çift örnektir, açık olanların üstünden gidilir. */
export const LetterPaper = () => (
  <div className="on-yazdir__paper on-yazdir__paper--letters" data-theme="light" role="img" aria-label="Lines to write on, from Aa to Ee">
    {['Aa', 'Bb', 'Cc', 'Dd', 'Ee'].map((pair) => (
      <div key={pair} className="on-yazdir__line">
        <span>{pair}</span>
        <span>{pair}</span>
        <span>{pair}</span>
      </div>
    ))}
  </div>
);

/** Pasaportun ilk sayfası: çocuk damga yerine kendini çizer, altına adını yazar. */
export const PassportPaper = () => (
  <div className="on-yazdir__paper on-yazdir__paper--passport" data-theme="light" role="img" aria-label="My passport: a place to draw and a line for the name">
    <span className="on-yazdir__title">My passport</span>
    <Stamp city="istanbul" state="empty" tilt={0} decorative />
    <span className="on-yazdir__name">Name</span>
  </div>
);
