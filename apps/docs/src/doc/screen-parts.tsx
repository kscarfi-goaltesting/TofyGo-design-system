import { useEffect, useEffectEvent, useMemo, useState, type CSSProperties } from 'react';
import { kebab } from '../kebab.ts';
import type { LiveScreen } from './screen.tsx';
import { fitsBeside, placeParts, rim } from './screen-parts-place.ts';
import { builtOf, watchParts, type SeenScreen } from './screen-parts-read.ts';
import { Ring } from './threads.tsx';
import { useLinks } from './token-table.ts';
import { pageUrl } from './urls.ts';
import './screen-parts.css';

/** Sağdaki ilk ad bundan aşağıda başlar (rem): üstünde anahtar durur. */
const below = 2.5;

/**
 * Canlı ekranın üstünde numaralar, yanında ya da altında bileşen adları. Ekran çalışmaya devam eder: numaralar dokunuşu geçirir,
 * cevap verilince gelen çubuk da numarasını alır.
 */
export default function ScreenParts({ screen: { frame, width, height, scale, room }, uses, title }: { screen: LiveScreen; uses: readonly string[]; title: string }) {
  const [seen, setSeen] = useState<SeenScreen>({ parts: [], rest: [], lines: [] });
  const { parts } = seen;
  const [active, setActive] = useState<string>();
  /** Farenin altındaki en içteki parça: şıkların kabı değil, şık. */
  const point = useEffectEvent((element: Element | null) => {
    const over = parts.flatMap(({ name, elements }) => elements.filter((part) => part.contains(element)).map((part) => ({ name, part })));
    setActive(element ? over.find(({ part }) => !over.some((other) => other.part !== part && part.contains(other.part)))?.name : undefined);
  });
  const links = useLinks();
  const built = useMemo(() => builtOf(links), [links]);
  useEffect(() => watchParts(frame, uses, built, setSeen, (element) => point(element)), [frame, uses, built]);

  const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
  const [wide, tall] = [rim * 2 + width * scale, rim * 2 + height * scale];
  const beside = fitsBeside(room - wide, rem);
  const marks = useMemo(() => placeParts(seen, { width, height, scale }, { beside, rem, top: below * rem }), [seen, width, height, scale, beside, rem]);
  const names = marks.length > 0 && (
    <ol className="doc-parts__names" data-beside={beside || undefined} aria-label={`${title}: numaralı parçalar`}>
      {marks.map(({ part: { name }, label }, index) => (
        <li key={name} data-active={name === active || undefined} style={label && ({ insetInlineStart: label.x, insetBlockStart: label.y, inlineSize: label.width, blockSize: label.height } as CSSProperties)}>
          {!label && (
            <span className="doc-anatomy__number" aria-hidden="true">
              {index + 1}
            </span>
          )}
          <a href={pageUrl(`${kebab(name)}--belge`)} target="_top" onPointerEnter={() => setActive(name)} onPointerLeave={() => setActive(undefined)} onFocus={() => setActive(name)} onBlur={() => setActive(undefined)}>
            {name}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <>
      <div className="doc-parts" style={{ inlineSize: wide, blockSize: tall }}>
        <div className="doc-parts__screen">
          {parts.map(({ name, boxes, group }) =>
            (group || name === active) && boxes.map((box, index) => <Ring key={`${name}${index}`} dashed={name !== active} box={{ x: box.x * scale, y: box.y * scale, width: box.width * scale, height: box.height * scale }} />),
          )}
        </div>
        {beside && (
          <svg className="doc-parts__lines" aria-hidden="true">
            {marks.map(({ part: { name }, at, label }) => label && <path key={name} d={`M${label.from.x} ${label.from.y}L${at.x} ${at.y}`} />)}
          </svg>
        )}
        {marks.map(({ part: { name }, at }, index) => (
          <span key={name} className="doc-anatomy__number doc-parts__number" data-active={name === active || undefined} aria-hidden="true" style={{ insetInlineStart: at.x, insetBlockStart: at.y }}>
            {index + 1}
          </span>
        ))}
        {beside && names}
      </div>
      {!beside && names}
    </>
  );
}
