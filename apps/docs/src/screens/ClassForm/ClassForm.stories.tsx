import type { Meta, StoryObj } from '../../story.ts';
import { ClassForm } from './ClassForm.tsx';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const meta = {
  id: 'ekranlar-sinif-formu',
  title: 'Ekranlar/Sınıf formu',
  component: ClassForm,
  args: {
    levels: [
      { value: 'words', label: 'First words' },
      { value: 'short', label: 'Short stories' },
      { value: 'long', label: 'Longer stories' },
    ],
    topics: ['Animals', 'At home', 'Food', 'Music', 'Sports', 'Stories', 'Travel', 'Weather'].map((label) => ({ value: label.toLowerCase(), label })),
    terms: [
      { label: 'Autumn term', value: { start: '2026-09-14', end: '2027-01-22' } },
      { label: 'Spring term', value: { start: '2027-02-08', end: '2027-06-18' } },
    ],
    // Sunucu taklidi: bu ad örnek veride zaten vardır.
    onSave: async ({ name }) => {
      await wait(700);
      if (name.trim().toLowerCase() === 'class 4a') return { name: 'You have another class with this name.' };
    },
    onDelete: () => wait(700).then(() => {}),
    onBack: () => {},
  },
  parameters: { bleed: true, audience: 'adult', screen: 'ClassForm' },
} satisfies Meta<typeof ClassForm>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
