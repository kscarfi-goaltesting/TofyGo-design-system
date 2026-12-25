import type { IconData } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';

/** Butonun ikonu basınca kendi hareketini bir kez oynar. Menüyü açan butonun oku oynamaz: menü açıkken yukarı bakar, kapanınca döner. */
export const ButtonIcon = ({ icon, presses, playing }: { icon: IconData; presses: number; playing?: boolean | undefined }) =>
  icon.motion === 'toggle' ? <Icon icon={icon} tone="inherit" className="ds-button__arrow" /> : <Icon icon={icon} tone="inherit" playing={playing} playKey={presses} />;
