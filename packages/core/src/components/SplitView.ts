import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

/** Solda liste, sağda ayrıntı. Dar kapta tek sütuna iner. @adult */
export interface SplitViewProps extends CommonProps {
  /** Baştaki sütun, çoğunlukla ListItem satırları. Dar kapta tek başına durur. */
  list: ReactNode;
  /** Listede seçilen satırın içeriği. Dar kapta listenin yerine geçer, üstünde geri butonu olur. */
  detail: ReactNode;
  /** Listenin adı. Ekran okuyucu bölgeyi bununla bulur. */
  listLabel: string;
  /** Ayrıntı sütununun adı. Ekran okuyucu okur. */
  detailLabel: string;
  /** Dar kapta hangisi görünsün? Geniş kapta ikisi de görünür. */
  showDetail: boolean;
  /** Dar kapta ayrıntıdan listeye dönülünce. */
  onBack: () => void;
  /** Listenin genişliği: 280 ya da 360 px. */
  listWidth?: 'sm' | 'md' | undefined;
}
