import type { MouseEvent } from 'react';

/**
 * Adres uygulamanın dışına mı çıkıyor? `https:`, `mailto:` ve `//` ile başlayan her adres dışarıdır.
 * Çocuk ekranında dışarı çıkan bağlantı açılmaz; bunun için geliştiricinin `external` yazmayı hatırlaması gerekmez.
 */
export const isOutside = (href: string | undefined): boolean => href !== undefined && /^\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href);

/** Tarayıcı bu tıklamayı yeni sekmede ya da pencerede açar. */
const opensElsewhere = (event: MouseEvent): boolean => event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

/**
 * Bağlantının tıklaması. Geçişi uygulama yapıyorsa sayfa yenilenmez.
 * Ctrl, Shift ya da orta tuşla basılan bağlantıyı yine tarayıcı açar.
 */
export const linkClick =
  (handled: boolean, onClick: (event: MouseEvent<HTMLElement>) => void) =>
  (event: MouseEvent<HTMLElement>): void => {
    if (handled && opensElsewhere(event)) return;
    if (handled) event.preventDefault();
    onClick(event);
  };
