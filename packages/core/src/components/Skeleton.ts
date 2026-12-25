import type { CommonProps, ShapedProps } from './shared.ts';

export const skeletonKinds = ['text', 'heading', 'image', 'avatar', 'button', 'row'] as const;
export type SkeletonKind = (typeof skeletonKinds)[number];

/** Gelecek içeriğin yeri. Sabit durur, parlamaz. `shape` yalnızca `kind="button"` yerinde görünür. */
export interface SkeletonProps extends CommonProps, ShapedProps {
  /** Yerini tuttuğu parça. */
  kind?: SkeletonKind | undefined;
  /** `text` ve `row` için kaç tane. Verilmezse üç satır yazı, bir liste satırı. */
  count?: number | undefined;
  /** Ekranda bir tanesine verilir: "Loading reports". Öbürleri ekran okuyucudan gizlenir. */
  label?: string | undefined;
}
