import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { ToastProvider } from '@ds/ui';
import { TeacherPanel } from '@ekranlar/TeacherPanel/TeacherPanel.tsx';
import meta from '@ekranlar/TeacherPanel/TeacherPanel.stories.tsx';
import { TeacherPanel as AdliPanel, type QuestionType } from './cubuk/TeacherPanel.tsx';
import './cubuk.css';

/** Karşılaştırma panelin Report bölümünde açılır: gerçek menü düğmesine basılır. */
function Rapor({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => [...box.current!.querySelectorAll('button')].find((button) => button.textContent === 'Report')?.click(), []);
  return (
    <div ref={box} style={{ display: 'contents' }}>
      <ToastProvider>{children}</ToastProvider>
    </div>
  );
}

/** Sayılar bugünkü örnek verininkidir (5, 4, 3, 2, 1); her birine o sayıda çocuk ve o türün tek işi yazıldı. */
const extra: Record<string, Omit<QuestionType, 'id' | 'label'>> = {
  context: { children: ['a', 'b', 'd', 'e', 'f'], nextStep: meta.args.nextLesson, showsWords: true },
  inference: { children: ['a', 'c', 'd', 'e'], nextStep: 'Find the clue between two sentences.' },
  main: { children: ['b', 'c', 'f'], nextStep: 'Tell the story in one sentence.' },
  detail: { children: ['d', 'e'], nextStep: 'Find the line that has the answer.' },
  purpose: { children: ['b'], nextStep: 'Say why the writer wrote it.' },
};
const { nextLesson: _, ...rest } = meta.args;
const questionTypes = rest.questionTypes.map(({ id, label }) => ({ id, label, ...extra[id]! }));

export const Once = () => (
  <Rapor>
    <TeacherPanel {...meta.args} />
  </Rapor>
);
export const Sonra = () => (
  <Rapor>
    <AdliPanel {...rest} questionTypes={questionTypes} />
  </Rapor>
);
