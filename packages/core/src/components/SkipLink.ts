import type { CommonProps } from './shared.ts';

/** Yalnızca web. Klavyeyle ilk durak: menüyü atlar, içeriğe gider. */
export interface SkipLinkProps extends CommonProps {
  /** İçeriğin kimliği: "#main". */
  href: string;
  /** Verilmezse "Skip to content". */
  children?: string | undefined;
}
