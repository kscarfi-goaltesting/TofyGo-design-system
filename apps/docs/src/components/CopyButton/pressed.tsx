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
 * "Copied" sözü 1,5 saniyede kalkar. Örnekte kalkmaz: basılan an süresi uzatılır, söz görününce geri konur.
 * `refused` verilirse pano reddeder; o söz kendiliğinden kalkmaz.
 */
export function Pressed({ refused = false, children }: { refused?: boolean; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Gerçek telefonda sayfa öğesi yoktur: buton orada ilk hâliyle durur.
    const button = root.current?.querySelector?.<HTMLElement>('button, [role="button"]');
    if (!button) return;
    const last = timing as { copied: number };
    let timer: ReturnType<typeof setTimeout> | undefined;
    const back = () => {
      last.copied = copied;
    };
    // Yavaş bilgisayarda söz geç gelir: süre saate göre değil, buton değiştikten sonra geri konur.
    const drawn = new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(back, 200);
    });
    drawn.observe(root.current!, { subtree: true, childList: true, attributes: true, characterData: true });
    last.copied = forever;
    button.click();
    return () => {
      drawn.disconnect();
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
