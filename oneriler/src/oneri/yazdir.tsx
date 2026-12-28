import { useLayoutEffect, useRef, useState, type ComponentType } from 'react';
import { ToastProvider } from '@ds/ui';
import { TeacherPanel, type TeacherPanelProps } from '@ekranlar/TeacherPanel/TeacherPanel.tsx';
import meta from '@ekranlar/TeacherPanel/TeacherPanel.stories.tsx';
import { useOyna } from '../ortak/oyna.ts';
import { TeacherPanel as KagitliPanel } from './yazdir/TeacherPanel.tsx';

/** Adı bu olan son buton: üç "Print"in sonuncusu pasaportunkidir. */
const button = (inside: ParentNode, name: string) => [...inside.querySelectorAll('button')].filter(({ textContent }) => textContent === name).at(-1);

/**
 * Panel "To print" bölümünde açılır. "Oynat" ekranı ilk hâline döndürür, 400 ms sonra ikisinde de pasaportun "Print"ine basar.
 * Pasaport sağdadır: kaydırıcı ortadayken de sonucu görünür.
 */
function Yazdir({ ekran: Ekran }: { ekran: ComponentType<TeacherPanelProps> }) {
  const root = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);
  // Ekran çizilmeden geçilir: "Class" bölümü bir an bile görünmez, menünün zemini de oradan buraya solmaz.
  useLayoutEffect(() => {
    const page = document.documentElement.classList;
    page.add('on-yazdir-start');
    button(root.current!, 'To print')?.click();
    const timers = [setTimeout(() => page.remove('on-yazdir-start'), 200)];
    if (round) {
      // Basışın kendisi de görünsün: buton 120 ms basılı durur, sonra bırakılır.
      timers.push(setTimeout(() => button(root.current!, 'Print')?.setAttribute('data-pressed', ''), 400));
      timers.push(
        setTimeout(() => {
          const print = button(root.current!, 'Print');
          print?.removeAttribute('data-pressed');
          print?.click();
        }, 520),
      );
    }
    return () => timers.forEach(clearTimeout);
  }, [round]);
  useOyna(() => setRound((count) => count + 1));
  return (
    <div ref={root} style={{ display: 'contents' }}>
      <ToastProvider key={round}>
        <Ekran {...meta.args} />
      </ToastProvider>
    </div>
  );
}

export const Once = () => <Yazdir ekran={TeacherPanel} />;
export const Sonra = () => <Yazdir ekran={KagitliPanel} />;
