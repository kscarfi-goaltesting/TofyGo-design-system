import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';
import type { FieldStatus, SoundName } from '@tofygo/core';
import { CheckIcon, MinusIcon, type IconData } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useEffects } from '../TofyProvider/context.ts';
import { cx } from './cx.ts';
import { Mark } from './Mark.tsx';

export type ChoiceSize = 'sm' | 'md' | 'lg';

export interface ChoiceBoxProps {
  /** Kutu birden çok seçim içindir, yuvarlak tek seçim için. */
  kind?: 'checkbox' | 'radio' | undefined;
  checked: boolean;
  /** Alt seçeneklerin bir kısmı işaretli: onay yerine çizgi. */
  indeterminate?: boolean | undefined;
  size?: ChoiceSize | undefined;
}

/** Seçimin çizimi: boş bir damga yeri ve üstüne basılan işaret. Durumu ekran okuyucuya yanındaki giriş ya da satır söyler. */
export function ChoiceBox({ kind = 'checkbox', checked, indeterminate = false, size = 'md' }: ChoiceBoxProps) {
  const filled = checked || indeterminate;
  return (
    <span className="tg-choice-box" data-kind={kind} data-size={size} aria-hidden="true">
      <span className="tg-state" data-visible={filled || undefined} />
      {kind === 'radio' ? (
        <span className="tg-mark tg-choice-box__dot" data-visible={filled || undefined} />
      ) : (
        <span className="tg-choice-box__marks">
          <Mark icon={CheckIcon} visible={checked && !indeterminate} size={size === 'lg' ? 'md' : 'sm'} />
          <Mark icon={MinusIcon} visible={indeterminate} size={size === 'lg' ? 'md' : 'sm'} />
        </span>
      )}
    </span>
  );
}

export interface ChoiceProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  type: 'checkbox' | 'radio';
  label: string;
  hideLabel?: boolean | undefined;
  description?: string | undefined;
  icon?: IconData | undefined;
  size?: ChoiceSize | undefined;
  status?: FieldStatus | undefined;
  onChange: (checked: boolean) => void;
  sound?: SoundName | undefined;
  /** Kutu, yuvarlak ya da anahtar. Yalnızca çizimdir. */
  control: ReactNode;
  /** Kutu yazıdan önce, anahtar sonra durur. */
  controlAt?: 'start' | 'end' | undefined;
  ref?: Ref<HTMLInputElement> | undefined;
}

/**
 * Seçilen satır: çizim, ad ve açıklama. Gerçek giriş satırın bütün üstünü kaplar ve görünmez;
 * dokunma, klavye, form ve ekran okuyucu onunla çalışır.
 */
export function Choice({ type, label, hideLabel, description, icon, size = 'md', status, checked, onChange, sound = 'select', control, controlAt = 'start', readOnly, id, className, 'aria-describedby': describedBy, ...input }: ChoiceProps) {
  const effects = useEffects();
  const auto = useId();
  const own = id ?? auto;
  const labelId = `${own}-label`;
  const descriptionId = `${own}-description`;
  const side = (
    <span className="tg-choice__control">
      {control}
      {icon && <Icon icon={icon} tone="primary" />}
    </span>
  );
  return (
    <label className={cx('tg-choice', 'tg-press', className)} data-size={size} data-status={status} data-control-at={controlAt} data-readonly={readOnly || undefined}>
      <input
        {...input}
        type={type}
        id={own}
        className="tg-choice__input"
        checked={checked}
        onChange={(event) => {
          // Salt okunur kutu tarayıcıda yoktur: değer verilmeyince React işareti yerine koyar.
          if (readOnly) return;
          effects.sound(sound);
          effects.haptic('tap');
          onChange(event.target.checked);
        }}
        aria-labelledby={labelId}
        aria-describedby={[description && descriptionId, describedBy].filter(Boolean).join(' ') || undefined}
        aria-readonly={(readOnly && type === 'checkbox') || undefined}
      />
      {controlAt === 'start' && side}
      <span className={cx('tg-choice__text', hideLabel && 'tg-hidden')}>
        <span id={labelId} className="tg-choice__label">
          {label}
        </span>
        {description && (
          <span id={descriptionId} className="tg-choice__description">
            {description}
          </span>
        )}
      </span>
      {controlAt === 'end' && side}
    </label>
  );
}
