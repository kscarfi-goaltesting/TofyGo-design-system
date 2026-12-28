import { ToastProvider } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';
import { TeacherPanel } from './TeacherPanel.tsx';

const meta = {
  id: 'ekranlar-ogretmen-paneli',
  title: 'Ekranlar/Öğretmen paneli',
  component: TeacherPanel,
  args: {
    className: 'Class 4B',
    subject: 'Reading',
    children: [
      { id: 'a', name: 'Ada', lastTask: 'The blue boat', words: 'island, seal' },
      { id: 'b', name: 'Bora', lastTask: 'The school trip', words: 'ticket' },
      { id: 'c', name: 'Ceren', lastTask: 'The blue boat', words: 'None' },
      { id: 'd', name: 'Deniz', lastTask: 'The school trip', words: 'museum, map' },
      { id: 'e', name: 'Efe', lastTask: 'At the market', words: 'please, bread' },
      { id: 'f', name: 'Leyla', lastTask: 'The blue boat', words: 'None' },
    ],
    questionTypes: [
      { id: 'context', label: 'Words in context', value: 5 },
      { id: 'inference', label: 'Reading between the lines', value: 4 },
      { id: 'main', label: 'Main idea', value: 3 },
      { id: 'detail', label: 'Detail', value: 2 },
      { id: 'purpose', label: 'Purpose', value: 1 },
    ],
    nextLesson: 'Guess a word from the sentence around it.',
    goodNews: 'All six children finished The blue boat.',
    tasks: [
      { id: 'context', title: 'Words in a story' },
      { id: 'trip', title: 'The school trip, part two' },
      { id: 'card', title: 'Write a postcard' },
    ],
    worksheets: [
      { id: 'cards', title: 'Word cards: the farm', pages: '2 pages' },
      { id: 'letters', title: 'Letter lines', pages: '1 page' },
      { id: 'passport', title: 'A passport to colour', pages: '4 pages' },
    ],
    onGiveTask: () => {},
    onPrint: () => {},
  },
  parameters: { bleed: true, audience: 'adult', screen: 'TeacherPanel' },
  // Uygulamada ToastProvider kökte bir kez durur.
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
} satisfies Meta<typeof TeacherPanel>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
/** Yeni açılan sınıf: verilecek görev de, göreve basılacak buton da yoktur. */
export const NewClass: StoryObj<typeof meta> = { args: { children: [] } };
