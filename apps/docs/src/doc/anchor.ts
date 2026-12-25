import { useEffect, useSyncExternalStore } from 'react';
import { addons } from 'storybook/preview-api';
import { pageUrl } from './urls.ts';

/** Storybook içinde sayfa bir çerçevededir; adres çubuğu dıştaki pencerenindir. */
const outer = () => (window.parent === window ? window : window.parent);

/** Açık belge sayfasının kimliği: `button--belge`. */
export const pageId = () => new URLSearchParams(window.location.search).get('id') ?? '';
/** Bölümün kalıcı bağlantısı. Sayfa o bölümde açılır. */
export const sectionUrl = (section: string) => pageUrl(pageId(), section);

/** Adreste yazılı olan, `#` işaretinden sonrası. Araç çubuğunda yapılan seçimi Storybook bunun arkasına `&` ile ekler, o kısım okunmaz. */
function written(): string {
  try {
    return decodeURIComponent(outer().location.hash.slice(1).split('&')[0]!);
  } catch {
    return '';
  }
}
/** Storybook adresi sonradan ve olay atmadan yazar. O yazana dek son seçilen burada durur, ekran adresi beklemez. */
let picked: string | undefined;
/** Storybook'un adresi yazması en çok bu kadar kare beklenir. */
const patience = 120;

/** Seçili olan: bölüm, token ya da haritadaki parça. */
export const hashNow = () => picked ?? written();
/** Sayfa yenilenmeden adresi değiştirir. Çerçevenin içinden adresi Storybook yazar. */
export function setHash(hash: string): void {
  if (window.parent === window) window.history.replaceState(null, '', `#${hash}`);
  else {
    picked = hash;
    addons.getChannel().emit('navigateUrl', `#${hash}`);
    const settle = (left: number) => {
      if (picked !== hash) return;
      if (written() === hash || left === 0) picked = undefined;
      else requestAnimationFrame(() => settle(left - 1));
    };
    settle(patience);
  }
  outer().dispatchEvent(new Event('hashchange'));
}
const watchHash = (change: () => void) => {
  outer().addEventListener('hashchange', change);
  return () => outer().removeEventListener('hashchange', change);
};
/** Seçili olanı izler: bir ada dokununca, bağlantıyla gelince ve geri tuşunda. */
export const useHash = () => useSyncExternalStore(watchHash, hashNow);

/** Bölüme gider: ekran oraya kayar, klavye ve ekran okuyucu oradan sürer, adres o bölümü gösterir. */
export function goTo(section: string): void {
  document.getElementById(section)?.scrollIntoView();
  document.getElementById(`${section}-title`)?.focus({ preventScroll: true });
  setHash(section);
}

/** Örnekler ve yazı tipleri yerleşirken bölüm kayar; bu süre boyunca başı ekranın üstünde tutulur. */
const settling = 4000;
/** Bağlantıyla gelen okur bölümün başında karşılanır. Kendisi kaydırınca sayfa ona bırakılır. */
export function useArrival(): void {
  useEffect(() => {
    const arrive = () => document.getElementById(hashNow())?.scrollIntoView();
    const page = document.querySelector('.doc-page');
    const window_ = outer();
    window_.addEventListener('hashchange', arrive);
    const observer = new ResizeObserver(arrive);
    const leave = () => observer.disconnect();
    if (page && document.getElementById(hashNow())) observer.observe(page);
    const timer = window.setTimeout(leave, settling);
    const taken = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    for (const event of taken) window.addEventListener(event, leave, { passive: true });
    return () => {
      window_.removeEventListener('hashchange', arrive);
      window.clearTimeout(timer);
      leave();
      for (const event of taken) window.removeEventListener(event, leave);
    };
  }, []);
}
