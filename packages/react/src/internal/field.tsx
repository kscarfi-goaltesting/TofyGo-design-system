import { useId, type ComponentPropsWithRef, type ReactNode, type Ref } from 'react';
import { commonTexts, TextFieldTexts, useMessages, warnOnce, type ControlSize, type FieldProps, type ShapedProps } from '@ds/core';
import { CheckCircleIcon, NotYetIcon, WarningIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useApp } from '../AppProvider/context.ts';
import { useAdultOnly } from './adult-only.ts';
import { cx } from './cx.ts';
import { moving } from './moving.ts';
import { usePill } from './pill.ts';
import { useMergedRef } from './refs.ts';

type FieldText = Pick<FieldProps, 'label' | 'hideLabel' | 'description' | 'message' | 'status' | 'optional'>;

/**
 * Alanın kimlikleri ve ekran okuyucuya söyledikleri. `aria` kutudaki girişe ya da gruba verilir.
 * `aria-invalid` yalnızca `danger` sonucunda: okuyucu onu "geçersiz" diye söyler, çocuğa öyle denmez; sonucu mesajın kendisi anlatır.
 */
export function useField(props: FieldText & { id?: string | undefined }, also: { suffix?: boolean; extra?: boolean } = {}) {
  const auto = useId();
  const { status, message } = props;
  useStatusRules(status, message);
  const id = props.id ?? auto;
  const ids = { control: id, label: `${id}-label`, description: `${id}-description`, suffix: `${id}-suffix`, message: `${id}-message`, extra: `${id}-extra` };
  const describedBy = [props.description && ids.description, also.suffix && ids.suffix, message && ids.message, also.extra && ids.extra].filter(Boolean).join(' ');
  return {
    ids,
    aria: {
      'aria-describedby': describedBy || undefined,
      'aria-invalid': status === 'danger' || undefined,
    },
  };
}

/** Alanın kendi bulduğu hatanın sonucu: yetişkinde kırmızı, çocukta "henüz değil". */
export const useWrongStatus = () => (useApp().audience === 'adult' ? 'danger' : 'not-yet');

/** Sonucun kuralları: kırmızı yalnızca yetişkinindir ve hiç cümlesiz kalmaz; yetişkinin formunda `not-yet` yazılmaz. */
export function useStatusRules(status: FieldProps['status'], message: string | undefined): void {
  const wrong = useWrongStatus();
  useAdultOnly('danger', status === 'danger');
  warnOnce(status === 'not-yet' && wrong === 'danger' && 'field:not-yet', 'Yetişkinin formunda hata `status="danger"` ile gösterilir. `not-yet` çocuğun cevabı içindir.');
  warnOnce(status === 'danger' && !message && 'field:message', 'Kırmızı kenar tek başına bir şey söylemez: `message` ile ne yapılacağını yaz.');
}

export interface FieldShellProps extends FieldText {
  ids: ReturnType<typeof useField>['ids'];
  /** Alanın formdaki adı (`useFormProps`). */
  formKey?: string | undefined;
  /** Birden çok girişi olan alan: etiket `label` değil, grubun adıdır. */
  group?: boolean | undefined;
  /** Mesajın sağında duran kısa yazı. Örnek: kalan karakter. */
  aside?: ReactNode;
  /** Boyu içindekinden gelir: yan yana dizide kalan yeri almaz. Örnek: sayı, tarih, kod kutuları. */
  hug?: boolean | undefined;
  className?: string | undefined;
  children: ReactNode;
  /** Kutunun dışında değişen satırları olan alan `moving` verir. */
  ref?: Ref<HTMLDivElement> | undefined;
}

const statusIcons = { correct: CheckCircleIcon, 'not-yet': NotYetIcon, danger: WarningIcon };

/** Sonucun ikonu, cümlenin ilk satırının ortasında. Sonucu olmayan alanın cümlesi ikonsuzdur. */
export function StatusIcon({ status = 'default' }: Pick<FieldProps, 'status'>) {
  return status !== 'default' && <Icon icon={statusIcons[status]} tone={status} className="ds-status-icon" />;
}

