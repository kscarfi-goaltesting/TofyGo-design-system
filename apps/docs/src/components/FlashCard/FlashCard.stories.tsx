import { FlashCard, Grid, TofyProvider } from '@tofygo/ui';
import { words } from '../../media/index.ts';
import { pretendAudio } from '../../media/pretend-audio.ts';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'flash-card',
  title: 'Bileşenler/Oyun/FlashCard',
  component: FlashCard,
  args: { text: 'umbrella', word: 'umbrella', back: 'It keeps you dry in the rain.' },
  decorators: [(Story) => <TofyProvider createAudio={pretendAudio}>{Story()}</TofyProvider>],
  parameters: { center: true },
} satisfies Meta<typeof FlashCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Flipped: Story = { args: { defaultFlipped: true } };
export const WithAudio: Story = { args: { audio: 'umbrella.mp3' } };
/** Arka yüzde Türkçe karşılığı: ekran okuyucu onu Türkçe okur. */
export const TurkishBack: Story = { args: { back: 'şemsiye', backLang: 'tr', defaultFlipped: true, audio: 'umbrella.mp3' } };
export const OwnPicture: Story = { args: { text: 'hat', word: undefined, source: words.hat, back: 'You wear it on your head.' } };
export const TextOnly: Story = { args: { text: 'because', word: undefined, back: 'It gives the reason.' } };
export const LongText: Story = {
  args: { text: 'a very small yellow umbrella', back: 'It is raining, so we take the small yellow umbrella and we walk to the station together.', defaultFlipped: true, audio: 'umbrella.mp3' },
};

/** İki yüz ve sesli kart. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="md">
      <FlashCard text="umbrella" word="umbrella" back="It keeps you dry in the rain." audio="umbrella.mp3" />
      <FlashCard text="umbrella" word="umbrella" back="It keeps you dry in the rain." defaultFlipped audio="umbrella.mp3" />
      <FlashCard text="because" back="It gives the reason." />
      <FlashCard text="key" word="key" back="anahtar" backLang="tr" defaultFlipped />
    </Grid>
  ),
};
