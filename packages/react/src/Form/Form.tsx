import { useEffect, useEffectEvent, useRef } from 'react';
import { FormContext, FormTexts, useForm, useMessages, type FormErrors, type FormProps as CoreFormProps } from '@ds/core';
import { ErrorSummary } from '../ErrorSummary/ErrorSummary.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { cx } from '../internal/cx.ts';
import { FieldMessage } from '../internal/field.tsx';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface FormProps extends CoreFormProps, WebProps<HTMLFormElement> {}

/** `required` yazılıp boş kalan ya da yarım yazılan alanlar. Hazır alan kökünde adını taşır (`data-field`), kendi alanını kuranın girişi `name`iyle bulunur. Biçim denetimi `validate` işidir. */
const missingIn = (form: HTMLFormElement | null, required: string): FormErrors =>
  Object.fromEntries(
    [...(form?.elements ?? [])].flatMap((element) => {
      const { name, validity, validationMessage } = element as HTMLInputElement;
      const key = element.closest<HTMLElement>('[data-field]')?.dataset.field ?? name;
      return key && (validity?.valueMissing || validity?.customError) ? [[key, validity.customError ? validationMessage : required]] : [];
    }),
  );

export function Form({ label, children, actions, validate, onSubmit, errors, phase: given, savingMessage, savedMessage, failedMessage, testID, className, id, ref }: FormProps) {
  useAdultOnly('Form');
  const messages = useMessages(FormTexts);
  const root = useRef<HTMLFormElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const { phase, problems, listed, missed, scope, submit } = useForm({ validate, check: () => missingIn(root.current, messages.required), onSubmit, errors, phase: given });

  // Tek hatada kişi doğrudan alanındadır. Çok hatada önce kaç şey olduğunu duyar.
  const goToFirst = useEffectEvent(() => (listed.length > 0 ? summary.current?.focus() : scope.focus(problems[0]!.name)));
  useEffect(() => {
    if (missed > 0) goToFirst();
  }, [missed]);

  const said = { idle: undefined, saving: savingMessage ?? messages.saving, saved: savedMessage ?? messages.saved, failed: failedMessage ?? messages.failed }[phase];
  return (
    <FormContext value={scope}>
      <form
        ref={useMergedRef(root, ref)}
        id={id}
        aria-label={label}
        noValidate
        className={cx('ds-form', 'ds-wide', className)}
        data-testid={testID}
        onSubmit={(event) => {
          event.preventDefault();
          // Pencerenin içindeki form, sayfadaki formu da göndermesin: React olayı sayfa ağacından değil bileşen ağacından kabarır.
          event.stopPropagation();
          submit();
        }}
      >
        <ErrorSummary ref={summary} errors={listed} />
        {children}
        <div className="ds-form__foot">
          <FieldMessage message={said} status={phase === 'saved' ? 'correct' : phase === 'failed' ? 'danger' : 'default'} />
          {actions && <div className="ds-form__actions">{actions}</div>}
        </div>
      </form>
    </FormContext>
  );
}
