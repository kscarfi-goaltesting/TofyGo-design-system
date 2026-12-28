import type { CityName } from '@ds/art';
import type { CommonProps } from './shared.ts';

/** Görev ya da şehir bitince bir kez oynayan tam ekran an. Dokununca son hâline geçer. */
export interface CelebrationProps extends CommonProps {
  /** `task` 1,9 saniye, `city` 2,8 saniye. */
  kind: 'task' | 'city';
  /** Kısa söz: "Task done!" En fazla bir ünlem. */
  title: string;
  /** Kaç yıldızın dolduğu. Yalnızca `task` kutlamasında görünür, eksiği söylenmez. */
  stars?: 1 | 2 | 3 | 4 | undefined;
  /** Basılan damga. `city` için zorunludur. */
  city?: CityName | undefined;
  /** Kazanılan mürekkep damlası. */
  ink?: number | undefined;
  /** Kaçıncı görev. Damga ile amblem çak bununla dönüşümlü gelir. */
  taskNumber?: number | undefined;
  /** Butonun yazısı. Verilmezse "Continue". */
  actionLabel?: string | undefined;
  /** Buton ilk andan çalışır. */
  onAction: () => void;
}
