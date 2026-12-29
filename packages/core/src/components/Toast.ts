import type { ReactNode } from 'react';
import type { IconData } from '@ds/icons';
import type { ToastQueue, ToastShowOptions } from '../logic/toast-queue.ts';
import type { AppProviderProps } from './AppProvider.ts';
import type { CommonProps, MessageTone, MessageVariant } from './shared.ts';

/** `useToast().show(...)` ile verilen haber. */
export interface ToastContent {
  /** Ne olduğu, bir cümle: "Report saved". */
  title: string;
  /** İkinci cümle: ne yapılacağı. */
  description?: string | undefined;
  /** Anlamı ve rengi. Rengin yanında hep ikon ya da kelime durur. `danger` kendiliğinden kapanmaz ve yalnızca yetişkin ekranında görünür. */
  tone?: MessageTone | 'neutral' | undefined;
  /**
   * Zemin. `neutral` her tonda aynı sakin zemindir, `tinted` zemini ve kenarı tonun rengine boyar. `danger` her zaman renklidir.
   * @default 'neutral'
   */
  variant?: MessageVariant | undefined;
  /** Verilmezse tonun kendi ikonu kullanılır. */
  icon?: IconData | undefined;
  /** Kalan süreyi altta kısalan çizgi gösterir. Yalnızca yetişkin ekranında çizilir: çocuk ekranında geri sayım yoktur. */
  showTime?: boolean | undefined;
  /** Haberin içindeki iş. Aynı iş ekranda da bulunur. */
  action?: { label: string; onPress: () => void } | undefined;
  /** Kime söyleniyor? `useToast`, onu çağıran ekranın kitlesini kendi yazar. React dışından gösterilen haberde uygulamanınki geçerlidir. */
  audience?: AppProviderProps['audience'];
}

/** Kısa haber. Aynı anda bir tane görünür; dokunulurken kapanmaz. */
export interface ToastProps extends CommonProps, Omit<ToastContent, 'audience'> {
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

/** Haberlerin çizildiği yer. Uygulamanın kökünde, AppProvider'ın içinde bir kez durur. */
export interface ToastProviderProps {
  /** Uygulamanın tamamı. Kökte bir kez, `AppProvider` içinde durur. */
  children: ReactNode;
  /** React dışından da haber göstermek için: `const toasts = createToastQueue<ToastContent>()`. */
  queue?: ToastQueue<ToastContent> | undefined;
}
