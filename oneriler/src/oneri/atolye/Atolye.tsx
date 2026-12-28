import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRightIcon, BookIcon } from '@ds/icons';
import { kok } from '../duvar/Kitap.tsx';
import { Ikon } from '../duvar/Kesim.tsx';
import { Harita } from './Harita.tsx';
import { Ikonlar } from './Ikonlar.tsx';

/** Kitabın her sayfasında seçim, ilk sayfasında altı araç, Atölye'nin kendisinde dönüş. */
export function Atolye({ sayfa }: { sayfa: Document }) {
  if (sayfa.location.pathname.includes('/storybook/')) return <Donus sayfa={sayfa} />;
  if (!sayfa.querySelector('.ust')) return null;
  return (
    <>
      <Gecis sayfa={sayfa} />
      {sayfa.querySelector('.kapak') && sayfa.getElementById('bolumler') && (
        <>
          <Soz sayfa={sayfa} />
          <Tezgah sayfa={sayfa} />
        </>
      )}
    </>
  );
}

/** Portalın gireceği boş yer. `yerlestir` onu sayfaya koyar, sayfa değişince kalkar. */
function useYer(sayfa: Document, etiket: string, sinif: string, yerlestir: (yer: HTMLElement) => void) {
  const [yer] = useState(() => Object.assign(sayfa.createElement(etiket), { className: sinif }) as HTMLElement);
  useLayoutEffect(() => {
    yerlestir(yer);
    return () => yer.remove();
  }, [yer]);
  return yer;
}

/** "Kitap, Atölye". Bileşen sayfasında öbür sitedeki aynı bileşeni açar: sayfa o adresi zaten taşır. */
function Gecis({ sayfa }: { sayfa: Document }) {
  const [hedef] = useState(() => sayfa.querySelector<HTMLAnchorElement>('main a[href*="storybook/?path="]')?.href ?? `${kok}storybook/`);
  const ust = useYer(sayfa, 'nav', 'on-atolye__gecis yalniz-js', (yer) => sayfa.querySelector('.ust__ara')!.before(yer));
  const menu = useYer(sayfa, 'nav', 'on-atolye__gecis', (yer) => sayfa.querySelector('.menu__ust')?.prepend(yer));
  const secim = (
    <>
      <a href="#" aria-current="true" onClick={(event) => event.preventDefault()}>
        <span>Kitap</span>
      </a>
      <a href={hedef}>
        <span>Atölye</span>
      </a>
    </>
  );
  return (
    <>
      {createPortal(secim, ust)}
      {createPortal(secim, menu)}
    </>
  );
}

/** Geniş ekranda daralan Metin kartı: balon Tofy'nin yanından üstüne çıkar, ikisi de kartın enine göre büyür. Darda kitabın kendi görseli durur. */
function Soz({ sayfa }: { sayfa: Document }) {
  const yer = useYer(sayfa, 'span', 'on-atolye__soz', (span) => sayfa.querySelector('.kartlar a[href$="metin/"]')?.append(span));
  return createPortal(
    <span aria-hidden="true">
      <span className="on-atolye__balon">Ready for Istanbul?</span>
      <img src={`${kok}gorsel/tofy/speak.svg`} alt="" width="512" height="512" loading="lazy" decoding="async" />
    </span>,
    yer,
  );
}

const araclar: { ad: string; soz: string; sayfa: string; parca: string | ReactNode }[] = [
  { ad: 'Ses', soz: 'Oynata basın, damga basılsın.', sayfa: 'temel-ses--belge', parca: 'ses' },
  { ad: 'Markalar', soz: 'Butona basın, marka değişsin.', sayfa: 'temel-markalar--belge', parca: 'marka' },
  { ad: 'Token', soz: 'Renge basın, sıradaki gelsin.', sayfa: 'temel-tokenlar--belge', parca: 'token' },
  { ad: 'Harita', soz: 'Bir ada basın, bağları görün.', sayfa: 'temel-harita--belge', parca: <Harita /> },
  { ad: 'İkon bul', soz: 'İkona basın, adı kopyalansın.', sayfa: 'temel-ikonlar--belge', parca: <Ikonlar /> },
  { ad: 'Koyu mod', soz: 'Çizgiyi sürükleyin.', sayfa: 'temel-koyu-mod--belge', parca: 'koyu' },
];

