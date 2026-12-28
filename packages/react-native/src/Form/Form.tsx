import { use, useEffect, useEffectEvent, useRef } from 'react';
import { View, type HostInstance } from 'react-native';
import { FormContext, FormTexts, useForm, useFresh, useMessages, type FormProps as CoreFormProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { ErrorSummary } from '../ErrorSummary/ErrorSummary.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { moveFocus, useAnnounce } from '../internal/announce.ts';
import { RowContext, useWideItem } from '../internal/container.tsx';
import { FieldMessage } from '../internal/field.tsx';
import { MovingGroup, Opening } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { RevealContext } from '../internal/screen.ts';
import { SummaryTitleContext } from '../internal/summary-title.ts';

export interface FormProps extends CoreFormProps, NativeProps {}

export function Form({ label, children, actions, validate, onSubmit, errors, phase: given, savingMessage, savedMessage, failedMessage, testID, style, ref }: FormProps) {
  useAdultOnly('Form');
  const t = useTokens();
  const messages = useMessages(FormTexts);
  const wideItem = useWideItem();
  const reveal = use(RevealContext);
  const title = useRef<HostInstance>(null);
  const { phase, problems, listed, missed, scope } = useForm({ validate, onSubmit, errors, phase: given });

  // Tek hatada kişi doğrudan alanındadır. Çok hatada önce kaç şey olduğunu duyar.
  const goToFirst = useEffectEvent(() => {
    if (listed.length === 0) {
      scope.focus(problems[0]!.name);
      return;
    }
    reveal?.(title.current);
    moveFocus(title.current);
  });
  useEffect(() => {
    if (missed > 0) goToFirst();
  }, [missed]);

  const said = { idle: undefined, saving: savingMessage ?? messages.saving, saved: savedMessage ?? messages.saved, failed: failedMessage ?? messages.failed }[phase] || undefined;
  const turn = useFresh(said);
  const shown = useRef(false);
  useAnnounce(said, shown);
  return (
    <FormContext value={scope}>
      <MovingGroup>
        <View ref={ref} testID={testID} role="form" aria-label={label} style={[{ gap: t.form.gap }, wideItem, style]}>
          <SummaryTitleContext value={title}>
            <Opening of={listed.map(({ name }) => name).join()} gap={t.form.gap} side="after">
              {listed.length > 0 && <ErrorSummary errors={listed} />}
            </Opening>
          </SummaryTitleContext>
          {children}
          {(said !== undefined || actions) && (
            <View style={{ gap: t.form.actionsGap }}>
              <Opening of={said} gap={t.form.actionsGap} side="after">
                {said !== undefined && <FieldMessage message={said} status={phase === 'saved' ? 'correct' : phase === 'failed' ? 'danger' : 'default'} turn={turn} />}
              </Opening>
              {actions && (
                <RowContext value={true}>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.form.actionsGap }}>{actions}</View>
                </RowContext>
              )}
            </View>
          )}
        </View>
      </MovingGroup>
    </FormContext>
  );
}
