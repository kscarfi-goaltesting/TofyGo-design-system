import { useId, type ReactNode } from 'react';
import { commonTexts, TextFieldTexts, useMessages, type ControlSize, type FieldProps } from '@tofygo/core';
import { CheckCircleIcon, NotYetIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTofy } from '../TofyProvider/context.ts';
import { useAdultOnly } from './adult-only.ts';
import { cx } from './cx.ts';

type FieldText = Pick<FieldProps, 'label' | 'hideLabel' | 'description' | 'message' | 'status' | 'optional'>;

/**
 * Alanın kimlikleri ve ekran okuyucuya söyledikleri. `aria` kutudaki girişe ya da gruba verilir.
 * `aria-invalid` yalnızca yetişkinde: okuyucu onu "geçersiz" diye söyler, çocuğa öyle denmez; sonucu mesajın kendisi anlatır.
 */
export function useField(props: FieldText & { id?: string | undefined }, also: { suffix?: boolean; extra?: boolean } = {}) {
  const auto = useId();
  const { audience } = useTofy();
  const id = props.id ?? auto;
  const ids = { control: id, label: `${id}-label`, description: `${id}-description`, suffix: `${id}-suffix`, message: `${id}-message`, extra: `${id}-extra` };
  const describedBy = [props.description && ids.description, also.suffix && ids.suffix, props.message && ids.message, also.extra && ids.extra].filter(Boolean).join(' ');
  return {
    ids,
    aria: {
      'aria-describedby': describedBy || undefined,
      'aria-invalid': (props.status === 'not-yet' && audience === 'adult') || undefined,
    },
  };
}

export interface FieldShellProps extends FieldText {
  ids: ReturnType<typeof useField>['ids'];
  /** Birden çok girişi olan alan: etiket `label` değil, grubun adıdır. */
  group?: boolean | undefined;
  /** Mesajın sağında duran kısa yazı. Örnek: kalan karakter. */
  aside?: ReactNode;
  className?: string | undefined;
  children: ReactNode;
}

/** Sonucun ikonu. Sonucu olmayan alanın cümlesi ikonsuzdur. */
export function StatusIcon({ status = 'default' }: Pick<FieldProps, 'status'>) {
  return status !== 'default' && <Icon icon={status === 'correct' ? CheckCircleIcon : NotYetIcon} tone={status} />;
}

/** Sonuç cümlesi ve ikonu. Boşken de sayfada durur; sonra gelen cümle ancak böyle duyurulur. */
export function FieldMessage({ id, message, status }: Pick<FieldProps, 'message' | 'status'> & { id: string }) {
  return (
    <span id={id} className="tg-field__message" aria-live="polite">
      {message && <StatusIcon status={status} />}
      {message}
    </span>
  );
}

/** Bütün alanların ortak iskeleti: etiket, açıklama, kutu, sonuç cümlesi. */
export function FieldShell({ ids, group, label, hideLabel, description, message, status, optional, aside, className, children }: FieldShellProps) {
  const messages = useMessages(commonTexts);
  const Label = group ? 'span' : 'label';
  return (
    <div className={cx('tg-field', className)}>
      <Label id={ids.label} htmlFor={group ? undefined : ids.control} className={hideLabel ? 'tg-hidden' : 'tg-field__label'}>
        {label}
        {optional && <span className="tg-field__optional"> {messages.optional}</span>}
      </Label>
      {description && (
        <span id={ids.description} className="tg-field__description">
          {description}
        </span>
      )}
      {children}
      <span className="tg-field__foot">
        <FieldMessage id={ids.message} message={message} status={status} />
        {aside}
      </span>
    </div>
  );
}

/** Kalan harf sayısı. Sınır yoksa bir şey çizilmez. */
export function CharactersLeft({ id, left }: { id: string; left: number | undefined }) {
  const messages = useMessages(TextFieldTexts);
  if (left === undefined) return null;
  const text = messages.charactersLeft(left);
  return (
    <>
      <span id={id} className="tg-field__aside">
        {text}
      </span>
      {/* Her harfte değil, yalnızca alan dolunca söylenir: yazılan harfin neden gelmediği anlaşılsın. */}
      <span className="tg-hidden" role="status">
        {left === 0 && text}
      </span>
    </>
  );
}

export interface FieldBoxProps {
  size?: ControlSize | undefined;
  status?: FieldProps['status'];
  disabled?: boolean | undefined;
  readOnly?: boolean | undefined;
  /** Birden çok satır: kutu yazıyla uzar. */
  multiline?: boolean | undefined;
  className?: string | undefined;
  children: ReactNode;
}

/** Girişin kutusu. İkona, birime ya da boşluğa basınca da yazı alanı odaklanır; `data-target` bu yüzden bütün kutudur. */
export function FieldBox({ size = 'md', status = 'default', disabled, readOnly, multiline, className, children }: FieldBoxProps) {
  useAdultOnly('xs', size === 'xs');
  return (
    <span
      className={cx('tg-field__box', className)}
      data-size={size}
      data-status={status}
      data-disabled={disabled || undefined}
      data-readonly={readOnly || undefined}
      data-multiline={multiline || undefined}
      data-target=""
      onMouseDown={(event) => {
        if (event.target instanceof Element && event.target.closest('input, textarea, button, a, [role="button"]')) return;
        const control = event.currentTarget.querySelector<HTMLElement>('.tg-field__control');
        if (!control) return;
        event.preventDefault();
        control.focus();
      }}
    >
      {children}
    </span>
  );
}
