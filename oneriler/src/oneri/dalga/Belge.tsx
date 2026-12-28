import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '@ds/react';
import { ese, kok, useEsten } from '../duvar/Kitap.tsx';
import './belge.css';

const query = new URLSearchParams(location.search);

interface Props {
  /** Belge sayfasının kimliği: `temel-ses--belge`. */
  sayfa: string;
  ad: string;
  /** Sayfa açılınca ekranın başına gelecek yer. */
  bas: string;
  /** Karşılaştırmada yan yana kalacak satırlar. Boyları iki hâlde farklıdır. */
  satir: string;
  /** Belgenin kendi stilinin üstüne eklenen satırlar. */
  stil?: string;
  /** Sayfa gelince çalışır; döndürdüğü parça `createPortal` ile sayfanın içine girer. */
  children?: (sayfa: Document) => ReactNode;
}

/** Storybook'un yayındaki belge sayfası, kendi adresinden. Tema çerçeveye söylenir, okuyanın seçimine dokunulmaz. */
export function Belge({ sayfa, ad, bas, satir, stil, children }: Props) {
  const frame = useRef<HTMLIFrameElement>(null);
  const calm = useReducedMotion();
  const [address] = useState(() => `${kok}storybook/iframe.html?viewMode=docs&id=${sayfa}&globals=theme:${query.get('tema') ?? 'light'};motion:${calm ? 'reduce' : 'auto'}`);
  const [found, setFound] = useState<boolean>();
  const [doc, setDoc] = useState<Document>();
  const [ready, setReady] = useState(false);

  // Storybook yanında sunulmuyorsa aynı adresten öneri sayfasının kendisi döner; iç içe açılmasın diye önce bakılır.
  useEffect(() => {
    let live = true;
    fetch(address).then((answer) => answer.text()).then((html) => live && setFound(html.includes('storybook-docs')), () => live && setFound(false));
    return () => {
      live = false;
    };
  }, [address]);

  // Belgeyi Storybook çizer: satırlar gelene kadar bakılır.
  useEffect(() => {
    if (!found) return;
    const timer = setInterval(() => {
      const page = frame.current?.contentDocument;
      if (!page?.querySelector(satir)) return;
      clearInterval(timer);
      if (stil) page.head.append(Object.assign(page.createElement('style'), { textContent: stil }));
      // Belgedeki bağlar en dış pencereyi açar. Burada en dış pencere öneri sayfasıdır: o yerinde kalsın, bağ yeni sekmede açılsın.
      page.addEventListener('click', (event) => {
        const link = (event.target as Element).closest?.<HTMLAnchorElement>('a[target="_top"]');
        if (link && !event.defaultPrevented) link.target = '_blank';
      });
      setDoc(page);
    }, 100);
    return () => clearInterval(timer);
  }, [found, satir, stil]);

  // `scrollIntoView` çerçevenin dışını da kaydırırdı. Yazı tipi inince sayfa uzar, yer bir kez daha alınır.
  useLayoutEffect(() => {
    if (!doc) return;
    let live = true;
    const place = doc.querySelector(bas)!;
    const view = doc.defaultView!;
    const sit = () => view.scrollTo({ top: view.scrollY + place.getBoundingClientRect().top - (Number.parseFloat(view.getComputedStyle(place).scrollMarginBlockStart) || 0), behavior: 'instant' });
    sit();
    void doc.fonts.ready.then(() => {
      if (!live) return;
      sit();
      setReady(true);
    });
    return () => {
      live = false;
    };
  }, [doc, bas]);

  // Karşılaştırmada iki sayfa birlikte kayar: ekranın başındaki satır ikisinde de aynıdır.
  const last = useRef(-1);
  const tell = useEffectEvent(() => {
    const { scrollY } = doc!.defaultView!;
    if (!ready || Math.abs(scrollY - last.current) < 1) return;
    last.current = scrollY;
    const stops = stopsOf(doc!, satir);
    const at = stops.filter((top) => top <= scrollY).length - 1;
    ese({ durak: at, pay: (scrollY - stops[at]!) / (stops[at + 1]! - stops[at]!) });
  });
  useEffect(() => {
    const view = doc?.defaultView;
    const scrolled = () => tell();
    view?.addEventListener('scroll', scrolled, { passive: true });
    return () => view?.removeEventListener('scroll', scrolled);
  }, [doc]);
  useEsten(({ durak, pay }) => {
    if (!doc || typeof durak !== 'number' || typeof pay !== 'number') return;
    const view = doc.defaultView!;
    const [from, to] = stopsOf(doc, satir).slice(durak);
    view.scrollTo({ top: from! + pay * (to! - from!), behavior: 'instant' });
    last.current = view.scrollY;
  });

  if (found === undefined) return null;
  if (!found)
    return (
      <p className="on-dalga__yok">
        Bu öneri Storybook’un kendi sayfasında çalışır. Sayfa bu adreste bulunamadı.
        <a href={address}>{address}</a>
      </p>
    );
  return (
    <>
      <iframe ref={frame} className="on-dalga__belge" data-hazir={ready ? '' : undefined} src={address} title={ad} />
      {doc && children?.(doc)}
    </>
  );
}

/** Sayfanın durakları: başı, bölümler, satırlar, sonu. İki hâlde sayıları aynı, yerleri farklıdır; arası orantılı kayar. */
function stopsOf(doc: Document, satir: string): number[] {
  const { scrollY } = doc.defaultView!;
  const tops = [...doc.querySelectorAll(`.doc-section, ${satir}`)].map((stop) => stop.getBoundingClientRect().top + scrollY);
  return [0, ...tops, doc.documentElement.scrollHeight];
}
