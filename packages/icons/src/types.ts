export interface IconPath {
  d: string;
  evenOdd?: boolean;
  /** Mikro etkileşimde ayrı canlanan parça */
  part?: string;
  /** Yalnızca mürekkep damlası gibi rengi sabit parçalar için anlamsal ad */
  tone?: 'ink';
}

export interface IconData {
  /** Küçük harfli, tireli ad: `chevron-left` */
  name: string;
  /** viewBox kenarı. Marka ikonları 96, Solar ve yeni çizimler 24 */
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
  | 'download';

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
