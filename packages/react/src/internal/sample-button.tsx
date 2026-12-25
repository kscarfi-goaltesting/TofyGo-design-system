import type { ReactNode } from 'react';
import { Button, type ButtonProps } from '../Button/Button.tsx';
import { cx } from './cx.ts';
import { usePill } from './pill.ts';

export interface SampleButtonProps extends Pick<ButtonProps, 'icon' | 'size' | 'disabled' | 'accessibilityLabel' | 'onPress' | 'testID'> {
  children: string & ReactNode;
  /** Örnek sürüyor: butonun çevresinde izi açılır. */
  playing: boolean;
}

/** Ses ya da titreşim örneği. Butonun kendi sesi yoktur, örneğin başını örterdi. */
export function SampleButton({ playing, ...button }: SampleButtonProps) {
  return (
    <span className={cx('ds-sample-button', usePill())} data-size={button.size} data-playing={playing || undefined}>
      <span className="ds-sample-button__halo" />
      <Button {...button} variant="secondary" moment="listen" />
    </span>
  );
}
