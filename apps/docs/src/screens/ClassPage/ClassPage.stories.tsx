import { useState } from 'react';
import { BookIcon, CheckIcon, FileTextIcon, UserMinusIcon, UserPlusIcon } from '@ds/icons';
import { formatDay, today, ToastProvider, type Skill, type TimelineEntry } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';
import { daysAgo } from '../../when.ts';
import { ClassPage, type ClassMember, type ClassPageProps } from './ClassPage.tsx';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Sabah dokuzdan önce bakılırsa olanlar bir gün geriden sayılır: örnek olay gelecekte durmaz. */
const early = new Date().getHours() < 9 ? 1 : 0;
const at = (days: number, hour: number, minute: number) => daysAgo(days + early, hour, minute);
const dayIn = (days: number) => today(new Date(daysAgo(-days, 12, 0)));
/** Tatil hep gelecek cumadır, sıradaki görev de onun ardından gelen pazartesi. */
const friday = (5 - new Date().getDay() + 7) % 7 || 7;

const child = (name: string, color: 1 | 2 | 3 | 4 | 5, skill: Skill, activity: string, days: number, words: string[] = []): ClassMember => ({
  id: name.toLowerCase(),
  name,
  color,
  activity,
  skill,
  visit: days + early < 7 ? 'week' : 'earlier',
  lastVisit: at(days, 8, 10 + name.length * 5),
  since: at(name === 'Zeynep' ? 2 : 90, 9, 0),
  words,
  readAloud: skill === 'listening',
});
const members = [
  child('Ada', 1, 'reading', 'The blue boat', 0, ['island', 'seal']),
  child('Arda', 2, 'listening', 'At the market', 1, ['bread']),
  child('Bora', 3, 'reading', 'The school trip', 3, ['ticket']),
  child('Can', 4, 'speaking', 'At the market', 0, ['please', 'coin']),
  child('Ceren', 5, 'reading', 'At the market', 1),
  child('Defne', 1, 'writing', 'The school trip', 8, ['museum']),
  child('Deniz', 2, 'listening', 'At the market', 0, ['basket', 'coin']),
  child('Ece', 3, 'reading', 'At the market', 2),
  child('Efe', 4, 'speaking', 'At the market', 1, ['please', 'bread']),
  child('Elif', 5, 'reading', 'The school trip', 7, ['map', 'ticket']),
  child('Emir', 1, 'writing', 'At the market', 0),
  child('Kaan', 2, 'listening', 'At the market', 2, ['basket']),
  child('Kerem', 3, 'reading', 'At the market', 1, ['coin']),
  child('Leyla', 4, 'speaking', 'The blue boat', 0),
  child('Mert', 5, 'reading', 'The school trip', 5, ['museum', 'map']),
  child('Mina', 1, 'listening', 'At the market', 2),
  child('Zeynep', 2, 'reading', 'At the market', 1, ['please']),
];
const everyone = members.map(({ id }) => id);
/** Görevi bitirmeyenler dışında herkes bitirmiştir. */
const without = (open: string[]) => ({ open, finished: everyone.filter((id) => !open.includes(id)) });

const history: TimelineEntry[] = [
  { id: '12', title: 'Ada and Leyla finished The blue boat', at: at(0, 8, 45), icon: CheckIcon, tone: 'correct' },
  { id: '11', title: 'The blue boat opened for the class', at: at(0, 8, 0), icon: BookIcon },
  { id: '10', title: 'the-farm.pdf is on the shelf', at: at(1, 15, 20), icon: FileTextIcon },
  { id: '9', title: 'Zeynep joined with the class code', at: at(2, 9, 0), icon: UserPlusIcon },
  { id: '8', title: 'At the market opened for the class', at: at(3, 8, 0), icon: BookIcon },
  { id: '7', title: 'The weekly report went to the families', at: at(7, 16, 0) },
  { id: '6', title: 'The school trip opened for the class', at: at(8, 8, 0) },
  { id: '5', title: 'letter-lines.pdf is on the shelf', at: at(9, 14, 10) },
  { id: '4', title: 'The weekly report went to the families', at: at(14, 16, 0) },
  { id: '3', title: 'Elif joined with the class code', at: at(20, 10, 5) },
  { id: '2', title: 'Sixteen name cards went to the printer', at: at(21, 9, 30) },
  { id: '1', title: 'The class opened', at: at(90, 9, 0) },
];

