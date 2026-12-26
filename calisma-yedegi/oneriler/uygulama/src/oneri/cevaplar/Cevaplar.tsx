import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useOyna } from '../../ortak/oyna.ts';
import { cevaplar, type Cevap } from './veri.ts';

const ilk: Cevap = 'popover';

/** "Hangisini seçmeli" bölümü: durumlar, seçilen cevabın çalıştığı ekran ve altında kapalı duran bugünkü tablo. */
export function Cevaplar({ sayfa }: { sayfa: Document }) {
  const [yer] = useState(() => Object.assign(sayfa.createElement('div'), { className: 'on-cevaplar' }));
  const [secili, setSecili] = useState(ilk);
  const ekran = useRef<HTMLIFrameElement>(null);
  const saatler = useRef<number[]>([]);
  const [adres] = useState(() => {
    const url = new URL(location.href);
    url.searchParams.set('parca', 'sahne');
    return url.href;
  });

  // Tablo sayfadan silinmez: kendi cümlesiyle birlikte kapalı bir satıra iner.
  useLayoutEffect(() => {
    const baslik = sayfa.getElementById('hangisini-secmeli')!;
    const bugun = [...baslik.parentElement!.children].filter((one) => one !== baslik);
    const hepsi = sayfa.createElement('details');
    hepsi.append(Object.assign(sayfa.createElement('summary'), { textContent: 'Bütün durumlar' }), ...bugun);
    baslik.after(yer, hepsi);
    return () => {
      baslik.after(...bugun);
      yer.remove();
      hepsi.remove();
    };
  }, [sayfa, yer]);

  const ac = (cevap: Cevap | null) => ekran.current!.contentWindow!.postMessage({ cevap }, location.origin);
  const goster = (cevap: Cevap) => {
    setSecili(cevap);
    ac(cevap);
  };
  const dur = () => saatler.current.splice(0).forEach(clearTimeout);
  const bas = (cevap: Cevap) => {
    dur();
    goster(cevap);
  };
  useEffect(() => {
    const dinle = ({ data, origin, source }: MessageEvent) => origin === location.origin && source === ekran.current?.contentWindow && data?.sahne === 'hazir' && goster(ilk);
    // Çerçevenin sayfası haberi kendi üstündeki pencereye, kitabın sayfasına söyler.
    const kitap = sayfa.defaultView!;
    kitap.addEventListener('message', dinle);
    return () => {
      kitap.removeEventListener('message', dinle);
      dur();
    };
  }, [sayfa]);

  useOyna(() => {
    dur();
    ac(null);
    const sira: Cevap[] = ['toast', 'dialog', 'alert-dialog', ilk];
    sira.forEach((cevap, at) => saatler.current.push(window.setTimeout(() => goster(cevap), 400 + at * 1700)));
  });

  const { ad, neden } = cevaplar.find(({ id }) => id === secili)!;
  return createPortal(
    <>
      <p>Durumu seçin, cevabı ekranda görün.</p>
      <ul className="on-cevaplar__durumlar">
        {cevaplar.map(({ id, durum }) => (
          <li key={id}>
            <button type="button" aria-pressed={id === secili} onClick={() => bas(id)}>
              {durum}
            </button>
          </li>
        ))}
      </ul>
      <div className="on-cevaplar__sahne">
        <div className="on-cevaplar__cevap">
          <a className="dugme" href={`../${secili}/`} aria-label={`Sayfasını aç: ${ad}`}>
            Sayfasını aç
          </a>
          <p aria-live="polite">
            <strong>{ad}</strong> {neden}
          </p>
        </div>
        <iframe ref={ekran} src={adres} title={`Sınıf listesi ekranı, ${ad} açık`} />
      </div>
    </>,
    yer,
  );
}
