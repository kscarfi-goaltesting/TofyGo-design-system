import { useEffect, useEffectEvent, useState } from 'react';
import { ways } from '@belge/doc/screen-ways.ts';
import { kebab } from '@belge/kebab.ts';
import { kok } from '../duvar/Kitap.tsx';

export interface Kutu {
  x: number;
  y: number;
  en: number;
  boy: number;
}
export interface Ornek extends Kutu {
  /** İçinde başka bir numaralı parçadan birden çok varsa gruptur: şıkları dizen kap. Kesik çerçeveyle çizilir. */
  grup?: boolean;
}
export interface Parca {
  ad: string;
  /** Her cihazda görünen örnekleri, sahnenin köşesinden. İlk birkaçı yeter. */
  ornekler: Ornek[][];
}
export interface Gorunus {
  /** Cihazların çerçevesiyle birlikte kutusu. */
  cihazlar: Kutu[];
  parcalar: Parca[];
  en: number;
  boy: number;
  /** Kök yazı boyu: ölçüler yazıyla büyür. */
  rem: number;
  /** Bütün cihazlar çizildi mi? */
  hazir: boolean;
}
/** Farenin üstünde durduğu parça ve o ekrandaki kaçıncı örneği olduğu. */
export interface Bakilan {
  ad: string;
  cihaz?: number;
  kacinci?: number;
}

/** Ekranı dizen ama kendisi görünmeyen parçalar. */
const gorunmez = new Set(['Stack', 'Grid', 'AspectRatio', 'ScrollArea', 'SafeAreaScreen', 'ScreenTransition', 'Surface', 'Icon']);
/** Bir ekranda bundan çok ad durmaz. Ekranın doğrudan kullandıkları önce gelir, sığmazsa en büyükleri. */
const enCok = 7;
const enCokOrnek = 8;

let dizin: Promise<string[]> | undefined;
/** Sayfası olan bütün bileşenler. Yazı ve düzen parçaları başka bir parçanın içindeyse sayılmaz. */
const hepsi = () =>
  (dizin ??= fetch(`${kok}storybook/index.json`)
    .then((answer) => answer.json() as Promise<{ entries: Record<string, { type: string; title: string }> }>)
    .then(({ entries }) =>
      Object.values(entries).flatMap(({ type, title }) => {
        const [bolum, grup, ad] = title.split('/');
        return type === 'docs' && bolum === 'Bileşenler' && ad && grup !== 'Yazı ve düzen' ? [ad] : [];
      }),
    ));

const secici = (ad: string) => ways[ad]?.at ?? `.ds-${kebab(ad)}`;
type Pencere = Window & typeof globalThis;

