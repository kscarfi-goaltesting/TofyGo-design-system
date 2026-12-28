import { PlayerContext, soundChannels, type Player, type SoundChannel, type SoundSettingsStore } from '@ds/core';
import { AppProvider } from '@ds/ui';
import { use, useState, type ReactNode } from 'react';

type On = Partial<Record<SoundChannel, boolean>>;

function createSettings(on: On, missing: readonly SoundChannel[], absent: readonly SoundChannel[], preview: SoundSettingsStore['preview']): SoundSettingsStore {
  let values = { effects: false, haptics: false, music: false, ...on };
  const listeners = new Set<() => void>();
  return {
    get: () => values,
    set(change) {
      values = { ...values, ...change };
      listeners.forEach((listener) => listener());
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    preview,
    channels: soundChannels.filter((channel) => !missing.includes(channel) && !absent.includes(channel)),
    missing,
  };
}

export interface PretendPlayerProps {
  /** Açık başlayan kanallar. Yazılmazsa sayfanın gerçek oynatıcısı kullanılır. */
  on?: On | undefined;
  /** Bu cihazın yapamadığı kanallar. */
  missing?: readonly SoundChannel[] | undefined;
  /** Bu uygulamada hiç olmayan kanallar. */
  absent?: readonly SoundChannel[] | undefined;
  /** Örnek kendi butonuna basıyor: sayfada ses duyulmaz. */
  silent?: boolean | undefined;
  children: ReactNode;
}

/** Hikâyenin oynatıcısı. Hangi kanalın açık olduğu hikâyenindir, duyulan ses sayfanın oynatıcısından gelir. */
export function PretendPlayer({ on, missing = [], absent = [], silent = false, children }: PretendPlayerProps) {
  const page = use(PlayerContext);
  const [player] = useState<Player>(() => {
    const heard = silent ? null : page;
    return { play: (moment) => heard?.play(moment) ?? 0, stop: () => heard?.stop?.(), settings: createSettings(on ?? {}, missing, absent, (channel) => heard?.settings?.preview(channel) ?? 0) };
  });
  if (!on && page?.settings) return children;
  return <AppProvider player={player}>{children}</AppProvider>;
}