const said = moving('.ds-field__said, .ds-status-icon', { opens: true });

/** Sonuç cümlesi ve ikonu. Boşken de sayfada durur; sonra gelen cümle ancak böyle duyurulur. */
export function FieldMessage({ message, status, className, ref, ...root }: Pick<FieldProps, 'message' | 'status'> & ComponentPropsWithRef<'span'>) {
  return (
    <span {...root} ref={useMergedRef(said, ref)} className={cx('ds-field__message', className)} aria-live="polite">
      {message && (
        <span key={message} className="ds-field__said" data-status={status}>
          <StatusIcon status={status} />
          <span className="ds-field__words">{message}</span>
        </span>
      )}
    </span>
  );
}

/** Alanın adı ve boş bırakılabiliyorsa yanındaki söz. Göstereceği kontrol yoksa `label` değil, adı taşıyan yazıdır. */
export function FieldLabel({ optional, children, ref, ...label }: ComponentPropsWithRef<'label'> & Pick<FieldProps, 'optional'>) {
  const messages = useMessages(commonTexts);
  const Element = label.htmlFor === undefined ? 'span' : 'label';
  return (
    <Element {...label} ref={ref}>
      {children}
      {optional && <span className="ds-field__optional"> {messages.optional}</span>}
    </Element>
  );
}

/** Bütün alanların ortak iskeleti: etiket, açıklama, kutu, sonuç cümlesi. */
export function FieldShell({ ids, formKey, group, label, hideLabel, description, message, status, optional, aside, hug, className, children, ref }: FieldShellProps) {
  return (
    <div ref={ref} data-field={formKey} className={cx('ds-field', !hug && 'ds-wide', className)}>
      <FieldLabel id={ids.label} htmlFor={group ? undefined : ids.control} optional={optional} className={hideLabel ? 'ds-hidden' : 'ds-field__label'}>
        {label}
      </FieldLabel>
      {description && (
        <span id={ids.description} className="ds-field__description">
          {description}
        </span>
      )}
      {children}
      <span className="ds-field__foot">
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
      <span id={id} className="ds-field__aside">
        {text}
      </span>
      {/* Her harfte değil, yalnızca alan dolunca söylenir: yazılan harfin neden gelmediği anlaşılsın. */}
      <span className="ds-hidden" role="status">
        {left === 0 && text}
      </span>
    </>
  );
}

export interface FieldBoxProps extends ShapedProps {
  size?: ControlSize | undefined;
  status?: FieldProps['status'];
  disabled?: boolean | undefined;
  readOnly?: boolean | undefined;
  /** Birden çok satır: kutu yazıyla uzar, köşesi hep markanın köşe ölçeğindedir. */
  multiline?: boolean | undefined;
  /** İçinde satır satır dizilen etiketler var: kutu onlarla kayarak uzar. Yazıyla uzayan kutu beklemez, yazılan satır hemen görünür. */
  tags?: boolean | undefined;
  className?: string | undefined;
  children: ReactNode;
}

const actions = moving('.ds-field-action');
const tagged = moving('.ds-field-action, .ds-tag-input__tag', { opens: true, wraps: true });

/** Girişin kutusu. İkona, birime ya da boşluğa basınca da yazı alanı odaklanır; `data-target` bu yüzden bütün kutudur. */
export function FieldBox({ size = 'md', shape, status = 'default', disabled, readOnly, multiline, tags, className, children }: FieldBoxProps) {
  useAdultOnly('xs', size === 'xs');
  const pill = usePill(shape);
  return (
    <span
      ref={tags ? tagged : actions}
      className={cx('ds-field__box', !multiline && pill, className)}
      data-size={size}
      data-status={status}
      data-disabled={disabled || undefined}
      data-readonly={readOnly || undefined}
      data-multiline={multiline || undefined}
      data-target=""
      onMouseDown={(event) => {
        if (event.target instanceof Element && event.target.closest('input, textarea, button, a, [role="button"]')) return;
        const control = event.currentTarget.querySelector<HTMLElement>('.ds-field__control');
        if (!control) return;
        event.preventDefault();
        control.focus();
      }}
    >
      {children}
    </span>
  );
}
