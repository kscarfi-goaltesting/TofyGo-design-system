import { createContext, useContext, useEffect, useState } from 'react';
import { systemClock, type Clock } from './clock.ts';
import { reportCaught } from './promise.ts';
import { timing } from './timing.ts';

/** Metni panoya yazan işlev. */
export type WriteClipboard = (text: string) => unknown;

/** Panoya yazan parça. `AppProvider` verir; web'de verilmezse tarayıcının panosu kullanılır. */
export const ClipboardContext = createContext<WriteClipboard | null>(null);

/** Kopyalamanın anı. */
export type CopyPhase = 'idle' | 'copied' | 'failed';

/** `useCopy` ayarları. */
export interface CopyOptions {
  value: string;
  /** Sağlayıcıda pano yoksa kullanılan. */
  fallback?: WriteClipboard | undefined;
  onCopied?: (() => void) | undefined;
  clock?: Clock | undefined;
}

/** Metni panoya yazar. "Copied" sözü kendiliğinden kalkar; "olmadı" sözü yeniden denenene kadar durur. */
export function useCopy({ value, fallback, onCopied, clock = systemClock }: CopyOptions) {
  const write = useContext(ClipboardContext) ?? fallback;
  const [held, setHeld] = useState<{ phase: CopyPhase; turn: number }>({ phase: 'idle', turn: 0 });
  const to = (phase: CopyPhase) => setHeld((last) => ({ phase, turn: last.turn + 1 }));
  useEffect(() => {
    if (held.phase !== 'copied') return;
    const timer = clock.setTimeout(() => setHeld((last) => ({ phase: 'idle', turn: last.turn })), timing.copied);
    return () => clock.clearTimeout(timer);
  }, [held, clock]);
  return {
    phase: held.phase,
    copy: async () => {
      // Yeniden denenirken eski söz kalkar: ikinci sonuç da görülür ve okunur.
      to('idle');
      try {
        if (!write) throw new Error('Pano yok: AppProvider\'a `clipboard` ver.');
        await write(value);
      } catch (error) {
        to('failed');
        return reportCaught(error);
      }
      to('copied');
      onCopied?.();
    },
  };
}
