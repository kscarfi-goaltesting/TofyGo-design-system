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

/**
 * İçindeki butona basar. Sonuç ancak basınca bilinir; bakan kişi onu görsün diye örnek bunu kendisi yapar.
 * "Copied" sözü 1,5 saniyede kalkar: kalkmadan yeniden basılır, ekran görüntüsü her seferinde aynı çıkar.
 * `refused` verilirse pano reddeder; o söz kendiliğinden kalkmaz, bir basış yeter.
 */
export function Pressed({ refused = false, children }: { refused?: boolean; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Gerçek telefonda sayfa öğesi yoktur: buton orada ilk hâliyle durur.
    const press = () => root.current?.querySelector?.<HTMLElement>('button, [role="button"]')?.click();
    press();
    if (refused) return undefined;
    const timer = setInterval(press, 1000);
    return () => clearInterval(timer);
  }, [refused]);
  return (
    <AppProvider clipboard={refused ? refuses : copies} player={silent}>
      <Stack ref={root as never}>{children}</Stack>
    </AppProvider>
  );
}
