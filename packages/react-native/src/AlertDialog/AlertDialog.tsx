import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { AlertDialogTexts, commonTexts, useConfirm, useMessages, type AlertDialogProps as CoreAlertDialogProps } from '@ds/core';
import { TrashIcon, WarningIcon } from '@ds/icons';
import { useTokens } from '../AppProvider/context.ts';
import { Button } from '../Button/Button.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { announce } from '../internal/announce.ts';
import { BesideLine } from '../internal/line-box.tsx';
import { animate, fade } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { ModalLayer } from '../internal/overlay.tsx';

export interface AlertDialogProps extends CoreAlertDialogProps, NativeProps {}

export function AlertDialog({ open, onOpenChange, confirmLabel, onConfirm, confirmIcon, cancelLabel, failedMessage, tone = 'danger', ...props }: AlertDialogProps) {
  const t = useTokens();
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
  useEffect(() => {
    if (phase === 'failed') announce(message, false);
  }, [phase, message]);
  return (
    <ModalLayer
      {...props}
      alert
      form="window"
      width={t.alertDialog.width}
      open={open}
      onOpenChange={cancel}
      actions={
        // Hata satırı butonların hemen üstündedir: liste uzayıp kaysa da görünür.
        <View style={[styles.foot, { gap: t.overlay.gap }]}>
          {look.tried && (
            <Animated.View style={[styles.failed, { gap: t.alertDialog.gap }, busy ? { opacity: t.opacity.hidden } : animate([fade, t.motion.fade])]} aria-hidden={busy}>
              <BesideLine type={t.type.body}>
                <Icon icon={WarningIcon} tone="danger" />
              </BesideLine>
              <Text style={[t.type.body, styles.shrink, { color: t.text.danger }]}>{message}</Text>
            </Animated.View>
          )}
          {/* Sığmayan buton üst satıra çıkar: vazgeçmek her zaman en altta, parmağa yakındır. */}
          <View style={[styles.actions, { gap: t.overlay.gap }]}>
            <Button variant="secondary" disabled={busy} onPress={cancel}>
              {cancelLabel ?? cancelText}
            </Button>
            {/* Kapanırken gelen ikinci dokunuş işi yeniden yapmaz. */}
            <Button variant={danger ? 'danger' : 'primary'} icon={confirmIcon ?? (danger ? TrashIcon : undefined)} moment={danger ? 'danger' : undefined} loading={busy} onPress={() => open && confirm()}>
              {confirmLabel}
            </Button>
          </View>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  foot: { width: '100%' },
  failed: { flexDirection: 'row' },
  shrink: { flexShrink: 1 },
  actions: { flexDirection: 'row', flexWrap: 'wrap-reverse', justifyContent: 'flex-end' },
});
