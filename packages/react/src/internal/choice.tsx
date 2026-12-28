import { useId, useRef, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';
import { useMoment, type CheckboxGroupProps, type FieldStatus, type MomentName } from '@ds/core';
import { CheckIcon, MinusIcon, type IconData } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { cx } from './cx.ts';
import { useDisabled } from './disabled.ts';
import { FieldShell, useField } from './field.tsx';
import { choiceForms, useFit } from './fit.ts';
import { useFormField } from './form-field.ts';
import { useFormProps } from './form-props.ts';
import { Mark } from './Mark.tsx';
import type { WebFieldProps, WebProps } from './web-props.ts';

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
    <span className="ds-choice-box" data-kind={kind} data-size={size} aria-hidden="true">
      <span className="ds-state" data-visible={filled || undefined} />
      {kind === 'radio' ? (
        <span className="ds-mark ds-choice-box__dot" data-visible={filled || undefined} />
      ) : (
        <span className="ds-choice-box__marks">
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
  moment?: MomentName | undefined;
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
export function Choice({ type, label, hideLabel, description, icon, size = 'md', status, checked, onChange, moment: name = 'select', control, controlAt = 'start', readOnly, id, className, 'aria-describedby': describedBy, ...input }: ChoiceProps) {
  const moment = useMoment();
  const auto = useId();
  const own = id ?? auto;
  const labelId = `${own}-label`;
  const descriptionId = `${own}-description`;
  const side = (
    <span className="ds-choice__control">
      {control}
      {icon && <Icon icon={icon} tone="primary" />}
    </span>
  );
  return (
    <label className={cx('ds-choice', 'ds-press', className)} data-size={size} data-status={status} data-control-at={controlAt} data-bare={hideLabel || undefined} data-readonly={readOnly || undefined}>
      <input
        {...input}
        type={type}
        id={own}
        className="ds-choice__input"
        checked={checked}
        onChange={(event) => {
          // Salt okunur kutu tarayıcıda yoktur: değer verilmeyince React işareti yerine koyar.
          if (readOnly) return;
          onChange(event.target.checked);
          // An değişiklikten sonra istenir: efektleri açan anahtarın kendi sesi de duyulur.
          moment(name);
        }}
        aria-labelledby={labelId}
        aria-describedby={[description && descriptionId, describedBy].filter(Boolean).join(' ') || undefined}
        aria-readonly={(readOnly && type === 'checkbox') || undefined}
      />
      {controlAt === 'start' && side}
      <span className={cx('ds-choice__text', hideLabel && 'ds-hidden')}>
        <span id={labelId} className="ds-choice__label">
          {label}
        </span>
        {description && (
          <span id={descriptionId} className="ds-choice__description">
            {description}
          </span>
        )}
      </span>
      {controlAt === 'end' && side}
    </label>
  );
}

export interface ChoiceGroupProps extends Omit<CheckboxGroupProps, 'value' | 'defaultValue' | 'onChange'>, WebProps<HTMLFieldSetElement>, WebFieldProps {
  type: ChoiceProps['type'];
  isPicked: (value: string) => boolean;
  onPick: (value: string) => void;
  /** Form sıfırlandı. */
  onReset: () => void;
  /** Seçeneklerden önce duran görünmeyen girişler. */
  children?: ReactNode;
}

/** RadioGroup ve CheckboxGroup'un ortak gövdesi. Klavye, tek Tab durağı ve form değeri tarayıcının kendi girişlerindendir. */
export function ChoiceGroup({ type, options, isPicked, onPick, onReset, children, orientation = 'vertical', size = 'md', disabled: off, readOnly, name, form, required, testID, className, id, ref, ...given }: ChoiceGroupProps) {
  const disabled = useDisabled(off);
  const field = useFormProps({ ...given, id, name, onChange: onPick });
  const { ids, aria } = useField(field);
  const row = useRef<HTMLFieldSetElement>(null);
  useFit(row, choiceForms, orientation === 'horizontal');
  const radio = type === 'radio';
  // Radyo grubu sonucu bir kez, grubun kendisiyle söyler. Kutuların grubu bunu taşıyamaz, her kutu kendisi söyler.
  const invalid = { 'aria-invalid': aria['aria-invalid'] };
  return (
    <FieldShell {...field} ids={ids} group hug className={className}>
      <fieldset
        ref={useFormField(onReset, [row, ref])}
        form={form}
        id={ids.control}
        className="ds-choices"
        aria-labelledby={ids.label}
        aria-describedby={aria['aria-describedby']}
        {...(radio && { ...invalid, role: 'radiogroup', 'aria-readonly': readOnly || undefined, 'aria-required': required || undefined })}
        disabled={disabled}
        data-orientation={orientation}
        data-status={field.status}
        data-testid={testID}
      >
        {children}
        {options.map(({ value, label, description, icon, disabled: closed }) => (
          <Choice
            key={value}
            {...(!radio && invalid)}
            type={type}
            label={label}
            description={description}
            icon={icon}
            size={size}
            status={field.status}
            checked={isPicked(value)}
            onChange={() => field.onChange?.(value)}
            control={<ChoiceBox kind={type} checked={isPicked(value)} size={size} />}
            disabled={closed}
            readOnly={readOnly}
            name={name}
            form={form}
            required={required}
            value={value}
          />
        ))}
      </fieldset>
    </FieldShell>
  );
}
