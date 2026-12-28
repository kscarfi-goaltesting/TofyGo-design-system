import type { StyleProp, ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { stampBox, stampOutline } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';

export interface StampShapeProps {
  size: number;
  color: string;
  /** Damgasını bekleyen yer: kesik çizgiyle çizilir. Verilmezse biçim doludur. */
  waiting?: boolean | undefined;
  style?: StyleProp<ViewStyle>;
}

/** Markanın damga biçimi, çizimsiz. */
export function StampShape({ size, color, waiting, style }: StampShapeProps) {
  const { stamp } = useTokens();
  // Çizgi çizimin biriminde yazılır: ekranda her boyda aynı kalınlıkta görünür.
  const unit = stampBox / size;
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${stampBox} ${stampBox}`} style={style}>
      <Path d={stampOutline} {...(waiting ? { fill: 'none', stroke: color, strokeWidth: stamp.line.md * unit, strokeDasharray: [stamp.dash * unit, stamp.dashGap * unit] } : { fill: color })} />
    </Svg>
  );
}
