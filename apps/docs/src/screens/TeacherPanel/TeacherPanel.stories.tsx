import type { PageCard } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';
import { TeacherPanel, type ClassChild } from './TeacherPanel.tsx';

/** Kelimenin hazır çizimi varsa adı da verilir: basılan kartta resmi çıkar. */
const card: Record<string, PageCard> = {
  bench: { text: 'bench', word: 'bench' },
  boots: { text: 'boots', word: 'boots' },
  bread: { text: 'bread', word: 'bread' },
  camera: { text: 'camera', word: 'camera' },
  corner: { text: 'corner' },
  island: { text: 'island' },
  letter: { text: 'letter', word: 'letter' },
  library: { text: 'library' },
  map: { text: 'map', word: 'map' },
  museum: { text: 'museum' },
  please: { text: 'please' },
  seal: { text: 'seal' },
  suitcase: { text: 'suitcase', word: 'suitcase' },
  ticket: { text: 'ticket', word: 'ticket' },
  umbrella: { text: 'umbrella', word: 'umbrella' },
};
const child = (id: string, name: string, lastTask: string, words = ''): ClassChild => ({ id, name, lastTask, words: words.split(' ').flatMap((word) => card[word] ?? []) });

const meta = {
  id: 'ekranlar-ogretmen-paneli',
  title: 'Ekranlar/Öğretmen paneli',
  component: TeacherPanel,
  args: {
    className: 'Class 4B',
    subject: 'Reading',
    invite: { code: 'RIVER 27', link: 'https://example.com/join/4B' },
    children: [
      child('a', 'Ada', 'The blue boat', 'island seal'),
      child('b', 'Bora', 'The school trip', 'ticket'),
      child('c', 'Ceren', 'The blue boat'),
      child('d', 'Deniz', 'The school trip', 'museum map'),
      child('e', 'Efe', 'At the market', 'please bread'),
      child('f', 'Leyla', 'The blue boat', 'letter'),
    ],
    questionTypes: [
      { id: 'context', label: 'Words in context', showsWords: true, childIds: ['a', 'b', 'd', 'e', 'f'], nextLesson: 'Guess a word from the sentence around it.' },
      { id: 'inference', label: 'Between the lines', childIds: ['a', 'c', 'd', 'e'], nextLesson: 'Find the clue between two sentences.' },
      { id: 'main', label: 'Main idea', childIds: ['b', 'c', 'f'], nextLesson: 'Tell the story in one sentence.' },
      { id: 'detail', label: 'Detail', childIds: ['d', 'e'], nextLesson: 'Find the line that has the answer.' },
      { id: 'purpose', label: 'Purpose', childIds: ['b'], nextLesson: 'Say why the writer wrote it.' },
    ],
    goodNews: 'All six children finished The blue boat.',
    tasks: [
      { id: 'context', title: 'Words in a story' },
      { id: 'trip', title: 'The school trip, part two' },
      { id: 'card', title: 'Write a postcard' },
    ],
    worksheets: [
      { id: 'letters', title: 'Letter lines', pages: 1, face: { kind: 'lines', letters: ['Aa', 'Bb', 'Cc', 'Dd', 'Ee'] }, shows: 'Lines to write the letters A to E on.' },
      { id: 'passport', title: 'A passport to colour', pages: 4, face: { kind: 'rounds', title: 'My passport' }, shows: 'Four empty stamps to colour, with a line for each city.' },
    ],
    onGiveTask: () => {},
    onPrint: () => {},
  },
  parameters: { bleed: true, audience: 'adult', screen: 'TeacherPanel' },
} satisfies Meta<typeof TeacherPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** 28 çocuk: sütun adları ve sınıfın şeridi yapışır, dar ekranda satırlar sıkıdır. Raporda beşten çok ad, pencerede ondan çok kelime vardır. */
export const FullClass: Story = {
  args: {
    children: [
      child('1', 'Ada', 'The blue boat', 'island seal'),
      child('2', 'Ali Kerem', 'At the market', 'bread'),
      child('3', 'Asya', 'The school trip', 'museum'),
      child('4', 'Azra Nur', 'The blue boat', 'island'),
      child('5', 'Bora', 'The school trip', 'ticket'),
      child('6', 'Can', 'At the market', 'please bread'),
      child('7', 'Ceren', 'The blue boat'),
      child('8', 'Defne', 'A rainy day', 'umbrella boots'),
      child('9', 'Deniz', 'The school trip', 'museum map'),
      child('10', 'Doruk', 'A rainy day', 'umbrella'),
      child('11', 'Ece', 'At the market'),
      child('12', 'Efe', 'At the market', 'please bread'),
      child('13', 'Ela', 'The blue boat', 'seal'),
      child('14', 'Elif Su', 'The school trip', 'ticket map'),
      child('15', 'Emir', 'A rainy day', 'boots'),
      child('16', 'Eylül', 'The last bus', 'corner bench'),
      child('17', 'Hira', 'The blue boat', 'island'),
      child('18', 'İpek', 'The last bus', 'library'),
      child('19', 'Kaan', 'The school trip', 'suitcase'),
      child('20', 'Kerem', 'At the market', 'please'),
      child('21', 'Leyla', 'The blue boat'),
      child('22', 'Mert Ali', 'The last bus', 'corner'),
      child('23', 'Mira', 'The school trip', 'camera'),
      child('24', 'Muhammed Eymen', 'A rainy day', 'umbrella letter'),
      child('25', 'Nehir', 'The blue boat', 'seal'),
      child('26', 'Poyraz', 'The last bus', 'library'),
      child('27', 'Rüzgar', 'The school trip', 'ticket'),
      child('28', 'Zeynep Nur', 'At the market', 'bread'),
    ],
    questionTypes: [
      { id: 'context', label: 'Words in context', showsWords: true, childIds: ['1', '4', '5', '8', '9', '12', '14', '16', '18', '22', '24', '27'], nextLesson: 'Guess a word from the sentence around it.' },
      { id: 'inference', label: 'Between the lines', childIds: ['3', '6', '9', '10', '13', '17', '20', '25', '28'], nextLesson: 'Find the clue between two sentences.' },
      { id: 'main', label: 'Main idea', childIds: ['2', '7', '11', '15', '19', '23'], nextLesson: 'Tell the story in one sentence.' },
      { id: 'detail', label: 'Detail', childIds: ['5', '12', '26'], nextLesson: 'Find the line that has the answer.' },
      { id: 'purpose', label: 'Purpose', childIds: ['21'], nextLesson: 'Say why the writer wrote it.' },
    ],
    goodNews: 'Everyone finished a story this week.',
  },
};
/** Yeni açılan sınıf: verilecek görev yoktur, listenin yerinde katılma kodu durur. */
export const NewClass: Story = { args: { children: [], questionTypes: [], goodNews: undefined } };