function Tezgah({ sayfa }: { sayfa: Document }) {
  const yer = useYer(sayfa, 'section', 'bolum', (section) => sayfa.getElementById('bolumler')!.closest('.bolum')!.after(section));
  const [adres] = useState(() => (parca: string) => {
    const url = new URL(location.href);
    url.searchParams.set('parca', parca);
    return url.href;
  });
  return createPortal(
    <>
      <h2 id="kendiniz-deneyin">
        Kendiniz deneyin
        <a className="capa" href="#kendiniz-deneyin" aria-label="Kendiniz deneyin bölümüne bağlantı">
          #
        </a>
      </h2>
      <ul className="on-atolye__tezgah">
        {araclar.map(({ ad, soz, sayfa: belge, parca }) => (
          <li key={ad} className="on-atolye__kart">
            <h3>
              <a href={`${kok}storybook/?path=/docs/${belge}`}>
                {ad}
                <Ikon ikon={ArrowRightIcon} />
              </a>
            </h3>
            <p>{soz}</p>
            <div className="on-atolye__sahne">{typeof parca === 'string' ? <iframe src={adres(parca)} title={`${ad}: ${soz}`} loading="lazy" /> : parca}</div>
          </li>
        ))}
      </ul>
    </>,
    yer,
  );
}

/** Storybook'taki karşılığı: araç çubuğunun ilk düğmesi. Oradaki sayfaların "Kitapta aç" bağı da bu çerçevede açılır. */
function Donus({ sayfa }: { sayfa: Document }) {
  const [cubuk, setCubuk] = useState<{ yer: HTMLElement; sinif: string }>();
  useEffect(() => {
    const view = sayfa.defaultView!;
    const bagla = () => {
      const onizleme = sayfa.querySelector<HTMLIFrameElement>('#storybook-preview-iframe');
      const ic = onizleme?.contentDocument;
      if (ic && !ic.documentElement.dataset.atolye) {
        ic.documentElement.dataset.atolye = '';
        ic.addEventListener(
          'click',
          (event) => {
            const link = (event.target as Element).closest?.<HTMLAnchorElement>('a[target="_top"]');
            if (!link || !link.href.startsWith(kok)) return;
            event.preventDefault();
            view.location.href = link.href;
          },
          true,
        );
      }
      const dugme = [...sayfa.querySelectorAll('.sb-bar button')].find((one) => one.getBoundingClientRect().width > 40);
      const bar = dugme?.parentElement;
      if (!bar || sayfa.querySelector('.on-atolye__donus')) return;
      const yer = Object.assign(sayfa.createElement('span'), { className: 'on-atolye__donus' });
      bar.prepend(yer);
      setCubuk({ yer, sinif: dugme!.className });
    };
    bagla();
    const timer = view.setInterval(bagla, 400);
    return () => {
      view.clearInterval(timer);
      sayfa.querySelector('.on-atolye__donus')?.remove();
    };
  }, [sayfa]);
  if (!cubuk) return null;
  return createPortal(
    <a
      className={cubuk.sinif}
      href={kok}
      onClick={(event) => {
        event.preventDefault();
        const bilesen = new URLSearchParams(sayfa.location.search).get('path')?.match(/\/docs\/([\w-]+)--/)?.[1];
        const adres = bilesen && !bilesen.startsWith('temel-') ? `${kok}bilesenler/${bilesen}/` : kok;
        fetch(adres).then(
          (answer) => (sayfa.defaultView!.location.href = answer.ok ? adres : kok),
          () => (sayfa.defaultView!.location.href = kok),
        );
      }}
    >
      <Ikon ikon={BookIcon} /> Kitap
    </a>,
    cubuk.yer,
  );
}
