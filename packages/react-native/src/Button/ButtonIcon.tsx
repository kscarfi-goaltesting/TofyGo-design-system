import Animated from 'react-native-reanimated';
import type { IconData } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { transition } from '../internal/motion.ts';
import { useTrigger } from '../internal/trigger.tsx';

/** Butonun ikonu basınca kendi hareketini bir kez oynar. Menüyü açan butonun oku oynamaz: menü açıkken yukarı bakar, kapanınca döner. */
export function ButtonIcon({ icon, presses, playing }: { icon: IconData; presses: number; playing?: boolean | undefined }) {
  const t = useTokens();
  const isOpen = useTrigger()?.props?.['aria-expanded'];
  if (icon.motion !== 'toggle') return <Icon icon={icon} tone="inherit" playing={playing} playKey={presses} />;
  return (
    <Animated.View style={[{ transform: [{ rotate: isOpen ? '180deg' : '0deg' }] }, transition(t.motion.open, 'transform')]}>
      <Icon icon={icon} tone="inherit" />
    </Animated.View>
  );
}