/** Sunucu taklidi: yapılan iş listeye, takvime ve geçmişe işlenir. Hiçbir yere veri gitmez. */
function Live(args: ClassPageProps) {
  const [out, setOut] = useState<string[]>([]);
  const [off, setOff] = useState<string[]>([]);
  const [tasks, setTasks] = useState(args.tasks);
  const [words, setWords] = useState(args.words);
  const [aloud, setAloud] = useState(args.members?.filter(({ readAloud }) => readAloud).map(({ id }) => id) ?? []);
  const [log, setLog] = useState(args.history);
  const write = (title: string, icon: TimelineEntry['icon']) => setLog((all) => [{ id: `${all.length + 1}`, title, at: Date.now(), icon }, ...all]);
  const nameOf = (id: string) => args.members?.find((one) => one.id === id)?.name;
  const swap = (id: string, isIn: boolean) => (all: string[]) => (isIn ? [...all, id] : all.filter((one) => one !== id));
  return (
    <ClassPage
      {...args}
      members={args.members?.filter(({ id }) => !out.includes(id)).map((one) => ({ ...one, readAloud: aloud.includes(one.id) }))}
      files={args.files.filter(({ id }) => !off.includes(id))}
      tasks={tasks}
      words={words}
      history={log}
      onWordsChange={setWords}
      onGiveTask={(task, open, day) => {
        const { title } = args.library.find(({ id }) => id === task)!;
        setTasks((all) => [...all, { id: `${all.length + 1}`, title, day, finished: [], open }]);
        write(`${title} is ready for ${open.length === 1 ? nameOf(open[0]!) : `${open.length} children`}`, BookIcon);
      }}
      onLook={(id) => setTasks((all) => all.map((one) => (one.id === id ? { ...one, fresh: 0 } : one)))}
      onReadAloud={(id, on) => setAloud(swap(id, on))}
      onTakeOut={(id, away) => {
        setOut(swap(id, away));
        write(`${nameOf(id)} is ${away ? 'out of' : 'back in'} the class`, away ? UserMinusIcon : UserPlusIcon);
      }}
      onRemoveFile={(id, away) => setOff(swap(id, away))}
    />
  );
}

const meta = {
  id: 'ekranlar-sinif',
  title: 'Ekranlar/Sınıf sayfası',
  component: ClassPage,
  args: {
    className: 'Class 4A',
    subject: 'Reading',
    members,
    tasks: [
      { id: '1', title: 'The school trip', day: dayIn(-8 - early), ...without(['zeynep', 'defne']) },
      { id: '2', title: 'At the market', day: dayIn(-3 - early), ...without(['ada', 'bora', 'defne', 'elif', 'mert']) },
      { id: '3', title: 'The blue boat', day: dayIn(-early), ...without(everyone.filter((id) => !['ada', 'leyla'].includes(id))), fresh: 2 },
      { id: '4', title: 'Words in a story', day: dayIn(friday + 3), ...without(everyone) },
    ],
    library: [
      { id: 'trip', title: 'The school trip, part two' },
      { id: 'card', title: 'Write a postcard' },
      { id: 'market', title: 'At the market, part two' },
    ],
    history,
    files: [
      { id: 'farm', name: 'the-farm.pdf', bytes: 420_000, state: 'done' },
      { id: 'lines', name: 'letter-lines.pdf', bytes: 96_000, state: 'done' },
    ],
    words: ['farm', 'sheep'],
    notice: { title: `No school on ${formatDay(dayIn(friday), 'en', 'short')}.`, description: 'Next school day is Monday.', day: dayIn(friday) },
    invite: { code: 'RIVER 27', link: 'https://example.com/join/4A', familyLink: 'https://example.com/families/4A' },
    onGo: () => {},
    onGiveTask: () => {},
    onLook: () => {},
    onPrint: () => {},
    onReadAloud: () => {},
    onTakeOut: () => {},
    onRemoveFile: () => {},
    onWordsChange: () => {},
    onUpload: () => wait(1200).then(() => {}),
    // Tarayıcı kendi seçicisini açar; telefonda ve önizlemede bu dosya gelir.
    openPicker: () => Promise.resolve([{ name: 'the-farm-part-two.pdf', bytes: 380_000, uri: 'file:///the-farm-part-two.pdf' }]),
  },
  parameters: { bleed: true, audience: 'adult', screen: 'ClassPage' },
  render: (args) => <Live {...args} />,
  // Uygulamada ToastProvider kökte bir kez durur.
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
} satisfies Meta<typeof ClassPage>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
/** Sınıf yüklenirken: listenin ve kartın yeri baştan ayrılır, öbür sekmeler bekler. */
export const Loading: StoryObj<typeof meta> = { args: { members: undefined, tasks: [], history: [], files: [], words: [], notice: undefined } };
/** İlk geliş: tek ipucu, çocukların nereden katılacağını gösterir. */
export const FirstVisit: StoryObj<typeof meta> = {
  args: { firstVisit: true, notice: undefined },
  parameters: { audit: { ignore: ['target', 'gap'], why: 'Açık balon sekmelerin ve aramanın üstünde durur. İkisi Default hikâyesinde ölçülür.' } },
};
/** Yeni açılan sınıf: davet sayfanın kendisidir, görev butonu yoktur. */
export const NewClass: StoryObj<typeof meta> = { args: { members: [], tasks: [], history: [], files: [], words: [], notice: undefined } };
