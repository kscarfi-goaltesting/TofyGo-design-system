/** İskeletin çizdiği tek öğe. `d`: [x, y, x1,y1,x2,y2,x,y, …] kübik eğriler. */
export interface RigItem {
  key: string;
  d: number[];
  fill?: string;
  stroke?: string;
  /** Çizgi kalınlığı, iskelet birimiyle. */
  w?: number;
  open?: 1;
  /** Bu öğeyi kesen öğenin listedeki sırası. */
  clip?: number;
}
export interface RigClip {
  id: string;
  ad: string;
  is: string;
  dur: number;
  loop?: 1;
  view?: 'side';
  zoom?: number;
  dx?: number;
  bg: string;
  /** Kanal → anahtarlar [ms, değer, eğri]. Sabit değer ya da işlev de olabilir. */
  k: Record<string, unknown>;
  /** Göz kırpma anları, ms. */
  blink?: number[];
}
export type RigPose = Record<string, number> & { lean: number; hr: number; hx: number; hy: number; x: number; y: number };
