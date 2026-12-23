import type { SceneName } from '@tofygo/art';
import type { CommonProps, ImageSource } from './shared.ts';

export interface HiddenObjectTarget {
  id: string;
  /** İngilizce adı: "umbrella". */
  text: string;
  /** Nesnenin sahnedeki yeri ve boyu, 0 ile 1 arası. */
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Sahnede saklı nesneyi bul. Klavye ve ekran okuyucu için nesne listesi vardır. */
export interface HiddenObjectProps extends CommonProps {
  /** Oyunun adı: "Find the objects". */
  label: string;
  /** TofyGo'nun sahnesi. */
  scene?: SceneName | undefined;
  source?: ImageSource | undefined;
  alt: string;
  objects: readonly HiddenObjectTarget[];
  onFound?: ((id: string) => void) | undefined;
  onDone?: (() => void) | undefined;
}
