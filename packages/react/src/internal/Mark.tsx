import type { IconSize, IconTone } from '@tofygo/core';
import type { IconData } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { cx } from './cx.ts';

export interface MarkProps {
  icon: IconData;
  /** Görünürken `true`. İşaret hep çizilir ki yeri hazır olsun ve gelişi yarıda kesilebilsin. */
  visible: boolean;
  tone?: IconTone | undefined;
  size?: IconSize | undefined;
  /** Eğik gelmez, bir tur döner: "henüz değil" oku. */
  turn?: boolean | undefined;
  /** Bileşen ekrana zaten işaretli geldiyse hareket oynamaz; oynasın isteniyorsa `true`. */
  enter?: boolean | undefined;
  className?: string | undefined;
}

/** Checkbox, Card, AnswerOption, Stepper ve oyunların ortak onay işareti. Ekran okuyucu görmez: durum yazıyla söylenir. */
export function Mark({ icon, visible, tone = 'inherit', size = 'sm', turn, enter, className }: MarkProps) {
  return (
    <span className={cx('tg-mark', className)} data-visible={visible || undefined} data-turn={turn || undefined} data-enter={enter || undefined} aria-hidden="true">
      <Icon icon={icon} size={size} tone={tone} />
    </span>
  );
}
