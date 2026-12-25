import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { LogoTexts, useMessages, type LogoProps as CoreLogoProps } from '@ds/core';
import { loadLockup } from '@ds/art';
import { logoShape } from '@ds/brand';
import { cx } from '../internal/cx.ts';
import { SvgArt } from '../internal/SvgArt.tsx';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface LogoProps extends CoreLogoProps, WebProps<HTMLSpanElement> {}

const { width, height, gap, icon: side } = logoShape;
const beside = width + gap + side.horizontal;
/** Kutunun eni (boyun katı), oranı, yazının ve simgenin ondaki payı. */
const sizes = {
  wordmark: [width / height, width / height, 1, 0],
  horizontal: [beside / height, beside / height, width / beside, side.horizontal / beside],
  stacked: [width / height, width / (height + gap + side.stacked), 1, side.stacked / width],
  'app-icon': [1, 1, 0, 1],
} as const;

/** Harfler ve oranlar marka dosyasındandır, renkleri bulunduğu yüzey verir: beyazda iki renk, dolu renkli yüzeyde tek renk. */
export function Logo({ kind: asked = 'wordmark', mono, size = 'md', decorative, testID, className, id, ref }: LogoProps) {
  const messages = useMessages(LogoTexts);
  // Dar yerde harfler okunmaz: kutu yerini korur, içine uygulama simgesi gelir. Yer açılınca yazı döner.
  const box = useRef<HTMLSpanElement>(null);
  const [narrow, setNarrow] = useState(false);
  useLayoutEffect(() => {
    const element = box.current;
    if (!element) return;
    const least = Number.parseFloat(getComputedStyle(element).getPropertyValue('--ds-logo-narrow'));
    const measure = () => setNarrow(element.offsetWidth > 0 && element.offsetWidth < least);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  // Tek renk baskıda uygulama simgesi bulunmaz, yalnızca yazı durur.
  const shape = mono ? 'wordmark' : asked;
  const small = narrow && !mono && asked !== 'app-icon';
  const kind = small ? 'app-icon' : shape;
  const [across, ratio, word, icon] = sizes[shape];
  return (
    <span
      ref={useMergedRef(box, ref)}
      id={id}
      className={cx('ds-logo', className)}
      style={{ '--_across': across, '--_shape': ratio, '--_word': word, '--_icon': icon } as CSSProperties}
      data-kind={shape}
      data-narrow={small || undefined}
      data-mono={mono || undefined}
      data-size={size}
      data-testid={testID}
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': messages.alt })}
    >
      {kind !== 'wordmark' && <SvgArt name="app-icon" load={() => loadLockup('app-icon')} className="ds-logo__icon" />}
      {kind !== 'app-icon' && (
        <svg className="ds-logo__word" viewBox={logoShape.viewBox} aria-hidden="true" focusable="false" fillRule={logoShape.fillRule}>
          <path className="ds-logo__first" d={logoShape.letters.first} />
          {logoShape.letters.second && <path className="ds-logo__second" d={logoShape.letters.second} />}
        </svg>
      )}
    </span>
  );
}
