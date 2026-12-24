import type { CommonProps } from './shared.ts';

export const skeletonShapes = ['text', 'heading', 'image', 'avatar', 'button', 'row'] as const;
export type SkeletonShape = (typeof skeletonShapes)[number];

/** Gelecek içeriğin yeri. Sabit durur, parlamaz. */
export interface SkeletonProps extends CommonProps {
  /** Yerini tuttuğu parça. */
  shape?: SkeletonShape | undefined;
  /** `text` ve `row` için kaç tane. Verilmezse üç satır yazı, bir liste satırı. */
  count?: number | undefined;
  /** Ekranda bir tanesine verilir: "Loading reports". Öbürleri ekran okuyucudan gizlenir. */
  label?: string | undefined;
}
