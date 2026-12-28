import type { CommonProps } from './shared.ts';

/** Uygulamanın açılışı: markanın biçimi basar, adı yerine oturur. Açılışta bir kez görünür, dokununca atlanır. */
export interface AppOpeningProps extends CommonProps {
  /** Uygulama hazır mı? Hazır değilse açılış son karesinde bekler; bir saniyeden uzun sürerse bekleme işareti gelir. */
  ready?: boolean | undefined;
  /** Açılış bitince ve uygulama hazır olunca bir kez çalışır. Azaltılmış harekette hemen çalışır. */
  onFinish: () => void;
}
