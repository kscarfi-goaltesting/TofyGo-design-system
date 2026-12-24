import { useState } from 'react';
import { useControllableState } from './controllable.ts';

/** `useTabs` ayarları. */
export interface TabsOptions {
  tabs: readonly { id: string; disabled?: boolean | undefined }[];
  value?: string | undefined;
  defaultValue?: string | undefined;
  onChange?: ((id: string) => void) | undefined;
}

/** Seçili sekme ve açılmış paneller. Hiç açılmayan sekmenin içeriği çizilmez; bir kez açılan, gizlenince hâlini korur. */
export function useTabs({ tabs, value, defaultValue, onChange }: TabsOptions) {
  const first = tabs.find((tab) => !tab.disabled)?.id ?? '';
  const [held, setHeld] = useControllableState({ value, defaultValue: defaultValue ?? first, onChange });
  // Seçili sekme listeden çıktıysa açık olan ilk sekme gösterilir.
  const active = tabs.some((tab) => tab.id === held) ? held : first;
  const [seen, setSeen] = useState<readonly string[]>([active]);
  if (!seen.includes(active)) setSeen([...seen, active]);
  return {
    active,
    select: setHeld,
    isSeen: (id: string) => id === active || seen.includes(id),
    /** Sekme bir kez değiştiyse panel belirerek gelir; ekranla birlikte gelen panel belirmez. */
    hasMoved: seen.length > 1,
  };
}
