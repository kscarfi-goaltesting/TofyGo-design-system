import { useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import { CheckIcon, NotYetIcon, PlayIcon } from '@ds/icons';
import { createPlayer } from '@ds/player';
import { AnswerOption, AppProvider, Badge, Button, IconButton, Stamp } from '@ds/react';
import { useSayfaninTemasi } from '../duvar/tema.ts';
import { zincir } from './veri.ts';
import './parca.css';

/** Kartın içindeki çalışan parça. Kitap React kullanmaz; parça bu yüzden kendi küçük çerçevesindedir. */
export function Parca({ ad }: { ad: string }) {
  const tema = useSayfaninTemasi();
  const parca = parcalar[ad]?.();
  return (
    <AppProvider theme={tema} audience="child">
      <main className="on-atolye__parca" data-parca={ad}>
        {parca}
      </main>
    </AppProvider>
  );
}

const parcalar: Record<string, () => ReactNode> = { ses: () => <Ses />, marka: () => <Marka />, token: () => <Token />, koyu: () => <Koyu /> };

/** Telefondaki kartta sahne 150 px kadardır: parçaların küçük boyu gelir. Sınır `parca.css` ile aynıdır, yazı büyüyünce o da büyür. */
const darlik = matchMedia('(width < 15rem)');
const useDar = () =>
  useSyncExternalStore(
    (haber) => {
      darlik.addEventListener('change', haber);
      return () => darlik.removeEventListener('change', haber);
    },
    () => darlik.matches,
  );

/** Stüdyonun tek anı. Ses ve titreşim yalnızca bu kartın oynatıcısındandır, ilk basışta açılır ve iner. */
function Ses() {
  const [player] = useState(() => createPlayer());
  const [basis, setBasis] = useState(0);
  const dar = useDar();
  const bas = async () => {
    player.settings.set({ effects: true, haptics: true });
    await player.load('stamp');
    setBasis((once) => once + 1);
  };
  return (
    <AppProvider player={player}>
      <div className="on-atolye__ses">
        <IconButton icon={PlayIcon} label="Damganın sesini oynat" variant="primary" size="xl" onPress={() => void bas()} />
        <span className="on-atolye__damga">
          <Stamp key={basis} city="istanbul" size={dar ? 'md' : 'lg'} animated={basis > 0} decorative />
        </span>
      </div>
    </AppProvider>
  );
}

const tokenlar = import.meta.glob<string>('@cizim/../../{kerte,pirpir}/dist/tokens/tokens.css', { query: '?inline', import: 'default' });
const yazilar = import.meta.glob('@cizim/../../{kerte,pirpir}/dist/art/assets/font/fonts.css');
const bul = <T,>(all: Record<string, T>, id: string) => Object.entries(all).find(([yol]) => yol.includes(`/${id}/`))?.[1];
const markalar = [
  { id: 'tofygo', ad: 'TofyGo', soz: 'Bu kitabın markası' },
  { id: 'kerte', ad: 'Kerte', soz: 'Deneme markası' },
  { id: 'pirpir', ad: 'Pırpır', soz: 'Deneme markası' },
].filter(({ id }) => id === 'tofygo' || bul(tokenlar, id));

/** Bileşen aynı kalır, altındaki token dosyası değişir. Markanın dosyası basılınca iner. */
function Marka() {
  const [at, setAt] = useState(0);
  const { id, ad, soz } = markalar[at]!;
  const dar = useDar();
  const stil = useRef<HTMLStyleElement | null>(null);
  const degistir = async () => {
    const sira = (at + 1) % markalar.length;
    const yeni = markalar[sira]!.id;
    const [css] = await Promise.all([bul(tokenlar, yeni)?.() ?? '', bul(yazilar, yeni)?.()]);
    stil.current!.textContent = css;
    // Yazı inmeden buton değişirse harfler sonradan oynar.
    await document.fonts.ready;
    setAt(sira);
  };
  useLayoutEffect(() => {
    const style = document.createElement('style');
    document.head.append(style);
    stil.current = style;
    return () => style.remove();
  }, []);
  return (
    <div className="on-atolye__marka" data-marka={id}>
      <Button size={dar ? 'md' : 'lg'} onPress={() => void degistir()}>
        Next
      </Button>
      <p aria-live="polite">
        <strong>{ad}</strong>
        <span>{soz}</span>
      </p>
    </div>
  );
}

/** Rengin değeri ekrandaki token'dan okunur, listeden değil: tema değişince o da değişir. */
function Token() {
  const [at, setAt] = useState(0);
  const { token, bilesen, sayi } = zincir[at]!;
  const renk = useRef<HTMLSpanElement>(null);
  const [deger, setDeger] = useState('');
  const css = `--ds-${token.replaceAll('.', '-')}`;
  const tema = useSayfaninTemasi();
  const dar = useDar();
  useLayoutEffect(() => setDeger(getComputedStyle(renk.current!).getPropertyValue(css).trim()), [css, tema]);
  const icon = token.includes('not-yet') ? NotYetIcon : CheckIcon;
  const sirada = () => setAt((once) => (once + 1) % zincir.length);
  const ilk = useRef<HTMLButtonElement>(null);
  /** “Next” basılınca yerini rozete bırakır: odak boşa düşmesin diye renge geçer. */
  const next = () => {
    ilk.current!.focus();
    sirada();
  };
  return (
    <div className="on-atolye__token">
      <ol>
        <li>
          <button ref={ilk} type="button" aria-label={`${deger}. Sıradaki renge geç`} onClick={sirada}>
            <span ref={renk} style={{ backgroundColor: `var(${css})` }} />
            <code>{deger}</code>
          </button>
        </li>
        <li>
          <code>
            {token.split('.').map((parca, sira) => (
              <span key={sira}>
                {sira > 0 && '.'}
                {parca}
                <wbr />
              </span>
            ))}
          </code>
        </li>
        <li>{bilesen === 'Button' ? <Button size={dar ? 'sm' : 'md'} onPress={next}>Next</Button> : <Badge tone={token.includes('not-yet') ? 'not-yet' : 'correct'} icon={icon}>{token.includes('not-yet') ? 'Not yet' : 'Yes'}</Badge>}</li>
      </ol>
      <p aria-live="polite">{sayi} bileşen bu rengi okur.</p>
    </div>
  );
}

/** Aynı parça iki temada üst üste. Çizgi sürüklenince ikisinin arası değişir. */
function Koyu() {
  const [at, setAt] = useState(50);
  const dar = useDar();
  const oda = (
    <div className="on-atolye__oda">
      {dar ? <Button size="lg">Next</Button> : <AnswerOption layout="grid" size="lg" value="umbrella" label="umbrella" word="umbrella" />}
    </div>
  );
  return (
    <div className="on-atolye__koyu" style={{ '--at': `${at}%` } as CSSProperties}>
      <div inert>
        <AppProvider theme="light">{oda}</AppProvider>
      </div>
      <div className="on-atolye__gece" inert>
        <AppProvider theme="dark">{oda}</AppProvider>
      </div>
      <input type="range" min={0} max={100} value={at} aria-label="Koyu temanın kapladığı alan" onChange={(event) => setAt(Number(event.target.value))} />
      <span className="on-atolye__cizgi" aria-hidden="true" />
    </div>
  );
}
