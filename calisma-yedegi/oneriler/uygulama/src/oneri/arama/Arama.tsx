import { Fragment, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircleIcon, CopyIcon } from '@ds/icons';
import type { Index } from '@belge/../../kitap/src/ara.ts';
import { indir } from '../duvar/dizin.ts';
import { Ikon, Kesim } from '../duvar/Kesim.tsx';
import { ese, kok, useEsten } from '../duvar/Kitap.tsx';
import { ikonlu, satirlar, type Satir } from './satirlar.ts';

const denemeler = ['toast', 'modal', '#8350da'];

/** Pencere sayfayla birlikte açık gelir. O an `inert` olduğu için odak okuyanda kalır: öneri sayfası zıplamaz, telefonda klavye çıkmaz. */
function ac(sayfa: Document): void {
  const dialog = sayfa.querySelector<HTMLDialogElement>('.ara')!;
  dialog.inert = true;
  dialog.showModal();
  dialog.inert = false;
}
/** Yalnızca ilk sayfada açık gelir; sonuca basıp gidilen sayfada kapalıdır. */
let acildi: Document | undefined;
function ilkAcilis(sayfa: Document): void {
  if (acildi && acildi !== sayfa) return;
  acildi = sayfa;
  ac(sayfa);
}

/** Bugünkü pencere, kendi betiğiyle. Yalnızca açılır ve öneriyle aynı söz yazılır. */
export function Bugun({ sayfa }: { sayfa: Document }) {
  const write = (word: string) => {
    const field = sayfa.querySelector<HTMLInputElement>('.ara input')!;
    if (field.value === word) return;
    field.value = word;
    field.dispatchEvent(new Event('input'));
  };
  useEffect(() => {
    const field = sayfa.querySelector<HTMLInputElement>('.ara input')!;
    const tell = (event: Event) => event.isTrusted && ese({ soz: field.value });
    field.addEventListener('input', tell);
    ilkAcilis(sayfa);
    if (sayfa.querySelector<HTMLDialogElement>('.ara')!.open) write(denemeler[0]!);
    return () => field.removeEventListener('input', tell);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sayfa bir kez açılır
  }, [sayfa]);
  useEsten(({ soz }) => typeof soz === 'string' && write(soz));
  return null;
}

/** Sonucun kendisi: bileşenin görüntüsü, rengin iki temadaki hâli, ölçü, ikon, ekran. Rehberde bölümün patisi. */
function Onizleme({ row }: { row: Satir }) {
  if (row.kapak) return <Kesim kapak={row.kapak} className="on-arama__resim" />;
  if (row.tur === 'Rehber' || row.tur === 'Bileşen' || row.tur === 'Ekran')
    return (
      <span className="on-arama__resim on-arama__iz">
        <svg className="pati" data-ton={row.tone === 'street-light' ? 'sun' : row.tone} data-theme="light" viewBox="0 0 480 384" aria-hidden="true">
          <use href="#pati" />
        </svg>
      </span>
    );
  return (
    <span className="on-arama__resim" data-tur={row.tur} aria-hidden="true">
      {row.renkler?.map((renk) => <span key={renk} style={{ backgroundColor: renk }} />)}
      {row.ikon && <Ikon ikon={row.ikon} />}
      {row.deger}
    </span>
  );
}

/** Token adı dar satırda noktadan kırılır, sözün ortasından değil. */
const noktadan = (text: string) => text.split(/(?<=\.)/).map((part, at) => (part.endsWith('.') ? [part, <wbr key={at} />] : part));

function Sonuc({ row, start, chosen, base, onCopy, copied }: { row: Satir; start: number; chosen: number; base: string; onCopy: (code: string) => void; copied: boolean }) {
  const option = (at: number) => ({ id: `${base}${start + at}`, role: 'option', 'aria-selected': start + at === chosen, tabIndex: -1 }) as const;
  return (
    <li role="presentation" className="on-arama__satir" data-kod={row.kod ? '' : undefined}>
      <a {...option(0)} className="on-arama__sonuc" href={kok + (row.slug || './')}>
        <Onizleme row={row} />
        <span className="on-arama__yazi">
          <strong>{row.ad.map((part, at) => (at % 2 ? <mark key={at}>{noktadan(part)}</mark> : <Fragment key={at}>{noktadan(part)}</Fragment>))}</strong>
          {row.renkler && <span className="on-arama__kodlar">{row.renkler.join(', koyu ')}</span>}
          <span>
            {row.sayi && <span className="on-arama__sayi">{`${row.sayi}. `}</span>}
            {row.soz}
          </span>
        </span>
        <span className="on-arama__rozet">{row.tur}</span>
      </a>
      {row.kod && (
        <button {...option(1)} type="button" className="dugme on-arama__kopya" onClick={() => onCopy(row.kod!)} aria-label={`${row.ad.join('')}, kopyala`}>
          <Ikon ikon={copied ? CheckCircleIcon : CopyIcon} />
          <span>{copied ? 'Kopyalandı' : 'Kopyala'}</span>
        </button>
      )}
      {row.ekler.length > 0 && (
        <div className="on-arama__ekler">
          {row.ekler.map((ek, at) => (
            <a key={ek.slug} {...option(1 + at)} className="dugme" href={kok + ek.slug} aria-label={`${row.ad.join('')}, ${ek.yer}`}>
              {ek.yer}
            </a>
          ))}
        </div>
      )}
    </li>
  );
}

