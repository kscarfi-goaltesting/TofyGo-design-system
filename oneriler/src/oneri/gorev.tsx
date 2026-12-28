import { useEffect, useRef, useState, type ComponentType } from 'react';
import { ToastProvider } from '@ds/ui';
import { TeacherPanel, type TeacherPanelProps } from '@ekranlar/TeacherPanel/TeacherPanel.tsx';
import meta from '@ekranlar/TeacherPanel/TeacherPanel.stories.tsx';
import { useOyna } from '../ortak/oyna.ts';
import { TeacherPanel as KelimeliPanel } from './gorev/TeacherPanel.tsx';
import './gorev.css';

const button = (inside: ParentNode | null | undefined, name: string) => [...(inside?.querySelectorAll('button') ?? [])].find(({ textContent }) => textContent === name);
/** Çocuğun satırındaki kutu. Geniş düzende tablo satırı, telefonda kart. */
const boxOf = (inside: ParentNode, name: string) => [...inside.querySelectorAll('tr, li')].find(({ textContent }) => textContent?.includes(name))?.querySelector('input');

/** İki ekran sayfada çerçeve içinde durur: kendiliğinden açılan pencere, sayfada gezen kişinin odağını çalmaz. Çerçeveye dokununca odak yine işler. */
if (window !== parent) {
  const { focus } = HTMLElement.prototype;
  HTMLElement.prototype.focus = function (options) {
    if (document.hasFocus()) focus.call(this, options);
  };
}

/**
 * Karşılaştırma Bora ve Deniz seçili, görev penceresi açık başlar: gerçek kutulara ve gerçek butona basılır.
 * "Oynat" ekranı bu hâline döndürür, 400 ms sonra "Give the task"e basar.
 */
function IkiCocuk({ ekran: Ekran }: { ekran: ComponentType<TeacherPanelProps> }) {
  const root = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);
  useEffect(() => {
    let frame = 0;
    const timers: number[] = [];
    const prepare = () => {
      const empty = ['Bora', 'Deniz'].map((name) => boxOf(root.current!, name)).find((input) => input && !input.checked);
      if (empty) empty.click();
      else {
        // Önce odak alır: pencere kapanınca odak, elle açılmış gibi butona döner.
        const open = button(root.current, 'Give a task to 2 children');
        open?.focus({ preventScroll: true });
        open?.click();
        frame = requestAnimationFrame(settle);
        if (round) timers.push(window.setTimeout(press, 400));
        return;
      }
      frame = requestAnimationFrame(prepare);
    };
    // Başlangıçta pencere zaten açıktır: gelişi oynamaz. Onu klavye değil betik açtı, odak halkası ilk tuşa kadar çizilmez.
    const page = document.documentElement.classList;
    page.add('on-gorev-start');
    timers.push(window.setTimeout(() => page.remove('on-gorev-start'), 200));
    const settle = () => {
      const panel = document.querySelector<HTMLElement>('.ds-overlay__panel');
      if (!panel) return void (frame = requestAnimationFrame(settle));
      panel.style.outline = 'none';
      panel.addEventListener('keydown', () => panel.style.removeProperty('outline'), { once: true });
    };
    // Basışın kendisi de görünsün: buton 120 ms basılı durur, sonra bırakılır.
    const press = () => {
      const give = button(document.querySelector('[role=dialog]'), 'Give the task');
      give?.setAttribute('data-pressed', '');
      timers.push(
        window.setTimeout(() => {
          give?.removeAttribute('data-pressed');
          give?.click();
        }, 120),
      );
    };
    prepare();
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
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

export const Once = () => <IkiCocuk ekran={TeacherPanel} />;
export const Sonra = () => <IkiCocuk ekran={KelimeliPanel} />;
