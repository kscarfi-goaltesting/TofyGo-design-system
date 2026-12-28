import { Fragment, useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '@ds/react';
import './kitap.css';

/** Yayında öneri sayfası kitabın içindedir: `/oneriler/` ile `/bilesenler/` aynı kökte durur. */
export const kok = new URL('../', document.baseURI).href;
const query = new URLSearchParams(location.search);

/** Karşılaştırmanın öteki yarısına haber verir. Tek başına açılan ekranda kimse dinlemez. */
export function ese(haber: Record<string, string | number>): void {
  if (parent === window) return;
  for (let at = 0; at < parent.length; at++) if (parent[at] !== window) parent[at]!.postMessage({ ...haber, kitap: query.get('o') }, location.origin);
}
export function useEsten(dinle: (haber: Record<string, unknown>) => void): void {
  const hear = useEffectEvent(dinle);
  useEffect(() => {
    const listen = ({ data, origin }: MessageEvent) => origin === location.origin && data?.kitap === query.get('o') && hear(data);
    addEventListener('message', listen);
    return () => removeEventListener('message', listen);
  }, []);
}

interface Props {
  /** Kitaptaki yol: `bilesenler/`. */
  yol: string;
  ad: string;
  /** Kitabın kendi stilinin üstüne eklenen satırlar. */
  stil?: string;
  /** Sayfa açılınca ekranın başına gelecek yer. */
  bas?: string;
  /** Karşılaştırmada kaymanın ölçüldüğü yer. İki hâlin üstü farklı boydaysa aynı satırlar yine yan yana kalır. */
  hiza?: string;
  /** Kitapta gezilen her sayfada çalışsın mı? Değilse yalnızca `yol` sayfasında. */
  her?: boolean;
  /** Sayfayı değiştirir; döndürdüğü parça `createPortal` ile sayfanın içine girer. */
  children?: (sayfa: Document) => ReactNode;
}

/**
 * Kitabın yayındaki sayfası, kendi adresinden. Kitap React kullanmaz: öneri de bu sayfanın içine, kitabın
 * kendi sınıflarıyla yazılır. Tema çerçeveye söylenir, okuyanın tarayıcıdaki seçimine dokunulmaz.
 */
export function Kitap({ yol, ad, stil, bas, hiza, her, children }: Props) {
  const address = kok + yol;
  const frame = useRef<HTMLIFrameElement>(null);
  const [found, setFound] = useState<boolean>();
  const [page, setPage] = useState<{ doc: Document; turn: number }>();
  const calm = useReducedMotion();

  // Kitap yanında sunulmuyorsa aynı adresten öneri sayfasının kendisi döner; iç içe açılmasın diye önce bakılır.
  useEffect(() => {
    let live = true;
    fetch(address).then((answer) => answer.text()).then((html) => live && setFound(html.includes('data-kok')), () => live && setFound(false));
    return () => {
      live = false;
    };
  }, [address]);

  function ready(): void {
    const doc = frame.current!.contentDocument!;
    const theme = query.get('tema');
    if (theme) doc.documentElement.dataset.theme = theme;
    if (stil) doc.head.append(Object.assign(doc.createElement('style'), { textContent: stil }));
    // Bağlantıya basınca sıradaki sayfa da aynı temayla görünür; o ana kadar çerçeve gizlidir.
    doc.defaultView!.addEventListener('pagehide', () => setPage(undefined));
    setPage((last) => ({ doc, turn: (last?.turn ?? 0) + 1 }));
  }

  const doc = page?.doc;
  const here = doc && (her || doc.location.pathname === new URL(address).pathname);
  useLayoutEffect(() => {
    if (doc) doc.documentElement.dataset.sakin = String(calm);
  }, [doc, calm]);
  // `scrollIntoView` çerçevenin dışını da kaydırırdı; öneri sayfası yerinden oynamasın.
  useLayoutEffect(() => {
    const place = here && bas && doc.querySelector(bas);
    if (!place) return;
    const view = doc.defaultView!;
    const edge = Number.parseFloat(view.getComputedStyle(doc.documentElement).scrollPaddingBlockStart) || 0;
    view.scrollTo({ top: view.scrollY + place.getBoundingClientRect().top - edge, behavior: 'instant' });
  }, [doc, here, bas]);

  // Karşılaştırmada iki hâl birlikte kayar: aynı satırlar yan yana kalır.
  const last = useRef(-1);
  const start = useEffectEvent((view: Window) => (hiza ? (view.document.querySelector(hiza)?.getBoundingClientRect().top ?? 0) + view.scrollY : 0));
  useEffect(() => {
    const view = doc?.defaultView;
    const send = () => {
      if (Math.abs(view!.scrollY - last.current) < 1) return;
      last.current = view!.scrollY;
      ese({ top: view!.scrollY - start(view!) });
    };
    view?.addEventListener('scroll', send, { passive: true });
    return () => view?.removeEventListener('scroll', send);
  }, [doc]);
  useEsten(({ top }) => {
    const view = doc?.defaultView;
    if (!view || typeof top !== 'number') return;
    view.scrollTo({ top: top + (hiza ? (doc.querySelector(hiza)?.getBoundingClientRect().top ?? 0) + view.scrollY : 0), behavior: 'instant' });
    last.current = view.scrollY;
  });

  if (found === undefined) return null;
  if (!found)
    return (
      <p className="on-duvar__yok">
        Bu öneri kitabın kendi sayfasında çalışır. Sayfa bu adreste bulunamadı.
        <a href={address}>{address}</a>
      </p>
    );
  return (
    <>
      <iframe ref={frame} className="on-duvar__kitap" data-hazir={page ? '' : undefined} src={address} title={ad} onLoad={ready} />
      {here && children && <Fragment key={page.turn}>{children(doc)}</Fragment>}
    </>
  );
}
