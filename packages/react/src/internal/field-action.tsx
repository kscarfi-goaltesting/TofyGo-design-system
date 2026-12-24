import type { ControlSize } from '@tofygo/core';
import type { IconData } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { usePress } from './press.ts';

export interface FieldActionProps {
  icon: IconData;
  label: string;
  onPress: () => void;
  /** Kutunun boyu. Buton kutunun içine eşit payla oturur. */
  size: Exclude<ControlSize, 'xl'>;
  /** `step` zemini hep görünen buton: azalt ve artır. */
  look?: 'quiet' | 'step' | undefined;
  /** Kutunun hangi ucunda duruyor? `middle`: arkasından bir buton daha geliyor. */
  at?: 'start' | 'middle' | 'end' | undefined;
  inactive?: boolean | undefined;
  /** Klavyede aynı iş zaten yapılıyorsa Tab burada durmaz. Ekran okuyucu yine bulur. */
  skipTab?: boolean | undefined;
}

/** Alanın içindeki küçük buton. Fareyle basınca yazı alanı odağını yitirmez, telefonda klavye kapanmaz. */
export function FieldAction({ icon, label, onPress, size, look = 'quiet', at = 'end', inactive, skipTab }: FieldActionProps) {
  const { props } = usePress({ onPress, inactive });
  return (
    <button
      {...props}
      type="button"
      className="tg-field-action tg-press"
      data-size={size}
      data-look={look}
      data-at={at}
      data-disabled={inactive || undefined}
      aria-label={label}
      aria-disabled={inactive || undefined}
      tabIndex={skipTab ? -1 : undefined}
      onMouseDown={(event) => event.preventDefault()}
    >
      <Icon icon={icon} tone="inherit" />
    </button>
  );
}
