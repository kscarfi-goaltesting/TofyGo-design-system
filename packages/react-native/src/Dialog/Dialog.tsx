import type { DialogProps as CoreDialogProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { ModalLayer } from '../internal/overlay.tsx';

export interface DialogProps extends CoreDialogProps, NativeProps {}

export function Dialog({ size = 'md', ...props }: DialogProps) {
  const t = useTokens();
  return <ModalLayer {...props} form="window" width={t.dialog.width[size]} />;
}
