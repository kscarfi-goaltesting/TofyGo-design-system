import { useEffect, useRef, type ComponentType } from 'react';
import { ToastProvider } from '@ds/ui';
import { TeacherPanel, type TeacherPanelProps } from '@ekranlar/TeacherPanel/TeacherPanel.tsx';
import meta from '@ekranlar/TeacherPanel/TeacherPanel.stories.tsx';
import { useOyna } from '../ortak/oyna.ts';
import { TeacherPanel as YapisanPanel } from './kalabalik/TeacherPanel.tsx';

/** 28 çocukluk örnek sınıf: yalnızca ad. Görevler ve kelimeler ekranın kendi örnek verisidir, altı çocuğunki sırayla döner. */
const names = ['Ada', 'Ali Kerem', 'Asya', 'Azra Nur', 'Bora', 'Can', 'Ceren', 'Defne', 'Deniz', 'Doruk', 'Ece', 'Efe', 'Ela', 'Elif Su', 'Emir', 'Eylül', 'Hira', 'İpek', 'Kaan', 'Kerem', 'Leyla', 'Mert Ali', 'Mira', 'Muhammed Eymen', 'Nehir', 'Poyraz', 'Rüzgar', 'Zeynep Nur'];
const six = meta.args.children;
const children = names.map((name, index) => ({ ...six[index % six.length]!, id: `child-${index}`, name }));
/** Biri yukarıda kalır, ikisi görünen satırlardadır. */
const picked = ['Azra Nur', 'Ece', 'Elif Su'];

/** Sayfanın yarısı: geniş düzende yedinci satırdan sonrası. Telefonda liste baştan görünür, kaydırılmaz. */
const halfway = () => (innerWidth >= 840 ? 506 : 0);

/** Karşılaştırma üç çocuk seçili ve aynı yere kaydırılmış başlar. "Oynat" iki sayfayı da başa alır, sonra birlikte kaydırır. */
function Kalabalik({ ekran: Ekran }: { ekran: ComponentType<TeacherPanelProps> }) {
  const root = useRef<HTMLDivElement>(null);
  const run = useRef(0);
  useEffect(() => {
    let frame = 0;
    const prepare = () => {
      const boxes = picked.map((name) => [...root.current!.querySelectorAll('tr, li')].find(({ textContent }) => textContent?.includes(name))?.querySelector('input'));
      const empty = boxes.find((input) => input && !input.checked);
      if (empty) empty.click();
      else if (boxes.every(Boolean)) return scrollTo({ top: halfway(), behavior: 'instant' });
      frame = requestAnimationFrame(prepare);
    };
    prepare();
    return () => cancelAnimationFrame(frame);
  }, []);
  useOyna(() => {
    cancelAnimationFrame(run.current);
    const end = halfway();
    scrollTo({ top: 0, behavior: 'instant' });
    // token-dışı: 1200 ms tasarımın değil gösterinin süresidir, sayfayı kaydıran parmağın hızı. Azaltılmış harekette sayfa tek adımda iner.
    const isStill = document.querySelector('[data-motion="reduce"]') !== null;
    const start = performance.now() + 400;
    const step = (now: number) => {
      const part = isStill ? Number(now >= start) : Math.min(1, Math.max(0, (now - start) / 1200));
      scrollTo({ top: end * part * part * (3 - 2 * part), behavior: 'instant' });
      if (part < 1) run.current = requestAnimationFrame(step);
    };
    run.current = requestAnimationFrame(step);
  });
  return (
    <div ref={root} style={{ display: 'contents' }}>
      <ToastProvider>
        <Ekran {...meta.args} children={children} />
      </ToastProvider>
    </div>
  );
}

export const Once = () => <Kalabalik ekran={TeacherPanel} />;
export const Sonra = () => <Kalabalik ekran={YapisanPanel} />;
