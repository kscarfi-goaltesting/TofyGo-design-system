import { AppProvider } from '@ds/ui';
import { silentAudio } from '../../media/demo-sound.ts';
import type { Meta, StoryObj } from '../../story.ts';
import { Answer } from './Answer.tsx';

const talk = silentAudio(2.4);

const meta = {
  id: 'ekranlar-cevap',
  title: 'Ekranlar/Doğru ve henüz değil',
  component: Answer,
  args: {
    title: 'It is raining. What do you need?',
    audio: 'question-rain.mp3',
    city: 'london',
    // Şemsiyesi, şapkası ve çantası yok: elindeki cevabı söylemez.
    speaker: 'teen-with-ball',
    options: [
      { value: 'umbrella', label: 'umbrella' },
      { value: 'suitcase', label: 'suitcase' },
      { value: 'hat', label: 'hat' },
      { value: 'key', label: 'key' },
    ],
    answer: 'umbrella',
    progress: { done: 5, total: 10 },
    onNext: () => {},
    onClose: () => {},
  },
  parameters: { bleed: true, screen: 'Answer' },
  decorators: [
    (Story) => (
      <AppProvider createAudio={talk}>
        <Story />
      </AppProvider>
    ),
  ],
} satisfies Meta<typeof Answer>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Cevap bekleniyor: Tofy bu sırada ekranda değildir. */
export const Default: Story = {};
export const Correct: Story = { args: { start: 'umbrella' } };
/** Doğru şık açılmaz, basılan şık açık kalır; önce yeniden dinlenir. */
export const NotYet: Story = { args: { start: 'hat' } };
