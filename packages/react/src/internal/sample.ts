import { useRef, useState } from 'react';
import { timing, type SoundChannel, type SoundSettingsStore } from '@ds/core';
import { usePlaying } from './playing.ts';

/** Buton inmeyen dosyayı en çok bu kadar bekler, ms. */
const patience = 10_000;

interface Asked {
  count: number;
  channel?: SoundChannel | undefined;
  length?: number | undefined;
  /** Örneğin dosyası yolda. */
  waiting?: boolean | undefined;
}

/** Kanalın örneğini çaldırır. `playing` örnek bitene kadar doğrudur; duyulmayan örnekte buton kısa bir an cevap verir. */
export function useSample(store: SoundSettingsStore | undefined): { playing: SoundChannel | undefined; play: (channel: SoundChannel) => void } {
  const [asked, setAsked] = useState<Asked>({ count: 0 });
  const turn = useRef(0);
  const { playing } = usePlaying(asked.count || null, asked.waiting ? patience : asked.length || timing.copied);
  return {
    playing: playing ? asked.channel : undefined,
    play(channel) {
      const mine = ++turn.current;
      const show = (next: Omit<Asked, 'count'>) => setAsked(({ count }) => ({ ...next, count: count + 1 }));
      const length = store?.preview(channel);
      if (typeof length !== 'object') return show({ channel, length });
      // Dosya inerken buton oynar durur; ses başlayınca süresi onunkidir. Ses gelmezse buton da durur.
      show({ channel, waiting: true });
      void length.then((ready) => {
        if (mine === turn.current) show(ready > 0 ? { channel, length: ready } : {});
      });
    },
  };
}
