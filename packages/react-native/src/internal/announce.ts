import { useEffect, useRef, type RefObject } from 'react';
import { AccessibilityInfo, Platform, type HostInstance } from 'react-native';

/** Ekran okuyucuya söyler. Okuyucu o an konuşuyorsa bitmesini bekler. */
export function announce(text: string): void {
  if (Platform.OS === 'ios') AccessibilityInfo.announceForAccessibilityWithOptions(text, { queue: true });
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

/** Ekran okuyucunun imlecini öğeye taşır. */
export function moveFocus(target: HostInstance | null): void {
  if (!target) return;
  if (Platform.OS === 'web') (target as unknown as HTMLElement).focus({ preventScroll: true });
  else AccessibilityInfo.sendAccessibilityEvent(target, 'focus');
}