export function Arama({ sayfa }: { sayfa: Document }) {
  const [soz, setSoz] = useState(acildi ? '' : denemeler[0]!);
  const [index, setIndex] = useState<Index>();
  const [failed, setFailed] = useState(false);
  const [chosen, setChosen] = useState(0);
  const [copied, setCopied] = useState('');
  const [hosts] = useState(() => ({ field: sayfa.createElement('span'), list: sayfa.createElement('div') }));
  const list = useRef<HTMLUListElement>(null);
  const base = `on-arama-${useId()}-`;
  const native = sayfa.documentElement.dataset.platform === 'react-native';

  // Kitabın alanı ve listesi yerini bunlara bırakır. Pencereyi açan buton ve `/` tuşu kitabındır.
  useLayoutEffect(() => {
    const dialog = sayfa.querySelector<HTMLDialogElement>('.ara')!;
    hosts.field.className = hosts.list.className = 'on-arama__yer';
    dialog.querySelector('.ara__ust > input')?.replaceWith(hosts.field);
    dialog.querySelectorAll(':scope > .ara__soz, :scope > .ara__sonuc').forEach((old) => old.remove());
    dialog.append(hosts.list);
    const load = () => indir().then((next) => setIndex(ikonlu(next)), () => setFailed(true));
    const opened = new MutationObserver(() => dialog.open && void load());
    opened.observe(dialog, { attributeFilter: ['open'] });
    ilkAcilis(sayfa);
    return () => opened.disconnect();
  }, [sayfa, hosts]);

  const write = (word: string) => {
    setSoz(word);
    setChosen(0);
    ese({ soz: word });
  };
  useEsten(({ soz: word }) => {
    if (typeof word !== 'string') return;
    setSoz(word);
    setChosen(0);
  });

  const { not, satirlar: rows } = useMemo(() => (index ? satirlar(index, soz, native) : { not: '', satirlar: [] }), [index, soz, native]);
  /** Her satırın ilk seçeneğinin sırası. Oklar satırın içindeki bağlantı ve butonlara da uğrar. */
  const starts = useMemo(() => rows.map((_, at) => rows.slice(0, at).reduce((sum, row) => sum + 1 + (row.kod ? 1 : 0) + row.ekler.length, 0)), [rows]);

  const option = (at: number) => list.current?.querySelector<HTMLElement>(`[id="${base}${at}"]`);
  function key(event: KeyboardEvent): void {
    const count = list.current?.querySelectorAll('[role=option]').length ?? 0;
    if (event.key === 'Enter') {
      event.preventDefault();
      option(chosen)?.click();
    } else if (count && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      const next = (chosen + (event.key === 'ArrowDown' ? 1 : -1) + count) % count;
      setChosen(next);
      option(next)?.scrollIntoView({ block: 'nearest' });
    }
  }
  const copy = (code: string) =>
    void sayfa.defaultView!.navigator.clipboard.writeText(code).then(() => {
      setCopied(code);
      setTimeout(() => setCopied(''), 2000);
    });

  return (
    <>
      {createPortal(
        <input
          type="search"
          role="combobox"
          aria-expanded={rows.length > 0}
          aria-controls={`${base}liste`}
          aria-activedescendant={rows.length ? `${base}${chosen}` : undefined}
          aria-autocomplete="list"
          aria-label="Kitapta ara"
          placeholder="Bileşen, renk, kural…"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="go"
          value={soz}
          onFocus={(event) => event.target.select()}
          onChange={(event) => write(event.target.value)}
          onKeyDown={key}
        />,
        hosts.field,
      )}
      {createPortal(
        <>
          <div className="on-arama__dene" role="group" aria-label="Denemek için hazır sözler">
            <span aria-hidden="true">Deneyin</span>
            {denemeler.map((word) => (
              <button key={word} type="button" className="dugme" aria-pressed={soz === word} onClick={() => write(word)}>
                {word}
              </button>
            ))}
          </div>
          <p className="ara__soz" role="status">
            {failed && 'Arama listesi inmedi. Bağlantınızı yoklayıp yeniden yazın.'}
            {not}
            {copied && <span className="gizli">{copied} kopyalandı</span>}
          </p>
          <ul ref={list} className="ara__sonuc on-arama__liste" id={`${base}liste`} role="listbox" aria-label="Sonuçlar" onClick={(event) => (event.target as Element).closest('a') && sayfa.querySelector<HTMLDialogElement>('.ara')!.close()}>
            {rows.map((row, at) => (
              <Sonuc key={row.ad.join('')} row={row} start={starts[at]!} chosen={chosen} base={base} onCopy={copy} copied={copied !== '' && copied === row.kod} />
            ))}
          </ul>
        </>,
        hosts.list,
      )}
    </>
  );
}
