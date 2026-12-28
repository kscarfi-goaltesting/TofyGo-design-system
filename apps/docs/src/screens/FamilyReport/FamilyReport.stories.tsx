import { ListeningIcon, ReadingIcon, SpeakingIcon, WritingIcon } from '@ds/icons';
import { words } from '../../media/index.ts';
import type { Meta, StoryObj } from '../../story.ts';
import { FamilyReport } from './FamilyReport.tsx';

const meta = {
  id: 'ekranlar-ebeveyn-raporu',
  title: 'Ekranlar/Ebeveyn raporu',
  component: FamilyReport,
  args: {
    name: 'Deniz',
    weeks: [
      {
        id: 'this',
        label: 'This week',
        when: 'this week',
        summary: 'Deniz can follow a short talk about a trip.',
        atHome: 'Ask Deniz what is in the fridge.',
        pictures: [words.apple, words.orange],
        skills: [
          { id: 'reading', label: 'Reading', value: 5 },
          { id: 'listening', label: 'Listening', value: 4 },
          { id: 'speaking', label: 'Speaking', value: 3 },
          { id: 'writing', label: 'Writing', value: 2 },
        ],
        // Ad ile sonuç 360 px telefonda da yan yana sığar. Uzun ad sonucu üçüncü satıra iter.
        tasks: [
          { id: 'trip', title: 'The school trip', time: 'Wednesday', result: '8 of 10', detail: '8 of 10 words', icon: ListeningIcon, words: ['bus', 'ticket', 'museum', 'map'] },
          { id: 'boat', title: 'The blue boat', time: 'Tuesday', result: 'Finished', icon: ReadingIcon, words: ['boat', 'island', 'seal'] },
          { id: 'market', title: 'At the market', time: 'Sunday', result: 'Finished', icon: SpeakingIcon, words: ['bread', 'apple', 'please'] },
        ],
      },
      {
        id: 'last',
        label: 'Last week',
        when: 'last week',
        summary: 'Deniz can name the rooms of a house.',
        atHome: 'Ask Deniz to name two things in the kitchen.',
        pictures: [words.tea, words.clock],
        skills: [
          { id: 'reading', label: 'Reading', value: 4 },
          { id: 'listening', label: 'Listening', value: 4 },
          { id: 'speaking', label: 'Speaking', value: 1 },
          { id: 'writing', label: 'Writing', value: 2 },
        ],
        tasks: [
          { id: 'house', title: 'In the house', time: 'Friday', result: 'Finished', icon: ReadingIcon, words: ['kitchen', 'stairs', 'garden'] },
          { id: 'card', title: 'A letter home', time: 'Monday', result: 'Finished', icon: WritingIcon, words: ['dear', 'love', 'soon'] },
        ],
      },
    ],
  },
  parameters: { bleed: true, audience: 'adult', screen: 'FamilyReport' },
} satisfies Meta<typeof FamilyReport>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
/** Sınırı aşan cümle kesilmez ve küçülmez: alt satıra iner, kartlar aşağı kayar. */
export const LongSentence: StoryObj<typeof meta> = {
  args: { weeks: meta.args.weeks.map((week, index) => (index === 0 ? { ...week, summary: 'Deniz can follow a short talk about a trip, find the bus on a map and say what comes next.' } : week)) },
};
/** Görevsiz hafta: sıfır yazılmaz, suçlayan söz de yoktur. */
export const QuietWeek: StoryObj<typeof meta> = {
  args: {
    weeks: meta.args.weeks.map((week, index) => (index === 0 ? { ...week, summary: 'No tasks this week. The map is waiting where Deniz left it.', skills: [], tasks: [] } : week)),
  },
};
