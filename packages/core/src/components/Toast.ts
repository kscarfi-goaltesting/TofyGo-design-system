import type { IconData } from '@tofygo/icons';
import type { CommonProps, MessageTone } from './shared.ts';

/** `useToast().show(...)` ile verilen haber. */
export interface ToastContent {
  /** Ne olduğu, bir cümle: "Report saved". */
  title: string;
  description?: string | undefined;
  tone?: Exclude<MessageTone, 'critical'> | 'neutral' | undefined;
  icon?: IconData | undefined;
  /** Haberin içindeki iş. Aynı iş ekranda da bulunur. */
  action?: { label: string; onPress: () => void } | undefined;
}

/** Kısa haber. Aynı anda bir tane görünür; dokunulurken kapanmaz. */
export interface ToastProps extends CommonProps, ToastContent {
  /** Kapatma butonuna basılınca. */
  onClose?: (() => void) | undefined;
}
