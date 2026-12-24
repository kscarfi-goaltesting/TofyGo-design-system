import { ListeningIcon, ReadingIcon, SpeakingIcon, WritingIcon } from '@tofygo/icons';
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
        summary: 'Deniz can follow a short talk about a trip.',
        nextStep: 'Writing, ten minutes. A postcard is enough.',
        atHome: 'Ask Deniz what is in the fridge.',
        skills: [
          { id: 'reading', label: 'Reading', value: 5 },
          { id: 'listening', label: 'Listening', value: 4 },
          { id: 'speaking', label: 'Speaking', value: 3 },
          { id: 'writing', label: 'Writing', value: 2 },
        ],
        tasks: [
          { id: 'trip', title: 'The school trip', time: 'Wednesday', result: '8 of 10 words', icon: ListeningIcon, words: ['bus', 'ticket', 'museum', 'map'] },
          { id: 'boat', title: 'The blue boat', time: 'Tuesday', result: 'Finished', icon: ReadingIcon, words: ['boat', 'island', 'seal'] },
          { id: 'market', title: 'At the market', time: 'Sunday', result: 'Finished', icon: SpeakingIcon, words: ['bread', 'apple', 'please'] },
        ],
      },
      {
        id: 'last',
        label: 'Last week',
        summary: 'Deniz can name the rooms of a house.',
        nextStep: 'Speaking, one word at a time.',
        atHome: 'Ask Deniz to name five things in the kitchen.',
        skills: [
          { id: 'reading', label: 'Reading', value: 4 },
          { id: 'listening', label: 'Listening', value: 4 },
          { id: 'speaking', label: 'Speaking', value: 1 },
          { id: 'writing', label: 'Writing', value: 2 },
        ],
        tasks: [
          { id: 'house', title: 'A house in London', time: 'Friday', result: 'Finished', icon: ReadingIcon, words: ['kitchen', 'stairs', 'garden'] },
          { id: 'card', title: 'A card for Grandma', time: 'Monday', result: 'Finished', icon: WritingIcon, words: ['dear', 'love', 'soon'] },
        ],
      },
    ],
  },
  parameters: { bleed: true, audience: 'adult', screen: 'FamilyReport' },
} satisfies Meta<typeof FamilyReport>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
