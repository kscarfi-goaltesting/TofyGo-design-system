import { dealLetters, SpellRow, TofyProvider } from '@tofygo/ui';
import { pretendAudio } from '../../media/pretend-audio.ts';
import type { Meta, StoryObj } from '../../story.ts';

/** Sırası belli bir dağıtım: her hikâye açılışında aynı tepsi gelir. */
const deal = (word: string, extra: readonly string[] = []) => {
  const steps = [0.1, 0.7, 0.3, 0.9, 0.5, 0.2, 0.8];
  let step = 0;
  return dealLetters(word, extra, () => steps[step++ % steps.length]!);
};

const meta = {
  id: 'spell-row',
  title: 'Bileşenler/Oyun/SpellRow',
  component: SpellRow,
  args: { word: 'bread', letters: deal('bread'), audio: 'bread.mp3' },
  decorators: [(Story) => <TofyProvider createAudio={pretendAudio}>{Story()}</TofyProvider>],
  parameters: { center: true },
} satisfies Meta<typeof SpellRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Tepside fazladan iki harf var. */
export const ExtraLetters: Story = { args: { word: 'hat', letters: deal('hat', ['o', 'i']) } };
/** Süre ileri sayar. */
export const WithTime: Story = { args: { showTime: true } };
/** Uzun kelime ortasından bölünür. */
export const LongWord: Story = { args: { word: 'umbrella', letters: deal('umbrella') } };
/** Boşluk ve tire baştan yerindedir. */
export const TwoWords: Story = { args: { word: 'ice cream', letters: deal('ice cream') } };
export const Overview: Story = { args: { word: 'camera', letters: deal('camera'), showTime: true } };
