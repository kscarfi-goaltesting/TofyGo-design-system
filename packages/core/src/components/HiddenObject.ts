import type { SceneName } from '@tofygo/art';
import type { CommonProps, ImageSource } from './shared.ts';

export interface HiddenObjectTarget {
  /** Değişmeyen kimlik. */
  id: string;
  /** İngilizce adı: "umbrella". */
  text: string;
  /** Nesnenin sahnedeki yeri ve boyu, 0 ile 1 arası. */
  x: number;
  /** Üstten uzaklık, 0 ile 1 arası. */
  y: number;
  /** Genişliği, sahneye oranla. */
  width: number;
  /** Yüksekliği, sahneye oranla. */
  height: number;
}

/** Sahnede saklı nesneyi bul. Klavye ve ekran okuyucu için nesne listesi vardır. */
export interface HiddenObjectProps extends CommonProps {
  /** Oyunun adı: "Find the objects". */
  label: string;
  /** TofyGo'nun sahnesi. */
  scene?: SceneName | undefined;
  /** Sahne yerine kendi görseliniz. */
  source?: ImageSource | undefined;
  /** Sahneyi anlatan cümle. */
  alt: string;
  /** Aranan nesneler ve yerleri. */
  objects: readonly HiddenObjectTarget[];
  /** Bir nesne bulununca kimliğiyle çalışır. */
  onFound?: ((id: string) => void) | undefined;
  /** Hepsi bulununca çalışır. */
  onDone?: (() => void) | undefined;
}
