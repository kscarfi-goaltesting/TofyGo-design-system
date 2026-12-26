import { useEffect, useLayoutEffect, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import manifest from '@ds/player/manifest.json';
import { useReducedMotion } from '@ds/react';
import peaks from './tepeler.json';

/** Bütün dalgaların ölçeği, ms. Bir harf bunun 240'ta biridir. */
const scale = 1600;
const points = 240;
const letters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';

/** Dalganın dış çizgisi. Eni 0-240, boyu 0-2. */
function outline(levels: string): string {
  const heights = [...levels].map((letter) => Math.max(1 / 32, letters.indexOf(letter) / 63));
  const side = (sign: 1 | -1) => heights.map((height, index) => `${index + 0.5} ${+(1 - sign * height).toFixed(3)}`);
  const [top, bottom] = [side(1), side(-1).reverse()];
  return `M0 ${top[0]!.split(' ')[1]}L${top.join('L')}L${heights.length} 1L${bottom.join('L')}L0 ${bottom.at(-1)!.split(' ')[1]}Z`;
}

const feels: Record<string, { web: (string | number)[][] }> = manifest.haptics.feels;
const feelOf: Record<string, string> = manifest.haptics.moments;

/** Dalga, satırdaki sürenin kendisidir. Liste sesi ilk vuruşundan çalar, imleç de oradan yürür. */
const sounds = (manifest.sounds as { name: string; audible: number; from?: number; beats?: number[] }[]).map(({ name, audible, from = 0, beats = [] }) => ({
  name,
  // Ölçekten uzun süren tek ses sağ kenarda kesilir. İmleç kenara gelince ses bitene kadar orada bekler.
  end: Math.min(scale, audible),
  start: Math.max(0, Math.min(beats[0] ?? 0, Number(feels[feelOf[name] ?? '']?.web[0]?.[0] ?? Infinity)) - from),
  beats: beats.map((beat) => beat - from),
  path: outline((peaks as Record<string, string>)[name]!),
}));

type Place = CSSProperties & Record<`--${string}`, number>;

/** Her satırda, düzey çubuğunun yerine sesin kendi dalgası. Çalan satırda imleç yürür. */
export function Dalgalar({ sayfa }: { sayfa: Document }) {
  const calm = useReducedMotion();
  const [rows] = useState(() =>
    [...sayfa.querySelectorAll('.doc-sounds > li')].map((row) => ({
      level: row.querySelector('.doc-sounds__level')!,
      button: row.querySelector('button')!,
      place: placeOf(sayfa, 'span', 'on-dalga'),
      sound: sounds.find(({ name }) => name === row.querySelector('code')?.textContent),
    })),
  );
  const [key] = useState(() => placeOf(sayfa, 'p', 'on-dalga__anahtar'));
  const [playing, setPlaying] = useState<string>();
  useLayoutEffect(() => {
    sayfa.querySelector('.doc-sounds')!.before(key);
    for (const { level, place } of rows) level.after(place);
    return () => [key, ...rows.map(({ place }) => place)].forEach((place) => place.remove());
  }, [sayfa, rows, key]);
  // Satırın çaldığını butonun adı söyler: "Dinle" ile "Durdur" arasında değişir.
  useEffect(() => {
    const watch = new MutationObserver(() => setPlaying(rows.find(({ button }) => button.ariaLabel?.startsWith('Durdur'))?.sound?.name));
    for (const { button } of rows) watch.observe(button, { attributes: true, attributeFilter: ['aria-label'] });
    return () => watch.disconnect();
  }, [rows]);
  return (
    <>
      {createPortal('Çizginin tamamı 1,6 saniyedir. Dalga yükseldikçe ses de yükselir. Alttaki işaretler vuruştur.', key)}
      {rows.map(
        ({ place, sound }) =>
          sound &&
          createPortal(
            <>
              <hr />
              <svg viewBox={`0 0 ${points} 2`} preserveAspectRatio="none">
                <path d={sound.path} />
              </svg>
              {sound.beats.map((beat) => (
                <i key={beat} style={{ '--_at': beat / scale } as Place} />
              ))}
              {playing === sound.name && !calm && <b style={{ '--_at': sound.start / scale, '--_to': sound.end / scale, '--_long': sound.end - sound.start } as Place} />}
            </>,
            place,
            sound.name,
          ),
      )}
    </>
  );
}

/** Dalga süstür: süreyi ve düzeyi yanındaki yazı söyler. */
const placeOf = (page: Document, tag: string, className: string) => Object.assign(page.createElement(tag), { className, ariaHidden: 'true' });
