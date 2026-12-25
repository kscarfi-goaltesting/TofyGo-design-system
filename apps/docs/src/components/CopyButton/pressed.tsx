import { timing } from '@ds/core';
import { AppProvider, Stack } from '@ds/ui';
import { useEffect, useRef, type ReactNode } from 'react';

/** Örnek kendi butonuna bastığı için ses istemez. */
const silent = { play: () => 0 };
const copies = () => {};
/** Pano bilerek reddeder. Bileşen hatayı konsola yazar; örneğinki gerçek hata sanılmasın diye o tek satır susturulur. */
const refuses = () => {
  const { error } = console;
  console.error = () => {
    console.error = error;
  };
  return Promise.reject(new Error('Pano kapalı.'));
};

const { copied } = timing;
const forever = 2 ** 31 - 1;

/**
 * İçindeki butona bir kez basar. Sonuç ancak basınca bilinir; bakan kişi onu görsün diye örnek bunu kendisi yapar.
 * "Copied" sözü 1,5 saniyede kalkar. Örnekte kalkmaz: basılan an süresi uzatılır, hemen ardından geri konur.
 * `refused` verilirse pano reddeder; o söz kendiliğinden kalkmaz.
 */
export function Pressed({ refused = false, children }: { refused?: boolean; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const last = timing as { copied: number };
    const back = () => {
      last.copied = copied;
    };
    last.copied = forever;
    // Gerçek telefonda sayfa öğesi yoktur: buton orada ilk hâliyle durur.
    root.current?.querySelector?.<HTMLElement>('button, [role="button"]')?.click();
    const timer = setTimeout(back, 200);
    return () => {
      clearTimeout(timer);
      back();
    };
  }, []);
  return (
    <AppProvider clipboard={refused ? refuses : copies} player={silent}>
      <Stack ref={root as never}>{children}</Stack>
    </AppProvider>
  );
}
