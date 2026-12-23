import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

/** Yalnızca native. Aşağı çekince yeniler: dört parmak çekildikçe dolar. @adult */
export interface PullToRefreshProps extends CommonProps {
  children: ReactNode;
  onRefresh: () => void;
  /** Yenileme sürerken `true`. */
  refreshing: boolean;
}
