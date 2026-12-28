import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '@ds/react';
import { ese, kok, useEsten } from '../duvar/Kitap.tsx';
import './storybook.css';

const query = new URLSearchParams(location.search);
const kabukUrl = `${kok}storybook/`;

interface Props {
  /** Belge sayfasının kimliği: `ekranlar-soru--belge`. */
  sayfa: string;
  ad: string;
  /** Storybook'un kendi stilinin üstüne eklenen satırlar. */
  stil?: string;
  /** Canlı sahne yerine konunca çalışır; döndürdüğü parça sahnenin belgesine girer. */
  children?: (sahne: HTMLElement) => ReactNode;
}

/**
 * Storybook'un yayındaki sayfası, kendi adresinden. Canlı sahne içteki önizleme çerçevesindedir; Storybook sayfalar
 * arasında çerçeveyi yenilemez, sahne değişir. Bu yüzden sahneye ara ara yeniden bakılır.
 */
export function Storybook({ sayfa, ad, stil, children }: Props) {
  const kabuk = useRef<HTMLIFrameElement>(null);
  const [bulundu, setBulundu] = useState<boolean>();
  const [sahne, setSahne] = useState<HTMLElement | null>(null);
  const [hazir, setHazir] = useState(false);
  const calm = useReducedMotion();
  const [adres] = useState(() => `${kabukUrl}?path=/docs/${sayfa}&globals=theme:${query.get('tema') ?? 'light'};motion:${calm ? 'reduce' : 'auto'}`);

  // Storybook yanında sunulmuyorsa aynı adresten öneri sayfasının kendisi döner; önce bakılır.
  useEffect(() => {
    let live = true;
    fetch(kabukUrl).then((answer) => answer.text()).then((html) => live && setBulundu(html.includes('sb-manager')), () => live && setBulundu(false));
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    if (!bulundu) return;
    const bak = () => {
      const kabukBelgesi = kabuk.current?.contentDocument;
      const ic = kabukBelgesi?.querySelector<HTMLIFrameElement>('#storybook-preview-iframe')?.contentDocument;
      if (!ic?.body) return;
      if (!ic.documentElement.dataset.oneri) {
        ic.documentElement.dataset.oneri = '';
        if (stil) ic.head.append(Object.assign(ic.createElement('style'), { textContent: stil }));
        // Belgedeki bağlar en dış pencereyi açar. Burada en dış pencere öneri sayfasıdır; onun yerine Storybook gider.
        ic.addEventListener(
          'click',
          (event) => {
            const bag = (event.target as Element).closest?.<HTMLAnchorElement>('a[target="_top"]');
            if (!bag || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
            event.preventDefault();
            kabuk.current!.contentWindow!.location.href = new URL(bag.getAttribute('href')!, kabukUrl).href;
          },
        );
      }
      setSahne(ic.querySelector<HTMLElement>('.doc-screens'));
    };
    bak();
    const timer = setInterval(bak, 150);
    return () => clearInterval(timer);
  }, [bulundu, stil]);

  // Sahne, yapışan bölüm satırının hemen altında açılır. Yazı tipi inince sayfa uzar, yer bir kez daha alınır.
  useEffect(() => {
    if (!sahne) return;
    const belge = sahne.ownerDocument;
    const view = belge.defaultView!;
    let live = true;
    const otur = () => view.scrollTo({ top: basi(sahne), behavior: 'instant' });
    otur();
    void belge.fonts.ready.then(() => {
      if (!live) return;
      otur();
      setHazir(true);
    });
    return () => {
      live = false;
    };
  }, [sahne]);
  useBirlikte(sahne);

  if (bulundu === undefined) return null;
  if (!bulundu)
    return (
      <p className="on-storybook__yok">
        Bu öneri Storybook’un kendi sayfasında çalışır. Sayfa bu adreste bulunamadı.
        <a href={adres}>{adres}</a>
      </p>
    );
  return (
    <>
      <iframe ref={kabuk} className="on-storybook" data-hazir={hazir ? '' : undefined} src={adres} title={ad} />
      {hazir && sahne && children?.(sahne)}
    </>
  );
}

/** Sahnenin başı, yapışan satırın altına gelince sayfanın kaydığı yer. */
function basi(sahne: HTMLElement): number {
  const belge = sahne.ownerDocument;
  const satir = belge.querySelector('.doc-contents')?.getBoundingClientRect().height ?? 0;
  return belge.defaultView!.scrollY + sahne.getBoundingClientRect().top - satir;
}

/** Karşılaştırmada iki sayfa birlikte kayar: aynı satırlar yan yana kalır. */
function useBirlikte(sahne: HTMLElement | null): void {
  const son = useRef(-1);
  const gonder = useEffectEvent(() => {
    const view = sahne!.ownerDocument.defaultView!;
    if (Math.abs(view.scrollY - son.current) < 1) return;
    son.current = view.scrollY;
    ese({ fark: view.scrollY - basi(sahne!) });
  });
  useEffect(() => {
    const view = sahne?.ownerDocument.defaultView;
    const haber = () => gonder();
    view?.addEventListener('scroll', haber, { passive: true });
    return () => view?.removeEventListener('scroll', haber);
  }, [sahne]);
  useEsten(({ fark }) => {
    if (!sahne?.isConnected || typeof fark !== 'number') return;
    const view = sahne.ownerDocument.defaultView!;
    view.scrollTo({ top: basi(sahne) + fark, behavior: 'instant' });
    son.current = view.scrollY;
  });
}
