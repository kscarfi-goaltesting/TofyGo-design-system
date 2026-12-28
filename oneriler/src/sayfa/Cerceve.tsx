import { useEffect, useImperativeHandle, useRef, useState, type CSSProperties, type ReactNode, type Ref } from 'react';

export type Boy = 'telefon' | 'tablet' | 'masaustu';
export type Tema = 'light' | 'dark';
const boylar = { telefon: { width: 390, height: 844 }, tablet: { width: 820, height: 1180 }, masaustu: { width: 1280, height: 800 } } as const;

/** Çerçeve ancak ekrana yaklaşınca yüklenir, uzaklaşınca bırakılır; uzun sayfa telefonu yormaz. */
function useNear<T extends Element>() {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    // Hızlı kaydırmada haberler birikir: yalnızca sonuncusu bugünü söyler.
    const observer = new IntersectionObserver((entries) => setNear(entries.at(-1)!.isIntersecting), { rootMargin: '600px' });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return [ref, near] as const;
}

const adres = (id: string, tema: Tema, ses: boolean, hal?: 'once' | 'sonra', kitle?: 'adult') => `./ekran.html?o=${id}&tema=${tema}&ses=${ses ? 1 : 0}${hal ? `&hal=${hal}` : ''}${kitle ? `&kitle=${kitle}` : ''}`;

/** Gerçek ekranı kendi boyunda kurar, yerine sığacak kadar küçültür. */
function Ekran({ src, title, boy, className, style, ref }: { src: string; title: string; boy: Boy; className?: string; style?: CSSProperties; ref?: Ref<HTMLIFrameElement> }) {
  const { width, height } = boylar[boy];
  return <iframe ref={ref} className={`cerceve__ekran ${className ?? ''}`} src={src} title={title} style={{ ...style, inlineSize: width, blockSize: height }} />;
}

/** `ustte`: çerçevenin üstünde duran yazı. Ekranın içine konmaz, başlığın ilk harflerini örterdi. */
function Kutu({ boy, ustte, children }: { boy: Boy; ustte?: ReactNode; children: (near: boolean) => ReactNode }) {
  const [ref, near] = useNear<HTMLDivElement>();
  const { width, height } = boylar[boy];
  const [olcek, setOlcek] = useState(1);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setOlcek(entry!.contentRect.width / width));
    observer.observe(ref.current!.firstElementChild!);
    return () => observer.disconnect();
  }, [ref, width]);
  return (
    <div ref={ref} className="cerceve" data-boy={boy} style={{ '--g': width, '--y': height, '--s': olcek } as CSSProperties}>
      <div className="cerceve__ic">
        {/* Ekranın altında durur, ekran çizilince kapanır. */}
        <p className="cerceve__bekle" aria-hidden="true">
          Ekran yükleniyor
        </p>
        {children(near)}
      </div>
      {ustte}
    </div>
  );
}

export function Canli({ id, ad, boy, tema, ses, tur }: { id: string; ad: string; boy: Boy; tema: Tema; ses: boolean; tur: number }) {
  return <Kutu boy={boy}>{(near) => near && <Ekran key={`${tur}|${tema}|${ses}|${boy}`} src={adres(id, tema, ses)} title={`${ad}, çalışan deneme`} boy={boy} />}</Kutu>;
}

/** İki canlı ekran üst üste durur. Tutamak kaydıkça üstteki açılır; ikisine de dokunulabilir. */
export function Karsilastir({ id, ad, boy, tema, kitle, kes = 50, ref }: { id: string; ad: string; boy: Boy; tema: Tema; kitle?: 'adult' | undefined; kes?: number | undefined; ref?: Ref<{ oynat: () => void }> }) {
  const [cut, setCut] = useState(kes);
  // Boy değişince fark başka yere düşer: tutamak o boyun başlangıcına döner.
  const [size, setSize] = useState(boy);
  if (size !== boy) {
    setSize(boy);
    setCut(kes);
  }
  const [once, sonra] = [useRef<HTMLIFrameElement>(null), useRef<HTMLIFrameElement>(null)];
  useImperativeHandle(ref, () => ({ oynat: () => [once, sonra].forEach((frame) => frame.current?.contentWindow?.postMessage('oyna', location.origin)) }), []);
  return (
    <Kutu
      boy={boy}
      ustte={
        <div className="cerceve__adlar" aria-hidden="true">
          <span style={{ opacity: cut > 16 ? 1 : 0 }}>Bugün</span>
          <span style={{ opacity: cut < 84 ? 1 : 0 }}>Öneri</span>
        </div>
      }
    >
      {(near) => (
        <>
          {near && <Ekran ref={once} src={adres(id, tema, false, 'once', kitle)} title={`${ad}, bugün`} boy={boy} />}
          {near && <Ekran ref={sonra} src={adres(id, tema, false, 'sonra', kitle)} title={`${ad}, öneri`} boy={boy} className="cerceve__ust" style={{ clipPath: `inset(0 0 0 ${cut}%)` }} />}
          <span className="cerceve__cizgi" style={{ insetInlineStart: `${cut}%` }} aria-hidden="true" />
          <input className="cerceve__kaydir" type="range" min="0" max="100" value={cut} aria-label={`${ad}: bugün ile öneri arasında kaydır`} aria-valuetext={`Yüzde ${cut} bugün`} onChange={(event) => setCut(Number(event.target.value))} />
        </>
      )}
    </Kutu>
  );
}
