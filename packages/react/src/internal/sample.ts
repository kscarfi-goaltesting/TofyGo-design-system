import { useState } from 'react';
import { timing, type SoundChannel, type SoundSettingsStore } from '@ds/core';
import { usePlaying } from './playing.ts';

/** Kanalın örneğini çaldırır. `playing` örnek bitene kadar doğrudur; duyulmayan örnekte buton kısa bir an cevap verir. */
export function useSample(store: SoundSettingsStore | undefined): { playing: SoundChannel | undefined; play: (channel: SoundChannel) => void } {
  const [asked, setAsked] = useState<{ channel?: SoundChannel; count: number; length?: number }>({ count: 0 });
  const { playing } = usePlaying(asked.count || null, asked.length || timing.copied);
  return {
    playing: playing ? asked.channel : undefined,
    play(channel) {
      const length = store?.preview(channel);
      setAsked(({ count }) => ({ channel, count: count + 1, ...(length && { length }) }));
    },
  };
}
