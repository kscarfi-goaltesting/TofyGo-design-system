import type { ReactNode } from 'react';
import type { CommonProps, ControlSize, ShapedProps } from './shared.ts';

export const buttonGroupLayouts = ['joined', 'spaced'] as const;
export type ButtonGroupLayout = (typeof buttonGroupLayouts)[number];

/** Aynı şey üstünde çalışan butonlar. Bir seçim yapılıyorsa SegmentedControl kullanılır. */
export interface ButtonGroupProps extends CommonProps, ShapedProps {
  /** Grubun adı: "Report actions". Ekranda görünmez, ekran okuyucu söyler. */
  label: string;
  /** Button, IconButton ve ToggleButton. */
  children: ReactNode;
  /** `joined` bitişik durur, tek kontrol gibi görünür. `spaced` butonların arasını açar, dar yerde alt satıra iner. */
  layout?: ButtonGroupLayout | undefined;
  /**
   * Bütün butonların boyu. Verilirse içindekilerin kendi boyu sayılmaz: bir grupta iki boy karışmaz.
   * @default butonların kendi boyu
   */
  size?: ControlSize | undefined;
  /** Yön. `joined` grup satıra sığmazsa kendiliğinden dikey olur. */
  orientation?: 'horizontal' | 'vertical' | undefined;
  /** Kabın bütün genişliğini kaplar, butonlar eşit olur. */
  fullWidth?: boolean | undefined;
}
