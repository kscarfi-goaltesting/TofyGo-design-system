import type { IconData } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Mark } from './Mark.tsx';

export interface IconSwapProps {
  icon: IconData;
  /** Yerine gelen ikon. */
  next: IconData;
  swapped: boolean;
}

/** Aynı yerde duran iki ikon: biri silinirken öteki yerine oturur. Yer baştan ayrılır, yanındaki yazı kaymaz. */
export function IconSwap({ icon, next, swapped }: IconSwapProps) {
  return (
    <span className="ds-icon-swap" data-swapped={swapped || undefined}>
      <span className="ds-icon-swap__first">
        <Icon icon={icon} tone="inherit" />
      </span>
      <Mark icon={next} visible={swapped} />
    </span>
  );
}