/** Parçanın en az yarısı ekranda mı, üstünü bir pencere örtüyor mu? */
function gorunur(parca: Element, view: Pencere): boolean {
  const { left, top, right, bottom } = parca.getBoundingClientRect();
  const [sol, sag, ust, alt] = [Math.max(left, 0), Math.min(right, view.innerWidth), Math.max(top, 0), Math.min(bottom, view.innerHeight)];
  if (sag - sol < 24 || alt - ust < 24 || alt - ust < Math.min(bottom - top, view.innerHeight) / 2) return false;
  // Ekranın tamamını saran kap parça sayılmaz.
  if ((sag - sol) * (alt - ust) > view.innerWidth * view.innerHeight * 0.6) return false;
  // Boş duran kap: geri bildirim çubuğunun cevaptan önceki yeri.
  if (![...parca.childNodes].some((cocuk) => !(cocuk instanceof view.Element) || !cocuk.matches('.ds-hidden'))) return false;
  if (!parca.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
  let ustte = parca.ownerDocument.elementFromPoint((sol + sag) / 2, (ust + alt) / 2);
  if (parca.contains(ustte)) return true;
  for (; ustte && !ustte.contains(parca); ustte = ustte.parentElement) if (/sticky|fixed/.test(view.getComputedStyle(ustte).position)) return false;
  return true;
}

export const cihazlar = (sahne: HTMLElement) => [...sahne.querySelectorAll<HTMLIFrameElement>('.doc-device__screen > iframe')];

function gorunenler(cerceve: HTMLIFrameElement, ad: string): Element[] {
  const belge = cerceve.contentDocument;
  return belge?.body ? [...belge.querySelectorAll(secici(ad))].filter((bir) => gorunur(bir, cerceve.contentWindow as Pencere)).slice(0, enCokOrnek) : [];
}

/** Noktanın altındaki en içteki numaralı parça. */
export function altindaki(sahne: HTMLElement, hedef: Element, adlar: readonly string[]): Bakilan | undefined {
  let bulunan: { ad: string; parca: Element } | undefined;
  for (const ad of adlar) {
    const parca = hedef.closest(secici(ad));
    if (parca && (!bulunan || bulunan.parca.contains(parca))) bulunan = { ad, parca };
  }
  if (!bulunan) return undefined;
  const { ad, parca } = bulunan;
  const cihaz = cihazlar(sahne).findIndex(({ contentDocument }) => contentDocument === hedef.ownerDocument);
  return { ad, cihaz, kacinci: gorunenler(cihazlar(sahne)[cihaz]!, ad).indexOf(parca) };
}

function olc(sahne: HTMLElement, dogrudan: readonly string[], icte: readonly string[]): Gorunus {
  const kose = sahne.getBoundingClientRect();
  const ekranlar = cihazlar(sahne);
  const kokler = new Map<Ornek, Element>();
  const bak = (ad: string): Parca[] => {
    const ornekler = ekranlar.map((cerceve) => {
      const disi = cerceve.getBoundingClientRect();
      const olcek = disi.width / cerceve.offsetWidth;
      return gorunenler(cerceve, ad).map((parca) => {
        const { left, top, width, height } = parca.getBoundingClientRect();
        const ust = Math.max(top, 0);
        const kutu: Ornek = { x: Math.round(disi.left - kose.left + left * olcek), y: Math.round(disi.top - kose.top + ust * olcek), en: Math.round(width * olcek), boy: Math.round((Math.min(top + height, cerceve.contentWindow!.innerHeight) - ust) * olcek) };
        kokler.set(kutu, parca);
        return kutu;
      });
    });
    return ornekler.some(({ length }) => length) ? [{ ad, ornekler }] : [];
  };
  const alan = ({ ornekler }: Parca) => Math.max(...ornekler.flat().map(({ en, boy }) => en * boy));
  const ilk = dogrudan.flatMap(bak).sort((a, b) => alan(b) - alan(a)).slice(0, enCok);
  const ust = ({ ornekler }: Parca) => Math.min(...ornekler.flat().map(({ y }) => y));
  const kalan = icte.flatMap(bak).sort((a, b) => ust(a) - ust(b)).slice(0, enCok - ilk.length);
  const parcalar = [...ilk, ...kalan].sort((a, b) => ust(a) - ust(b) || alan(b) - alan(a));

  const gruplar = parcalar.flatMap(({ ad, ornekler }) => ornekler.flat().filter((ornek) => parcalar.some((oteki) => oteki.ad !== ad && kokler.get(ornek)!.querySelectorAll(secici(oteki.ad)).length > 1)));
  // İç içe gruplardan yalnızca içteki çizilir.
  for (const ornek of gruplar) ornek.grup = !gruplar.some((oteki) => oteki !== ornek && kokler.get(ornek)!.contains(kokler.get(oteki)!));
  return {
    cihazlar: ekranlar.map((cerceve) => {
      const { left, top, width, height } = cerceve.parentElement!.getBoundingClientRect();
      return { x: Math.round(left - kose.left), y: Math.round(top - kose.top), en: Math.round(width), boy: Math.round(height) };
    }),
    parcalar,
    en: Math.round(kose.width),
    boy: Math.round(kose.height),
    hazir: ekranlar.length > 0 && ekranlar.every(({ contentDocument }) => contentDocument?.querySelector('#storybook-root > *')),
    rem: Number.parseFloat(getComputedStyle(sahne.ownerDocument.documentElement).fontSize),
  };
}

/**
 * Canlı ekranın o anki parçaları. Ekran değişince (cevap verilir, kaydırılır, cihaz değişir) yeniden ölçülür;
 * parça hareket ederken her karede bakılır, durunca beklenir. `gez`: farenin ekranda üstüne geldiği öğe, çıkınca boş.
 */
export function useParcalar(sahne: HTMLElement, gez: (hedef: Element | null) => void): Gorunus | undefined {
  const [gorunus, setGorunus] = useState<Gorunus>();
  const uzerinde = useEffectEvent(gez);
  useEffect(() => {
    const view = sahne.ownerDocument.defaultView!;
    const dogrudan = [...sahne.ownerDocument.querySelectorAll('#bilesenler .doc-related a')].map((bag) => bag.textContent).filter((ad) => !gorunmez.has(ad));
    let icte: string[] = [];
    let live = true;
    let kare = 0;
    let duran = 0;
    let son = '';
    const bak = () => {
      const yeni = olc(sahne, dogrudan, icte);
      const iz = JSON.stringify(yeni);
      duran = iz === son ? duran + 1 : 0;
      if (iz !== son) setGorunus(yeni);
      son = iz;
      kare = duran < 40 && live ? view.requestAnimationFrame(bak) : 0;
    };
    const uyan = () => {
      duran = 0;
      kare ||= view.requestAnimationFrame(bak);
    };
    const gozler: MutationObserver[] = [];
    const bagli = new WeakSet<Document>();
    const bagla = () => {
      if (!live) return;
      for (const cerceve of cihazlar(sahne)) {
        cerceve.addEventListener('load', bagla);
        const belge = cerceve.contentDocument;
        if (!belge?.body || bagli.has(belge)) continue;
        bagli.add(belge);
        const goz = new MutationObserver(uyan);
        goz.observe(belge.documentElement, { subtree: true, childList: true, attributes: true });
        gozler.push(goz);
        belge.addEventListener('scroll', uyan, { capture: true, passive: true });
        belge.addEventListener('pointerover', (event) => live && event.pointerType === 'mouse' && uzerinde(event.target as Element));
        belge.documentElement.addEventListener('pointerleave', () => live && uzerinde(null));
      }
      uyan();
    };
    const cihaz = new MutationObserver(bagla);
    cihaz.observe(sahne, { childList: true, attributes: true });
    for (const bir of sahne.querySelectorAll('.doc-screens__one')) cihaz.observe(bir, { subtree: true, childList: true });
    const boy = new ResizeObserver(uyan);
    boy.observe(sahne);
    bagla();
    void hepsi().then((adlar) => {
      icte = adlar.filter((ad) => !dogrudan.includes(ad) && !gorunmez.has(ad));
      if (live) uyan();
    });
    return () => {
      live = false;
      view.cancelAnimationFrame(kare);
      for (const goz of [...gozler, cihaz, boy]) goz.disconnect();
    };
  }, [sahne]);
  return gorunus;
}
