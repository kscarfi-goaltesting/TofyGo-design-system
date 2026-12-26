import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { Settings } from '@ekranlar/Settings/Settings.tsx';
import meta from '@ekranlar/Settings/Settings.stories.tsx';
import { Settings as Sayili } from './silme/Settings.tsx';
import './silme.css';

/** İki ekran sayfada çerçeve içinde durur: kendiliğinden açılan pencere, sayfada gezen kişinin odağını çalmaz. Çerçeveye dokununca odak yine işler. */
if (window !== parent) {
  const { focus } = HTMLElement.prototype;
  HTMLElement.prototype.focus = function (options) {
    if (document.hasFocus()) focus.call(this, options);
  };
}

/** Karşılaştırma silme penceresi açık başlar: gerçek butona basılır. "Keep the map" onu kapatır, altındaki kart görünür. */
function Acik({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const page = document.documentElement;
    // Başlangıçta pencere zaten açıktır: gelişi oynamaz. Telefonda sayfa haritanın kartına inmiştir.
    page.classList.add('on-silme-start');
    scrollTo(0, page.scrollHeight);
    const open = [...root.current!.querySelectorAll('button')].find(({ textContent }) => textContent === 'Delete the map');
    // Önce odak alır: pencere kapanınca odak, elle açılmış gibi butona döner.
    open?.focus({ preventScroll: true });
    open?.click();
    // Onu klavye değil betik açtı: odak halkası ilk tuşa kadar çizilmez.
    const ring = () => page.classList.remove('on-silme-quiet');
    page.classList.add('on-silme-quiet');
    addEventListener('keydown', ring, { once: true, capture: true });
    const timer = setTimeout(() => page.classList.remove('on-silme-start'), 200);
    return () => {
      clearTimeout(timer);
      removeEventListener('keydown', ring, true);
    };
  }, []);
  return (
    <div ref={root} style={{ display: 'contents' }}>
      {children}
    </div>
  );
}

export const Once = () => (
  <Acik>
    <Settings {...meta.args} />
  </Acik>
);
/** Sayılar örnektir: üç damga pasaport ekranının örnek verisiyle aynıdır. */
export const Sonra = () => (
  <Acik>
    <Sayili {...meta.args} map={{ stamps: 3, words: 48, reports: 6 }} />
  </Acik>
);
