import type { CSSProperties } from 'react';
import { loadWord, wordNames } from '@ds/art';
import { cardWord, firstCards, firstLines, lineTop, sheet, sheetRules, wordOnSheet, type PageFace, type PagePreviewProps as CorePagePreviewProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { SvgArt } from '../internal/SvgArt.tsx';
import type { WebProps } from '../internal/web-props.ts';

/** Bu kadar kart kaç sayfa tutar? Kartta yazan sayfa sayısı bundan gelir. */
export { sheetsFor } from '@ds/core';

export interface PagePreviewProps extends CorePagePreviewProps, WebProps<HTMLDivElement> {}

export function PagePreview({ label, face, pages = 1, size = 'md', testID, className, id, ref }: PagePreviewProps) {
  const { cut, line } = sheetRules(face.kind);
  return (
    <div ref={ref} id={id} role="img" aria-label={label} className={cx('ds-page-preview', className)} data-size={size} data-testid={testID}>
      {pages > 1 && <span className="ds-page-preview__behind" />}
      <span className="ds-page-preview__paper">
        <svg className="ds-page-preview__rules" viewBox={`0 0 ${sheet.width} ${sheet.height}`} aria-hidden="true">
          <path d={cut} data-cut="" />
          <path d={line} />
        </svg>
        <Face face={face} />
      </span>
    </div>
  );
}

const millimetres = (value: number) => ({ '--_at': value }) as CSSProperties;

function Face({ face }: { face: PageFace }) {
  if (face.kind === 'cards')
    return (
      <span className="ds-page-preview__cards">
        {firstCards(face).map((card, index) => {
          // Markanın çizmediği kelimede kartta yalnızca yazı durur.
          const picture = card?.word && (wordNames as readonly string[]).includes(card.word) ? card.word : undefined;
          return (
            <span key={index} className="ds-page-preview__card">
              {picture && <SvgArt className="ds-page-preview__picture" name={picture} load={() => loadWord(picture)} />}
              {card && (
                <span className="ds-page-preview__word" lang="en" style={millimetres(cardWord(card.text, picture !== undefined))}>
                  {card.text}
                </span>
              )}
            </span>
          );
        })}
      </span>
    );
  if (face.kind === 'lines')
    return firstLines(face).map((letter, index) => (
      <span key={letter} className="ds-page-preview__line" lang="en" style={millimetres(lineTop(index))}>
        {[0, 1, 2].map((copy) => (
          <span key={copy}>{letter}</span>
        ))}
      </span>
    ));
  return (
    <span className="ds-page-preview__word ds-page-preview__title" lang="en" style={millimetres(wordOnSheet(face.title, 20, sheet.width - 2 * sheet.edge))}>
      {face.title}
    </span>
  );
}
