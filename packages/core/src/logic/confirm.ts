import { useEffect, useRef, useState } from 'react';
import { isPromise, reportCaught } from './promise.ts';

/** Onay penceresinin anı. `failed`: iş yapılamadı, pencere açık kalır. */
export type ConfirmPhase = 'idle' | 'busy' | 'failed';

/** `useConfirm` ayarları. */
export interface ConfirmOptions {
  /** Pencere açık mı? Yeniden açılınca önceki hata kalkar. */
  open: boolean;
  onConfirm: () => void | Promise<void>;
  /** Vazgeçilince ya da iş bitince. */
  onClose: () => void;
}

/** İş bitene kadar pencereyi açık tutar. Sürerken ne ikinci kez onaylanır ne vazgeçilir. */
export function useConfirm({ open, onConfirm, onClose }: ConfirmOptions) {
  const [phase, setPhase] = useState<ConfirmPhase>('idle');
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open && phase === 'failed') setPhase('idle');
  }
  // Butonlar pencere kapanırken bir an daha görünür. O sırada gelen ikinci basış işi yeniden yapmaz.
  const isOpen = useRef(open);
  useEffect(() => {
    isOpen.current = open;
  }, [open]);
  const close = () => {
    setPhase('idle');
    onClose();
  };
  return {
    phase,
    confirm: () => {
      if (phase === 'busy' || !isOpen.current) return;
      const task = onConfirm();
      if (!isPromise(task)) {
        close();
        return;
      }
      setPhase('busy');
      task.then(close, (error: unknown) => {
        setPhase('failed');
        reportCaught(error);
      });
    },
    cancel: () => {
      if (phase !== 'busy') close();
    },
  };
}
