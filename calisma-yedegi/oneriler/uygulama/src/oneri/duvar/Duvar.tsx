import { useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { DashboardIcon, ListIcon, SearchIcon } from '@ds/icons';
import type { Index } from '@belge/../../kitap/src/ara.ts';
import { bilesenler, flat, indir, yakin } from './dizin.ts';
import { gruplar, type Kapak } from './kapaklar.ts';
import { Ikon, Kesim } from './Kesim.tsx';

const kitleler = [
  { ad: 'Hepsi', kitle: '' },
  { ad: 'Çocuk', kitle: 'Çocuk' },
  { ad: 'Yetişkin', kitle: 'Yetişkin' },
];
const kapaklar = new Map<string, Kapak>(gruplar.flatMap(([, , all]) => all.map((kapak) => [kapak[0], kapak] as const)));

/** Bugünkü tablonun satırları: ad, cümle ve kitle sayfadan okunur, burada yinelenmez. */
const read = (page: Document) =>
  [...page.querySelectorAll<HTMLTableRowElement>('.tablo tbody tr')].map((line) => {
    const link = line.querySelector('a')!;
    return { line, id: link.pathname.split('/').at(-2)!, href: link.href, ad: link.textContent, soz: line.cells[1]!.textContent, kitle: line.cells[2]!.textContent };
  });
type Row = ReturnType<typeof read>[number];

/** Birleşik ad büyük harften bölünür, kitaptaki gibi. */
const split = (name: string) => name.split(/(?=[A-Z])/).flatMap((part, at): ReactNode[] => (at ? [<wbr key={at} />, part] : [part]));

function Kart({ row }: { row: Row }) {
  const kapak = kapaklar.get(row.id);
  return (
    <li>
      <a className="kart on-duvar__kart" href={row.href}>
        {kapak ? (
          <Kesim kapak={kapak} className="kart__resim on-duvar__resim" />
        ) : (
          <span className="kart__resim on-duvar__resim">
            <svg className="pati" viewBox="0 0 480 384" aria-hidden="true">
              <use href="#pati" />
            </svg>
          </span>
        )}
        <strong className="on-duvar__ad">{split(row.ad)}</strong>
      </a>
    </li>
  );
}

function Grup({ ad, rows }: { ad: string; rows: Row[] }) {
  return (
    <section className="on-duvar__grup">
      <h2 className="on-duvar__baslik">
        {ad} <span>{rows.length}</span>
      </h2>
      <ul className="on-duvar__izgara">
        {rows.map((row) => (
          <Kart key={row.id} row={row} />
        ))}
      </ul>
    </section>
  );
}

export function Duvar({ sayfa }: { sayfa: Document }) {
  const [rows] = useState(() => read(sayfa));
  const [host] = useState(() => Object.assign(sayfa.createElement('div'), { className: 'on-duvar' }));
  const [kitle, setKitle] = useState('');
  const [soz, setSoz] = useState('');
  const [liste, setListe] = useState(false);
  const [index, setIndex] = useState<Index>();
  const top = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const word = soz.trim();

  // Duvar, giriş cümlesinin altına girer. On üç büyük kart kalkar, bugünkü tablo “Liste” olur.
  useLayoutEffect(() => {
    const body = sayfa.querySelector<HTMLElement>('.govde')!;
    body.querySelector('p')!.after(host);
    return () => host.remove();
  }, [sayfa, host]);
  useLayoutEffect(() => {
    sayfa.querySelector<HTMLElement>('.govde')!.dataset.duvar = liste ? 'liste' : 'duvar';
  }, [sayfa, liste]);

  /** Aranan sözün sırası: önce kitabın dizini, sonra adında geçenler. Dizin inene kadar duvar olduğu gibi durur. */
  const order = useMemo(() => {
    if (!word || !index) return undefined;
    const named = rows.filter(({ ad }) => flat(ad).includes(flat(word))).map(({ id }) => id);
    return [...new Set([...bilesenler(index, word), ...named])];
  }, [index, rows, word]);
  const everyone = useMemo(() => (order ? order.flatMap((id) => rows.find((row) => row.id === id) ?? []) : rows), [order, rows]);
  const shown = useMemo(() => everyone.filter((row) => row.kitle.includes(kitle)), [everyone, kitle]);
  useLayoutEffect(() => {
    const ids = new Set(shown.map(({ id }) => id));
    for (const { id, line } of rows) line.hidden = !ids.has(id);
  }, [rows, shown]);

  // Süzünce duvar 150 ms’de yenilenir; kart uçmaz. Okuyan aşağıdaysa sonuçların başına döner.
  const key = shown.map(({ id }) => id).join();
  const [turn, setTurn] = useState({ key, count: 0 });
  if (turn.key !== key) setTurn({ key, count: turn.count + 1 });
  useEffect(() => {
    if (!turn.count) return;
    // Kısalan duvar satırı yukarı iter; bu yüzden satırın o anki yeri değil, yapıştığı yer okunur.
    const view = sayfa.defaultView!;
    const edge = (Number.parseFloat(view.getComputedStyle(bar.current!).insetBlockStart) || 0) + bar.current!.offsetHeight;
    const start = top.current!.getBoundingClientRect().top;
    if (start < edge) view.scrollBy({ top: start - edge, behavior: 'instant' });
  }, [sayfa, turn]);

  // Dar ekranda alan odağı bırakınca satır yukarı kayar. Basılan buton parmağın altından kaçmasın diye odak tıktan sonra bırakılır.
  const hold = (event: MouseEvent) => event.preventDefault();
  const pick = (choose: () => void) => () => {
    choose();
    field.current!.blur();
  };

  const groups = order
    ? shown.length > 0 && [<Grup key="arama" ad={`“${word}”`} rows={shown} />]
    : gruplar.map(([id, ad, all]) => {
        const own = all.flatMap(([slug]) => shown.find((row) => row.id === slug) ?? []);
        return own.length > 0 && <Grup key={id} ad={ad} rows={own} />;
      });
  const rest = order ? [] : shown.filter(({ id }) => !kapaklar.has(id));
  const near = index && word && !everyone.length ? yakin(index, word).flatMap((id) => rows.find((row) => row.id === id) ?? []) : [];

  return createPortal(
    <>
      <div ref={bar} className="on-duvar__ust">
        <div className="suzgec on-duvar__ara">
          <Ikon ikon={SearchIcon} />
          <input ref={field} type="search" aria-label="Bileşen ara" placeholder="Bileşen ara" autoComplete="off" spellCheck={false} value={soz} onFocus={() => void indir().then(setIndex, () => setIndex({ rows: [], tokens: [] }))} onChange={(event) => setSoz(event.target.value)} />
        </div>
        <div className="sekme__liste on-duvar__kitle" role="group" aria-label="Kimin ekranında" onMouseDown={hold}>
          {kitleler.map((choice) => (
            <button key={choice.ad} type="button" aria-pressed={kitle === choice.kitle} onClick={pick(() => setKitle(choice.kitle))}>
              {choice.ad}
              {choice.kitle && <span className="on-duvar__uzun"> ekranı</span>}
              <span className="on-duvar__sayi"> {everyone.filter((row) => row.kitle.includes(choice.kitle)).length}</span>
            </button>
          ))}
        </div>
        <button type="button" className="dugme on-duvar__gorunum" onMouseDown={hold} onClick={pick(() => setListe(!liste))}>
          <Ikon ikon={liste ? DashboardIcon : ListIcon} />
          <span>{liste ? 'Duvar' : 'Liste'}</span>
        </button>
      </div>
      <div ref={top} className="on-duvar__duvar" data-tur={turn.count % 2}>
        {!liste && groups}
        {!liste && rest.length > 0 && <Grup ad="Öteki" rows={rest} />}
        {!shown.length && (
          <div className="on-duvar__bos">
            <p>
              {everyone.length ? `“${word}” ${kitle.toLowerCase()} ekranında yok, öteki ekranda var.` : `“${word}” ile eşleşen bileşen yok.`}
              {near.length > 0 && ' Bunu mu aradınız?'}
            </p>
            {everyone.length > 0 && (
              <button type="button" className="dugme" onClick={() => setKitle('')}>
                Hepsinde göster
              </button>
            )}
            {near.length > 0 && (
              <ul className="on-duvar__izgara">
                {near.map((row) => (
                  <Kart key={row.id} row={row} />
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
      <p className="gizli" role="status">
        {turn.count > 0 && (near.length ? `Eşleşen yok. Bunu mu aradınız: ${near.map(({ ad }) => ad).join(', ')}` : `${shown.length} bileşen`)}
      </p>
    </>,
    host,
  );
}
