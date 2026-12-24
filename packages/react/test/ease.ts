/** Token'daki eğri, tarayıcının yazdığı biçimde. Kare içine elle yazılan eğri bununla karşılaştırılır. */
export function easeOf(element: Element, name: 'lift' | 'press' | 'settle'): string {
  return new KeyframeEffect(null, null, { easing: getComputedStyle(element).getPropertyValue(`--tg-ease-${name}`).trim() }).getTiming().easing!;
}
