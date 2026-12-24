import Animated from 'react-native-reanimated';
import type { IconSize, IconTone } from '@tofygo/core';
import type { IconData } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { animate, transitions, turn as fullTurn } from './motion.ts';

export interface MarkProps {
  icon: IconData;
  /** Görünürken `true`. İşaret hep çizilir ki yeri hazır olsun ve gelişi yarıda kesilebilsin. */
  visible: boolean;
  tone?: IconTone | undefined;
  size?: IconSize | undefined;
  /** Eğik gelmez, bir tur döner: "henüz değil" oku. */
  turn?: boolean | undefined;
  /** Rengin gelmesini bekler. */
  delay?: number | undefined;
  settled?: boolean | undefined;
}

/** Checkbox, Card, AnswerOption, Stepper ve oyunların ortak onay işareti. Ekran okuyucu görmez: durum yazıyla söylenir. */
export function Mark({ icon, visible, tone = 'inherit', size = 'sm', turn, delay = 0, settled }: MarkProps) {
  const t = useTokens();
  const hidden = [{ rotate: `${-t.tilt.mark}deg` }, { scale: t.scale.mark }];
  const straight = [{ rotate: '0deg' }, { scale: 1 }];
  const wait = visible ? delay : 0;
  return (
    <Animated.View
      aria-hidden
      style={[{ opacity: visible ? 1 : t.opacity.hidden, transform: turn || visible ? straight : hidden }, !settled && transitions([t.motion.fade, 'opacity', wait], [t.motion.check, 'transform', wait])]}
    >
      {/* `key`: ok her gelişinde yeniden döner. */}
      <Animated.View key={String(turn && visible)} style={turn && visible && !settled && animate([fullTurn, t.motion.icon, { delay }])}>
        <Icon icon={icon} size={size} tone={tone} />
      </Animated.View>
    </Animated.View>
  );
}
