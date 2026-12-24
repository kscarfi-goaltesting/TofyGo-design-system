import type { ReactNode } from 'react';
import type { IconData } from '@tofygo/icons';
import type { ToastQueue, ToastShowOptions } from '../logic/toast-queue.ts';
import type { CommonProps, MessageTone } from './shared.ts';

/** `useToast().show(...)` ile verilen haber. */
export interface ToastContent {
  /** Ne olduğu, bir cümle: "Report saved". */
  title: string;
  /** İkinci cümle: ne yapılacağı. */
  description?: string | undefined;
  /** Anlamı ve rengi. Rengin yanında hep ikon ya da kelime durur. */
  tone?: Exclude<MessageTone, 'critical'> | 'neutral' | undefined;
  /** Verilmezse tonun kendi ikonu kullanılır. */
  icon?: IconData | undefined;
  /** Haberin içindeki iş. Aynı iş ekranda da bulunur. */
  action?: { label: string; onPress: () => void } | undefined;
}

/** Kısa haber. Aynı anda bir tane görünür; dokunulurken kapanmaz. */
export interface ToastProps extends CommonProps, ToastContent {
  /** Kapatma butonuna basılınca. */
  onClose?: (() => void) | undefined;
}

/** `useToast()` ile gelenler. */
export interface ToastActions {
  /** Haberi gösterir ve kimliğini döner. Ekranda başka bir haber varsa sıraya girer. */
  show: (content: ToastContent, options?: ToastShowOptions) => string;
  /** Kimliği verilen haberi, verilmezse ekrandakini kapatır. */
  dismiss: (id?: string) => void;
}

/** Haberlerin çizildiği yer. Uygulamanın kökünde, TofyProvider'ın içinde bir kez durur. */
export interface ToastProviderProps {
  /** Uygulamanın tamamı. Kökte bir kez, `TofyProvider` içinde durur. */
  children: ReactNode;
  /** React dışından da haber göstermek için: `const toasts = createToastQueue<ToastContent>()`. */
  queue?: ToastQueue<ToastContent> | undefined;
}
