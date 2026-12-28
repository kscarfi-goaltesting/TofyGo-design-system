export interface IconPath {
  d: string;
  evenOdd?: boolean;
  /** Mikro etkileşimde ayrı canlanan parça */
  part?: string;
  /** Rengi sabit parça: mürekkep damlası her yerde kazanım rengindedir */
  tone?: 'reward';
}

export interface IconData {
  /** Küçük harfli, tireli ad: `chevron-left` */
  name: string;
  /** viewBox kenarı. Solar ve yeni çizimler 24; markanın kendi ikonu 24 ya da 96 */
  grid: 24 | 96;
  paths: readonly IconPath[];
  motion?: IconMotionName;
}

export type IconMotionName =
  | 'listen'
  | 'retry'
  | 'correct'
  | 'not-yet'
  | 'speak'
  | 'favorite'
  | 'toggle'
  | 'select'
  | 'download'
  | 'thump'
  | 'vibrate';

export type IconMotionProperty = 'rotate' | 'scale' | 'scaleX' | 'scaleY' | 'translateX' | 'translateY' | 'opacity';

export type IconMotionEasing = 'lift' | 'press' | 'settle' | 'flow';

export interface IconMotionKeyframe {
  /** Süre içindeki yeri, 0 ile 1 arası */
  at: number;
  /** `rotate` derece, `translate` ızgara birimi, ötekiler oran */
  value: number;
}

export interface IconMotionTrack {
  /** `IconPath.part` değeri. `all` ikonun tamamıdır */
  part: string;
  property: IconMotionProperty;
  keyframes: readonly IconMotionKeyframe[];
  /** İki kare arasındaki her aralıkta ayrı ayrı uygulanır (WAAPI'deki gibi) */
  easing: IconMotionEasing;
  /** Dönme ve boyutun merkezi, ızgara biriminde. Yoksa ikonun ortası */
  origin?: readonly [x: number, y: number];
}

export interface IconMotion {
  /** Milisaniye, en çok 420 */
  duration: number;
  tracks: readonly IconMotionTrack[];
}
