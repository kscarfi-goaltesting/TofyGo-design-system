import { useEffect, useRef, type RefObject } from 'react';
import { AccessibilityInfo, Platform, type HostInstance } from 'react-native';

/** Ekran okuyucuya söyler. Okuyucu o an konuşuyorsa bitmesini bekler; `queue` kapalıysa sözünü keser. */
export function announce(text: string, queue = true): void {
  if (Platform.OS === 'ios') AccessibilityInfo.announceForAccessibilityWithOptions(text, { queue });
  else AccessibilityInfo.announceForAccessibility(text);
}

/** Yazı değiştikçe söyler. İlk çizimde susar: o yazıyı okuyucu zaten sırasıyla okur. */
export function useAnnounce(text: string | undefined, shown: RefObject<boolean>): void {
  useEffect(() => {
    if (shown.current && text) announce(text);
    shown.current = true;
  }, [text, shown]);
}

/**
 * Görünen ve değişince okunan yazı: ayın adı, seçilen satır sayısı, yükleme göstergesi. Android canlı bölgeyi kendisi okur.
 * iOS'ta karşılığı yoktur, yazı oradan söylenir. Dönen prop yazının kendisine verilir.
 */
export function useLiveRegion(text: string | undefined, live: 'off' | 'polite' | 'assertive' = 'polite'): { 'aria-live': 'off' | 'polite' | 'assertive' } {
  const shown = useRef(false);
  // İlk çizimde susar: o yazıyı okuyucu zaten sırası gelince okur.
  useEffect(() => {
    if (Platform.OS === 'ios' && live !== 'off' && shown.current && text) announce(text, live === 'polite');
    shown.current = true;
  }, [text, live]);
  return { 'aria-live': live };
}

/**
 * Odak bir butondayken onun değiştirdiği değeri söyler. Buton dönen işlevi çağırır, değer gerçekten değişince okunur:
 * uygulama değişikliği kabul etmediyse okuyucu yanlış bir şey söylemez.
 */
export function useAnnounceChange(text: string): () => void {
  const asked = useRef(false);
  useEffect(() => {
    if (asked.current) announce(text);
    asked.current = false;
  }, [text]);
  return () => {
    asked.current = true;
  };
}

/** Ekran okuyucunun imlecini öğeye taşır. Öğe o an görünür olmalıdır: saydam öğeye verilen odak boşa gider. */
export function moveFocus(target: HostInstance | null): void {
  if (!target) return;
  if (Platform.OS === 'web') (target as unknown as HTMLElement).focus({ preventScroll: true });
  else AccessibilityInfo.sendAccessibilityEvent(target, 'focus');
}

/** Belirerek gelen öğeye imleci belirmesi bitince (`wait`) taşır. `seen` yeniden `true` olunca bir kez daha taşır. */
export function useFocusWhenSeen(target: RefObject<HostInstance | null>, seen: boolean, wait: number): void {
  useEffect(() => {
    if (!seen) return;
    const timer = setTimeout(() => moveFocus(target.current), wait);
    return () => clearTimeout(timer);
  }, [target, seen, wait]);
}
