import { Stack } from '@ds/ui';
import { useEffect, useRef, type ReactNode } from 'react';

/** İçindeki ilk butona basar: örneğin sürdüğü an ancak basınca görünür. İz kapanmadan yeniden basılır, görüntü her seferinde aynı çıkar. */
export function Trying({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Gerçek telefonda sayfa öğesi yoktur: buton orada ilk hâliyle durur.
    const press = () => root.current?.querySelector?.<HTMLElement>('button, [role="button"]')?.click();
    press();
    const timer = setInterval(press, 1000);
    return () => clearInterval(timer);
  }, []);
  return <Stack ref={root as never}>{children}</Stack>;
}
