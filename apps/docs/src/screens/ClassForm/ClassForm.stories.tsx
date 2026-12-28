import { ToastProvider } from '@ds/ui';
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
    invite: { code: 'RIVER 27', link: 'https://example.com/join/4B' },
    // Sunucu taklidi: bu ad örnek veride zaten vardır.
    onSave: async ({ name }) => {
      await wait(700);
      if (name.trim().toLowerCase() === 'class 4a') return { name: 'You have another class with this name.' };
    },
    onDelete: () => wait(700).then(() => {}),
    onPrint: () => {},
    onBack: () => {},
  },
  parameters: { bleed: true, audience: 'adult', screen: 'ClassForm' },
  // Uygulamada ToastProvider kökte bir kez durur.
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
} satisfies Meta<typeof ClassForm>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Kaydedince form tek satıra katlanır, altından katılma kartı çıkar. */
export const Default: Story = {};
/** Kayıtlı sınıf: form katlı açılır, "Change" onu geri getirir. */
export const Saved: Story = {
  args: { saved: { name: 'Class 4B', level: 'words', topics: ['animals', 'food'], term: { start: '2026-09-14', end: '2027-01-22' }, note: 'We read a short story every Friday.' } },
};
