import { useState } from 'react';
import { AlertDialogTexts, commonTexts, useConfirm, useMessages, type AlertDialogProps as CoreAlertDialogProps } from '@ds/core';
import { TrashIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { StatusIcon } from '../internal/field.tsx';
import { ModalLayer } from '../internal/overlay.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface AlertDialogProps extends CoreAlertDialogProps, WebProps<HTMLElement> {}

export function AlertDialog({ open, onOpenChange, confirmLabel, onConfirm, confirmIcon, cancelLabel, failedMessage, tone = 'danger', className, ...props }: AlertDialogProps) {
  const { failed } = useMessages(AlertDialogTexts);
  const { cancel: cancelText } = useMessages(commonTexts);
  useAdultOnly('AlertDialog', open);
  const { phase, confirm, cancel } = useConfirm({ open, onConfirm, onClose: () => onOpenChange(false) });
  // Kapanan pencere son görünüşüyle solar. Yeniden denerken hata satırının yeri kalır: buton parmağın altından kaymaz.
  const [look, setLook] = useState({ phase, tried: false });
  if (open && look.phase !== phase) setLook({ phase, tried: phase === 'failed' || (phase === 'busy' && look.tried) });
  const busy = look.phase === 'busy';
  const danger = tone === 'danger';
  const message = failedMessage ?? failed;
  return (
    <ModalLayer
      {...props}
      alert
      form="window"
      open={open}
      onOpenChange={cancel}
      firstFocus=".ds-alert-dialog__cancel"
      className={cx('ds-alert-dialog', className)}
      actions={
        <div className="ds-alert-dialog__foot">
          {look.tried && (
            <p className="ds-alert-dialog__failed" data-waiting={busy || undefined}>
              <StatusIcon status="danger" />
              {message}
            </p>
          )}
          {phase === 'failed' && <Announce urgent text={message} />}
          <div className="ds-alert-dialog__actions">
            <Button variant="secondary" disabled={busy} onPress={cancel} className="ds-alert-dialog__cancel">
              {cancelLabel ?? cancelText}
            </Button>
            {/* Kapanırken basılan Enter işi ikinci kez yapmaz. */}
            <Button
              variant={danger ? 'danger' : 'primary'}
              icon={confirmIcon ?? (danger ? TrashIcon : undefined)}
              moment={danger ? 'danger' : undefined}
              loading={busy}
              onPress={() => open && confirm()}
              className="ds-alert-dialog__confirm"
            >
              {confirmLabel}
            </Button>
          </div>
        </div>
      }
    />
  );
}
