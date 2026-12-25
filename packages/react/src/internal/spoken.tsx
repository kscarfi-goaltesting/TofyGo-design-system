import { Fragment, type ReactNode } from 'react';

/** Kelimenin cümledeki yeri. Hiçbir dilde yazılmayan bir işarettir, cümledeki başka bir harfle karışmaz. */
const GAP = '\uE000';

/**
 * Arayüz dilindeki cümle, içindeki öğretilen kelimeyle: `withWord(messages.playText, 'cat')`.
 * Kelime kendi `lang` değerini taşır: "Dinle: cat" cümlesinde "cat" İngilizce okunur. `aria-label` bunu yapamaz, tek dillidir.
 */
export const withWord = (say: (word: string) => string, word: ReactNode, lang: string = 'en') =>
  say(GAP)
    .split(GAP)
    .map((part, index) => (
      <Fragment key={index}>
        {index > 0 && <span lang={lang}>{word}</span>}
        {part}
      </Fragment>
    ));
