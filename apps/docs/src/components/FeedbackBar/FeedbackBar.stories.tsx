import { feedbackKinds } from '@ds/core';
import { FeedbackBar, Stack, Text } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'feedback-bar',
  title: 'Bileşenler/Soru/FeedbackBar',
  component: FeedbackBar,
  args: { kind: 'correct', onAction: () => {} },
  parameters: { bleed: true },
} satisfies Meta<typeof FeedbackBar>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Karakterin başı çubuğun üst kenarından taşar. Ekranda üstünde soru durur, burada ona yetecek boşluk. */
const headRoom: NonNullable<Story['decorators']> = (Story) => (
  <Stack gap="xl">
    <Stack>{null}</Stack>
    <Stack>{null}</Stack>
    {Story()}
  </Stack>
);

export const Correct: Story = { decorators: headRoom };
export const NotYet: Story = { args: { kind: 'not-yet' }, decorators: headRoom };
/** Sesi olmayan soruda çubuk dinletmez, bir daha baktırır. */
export const NotYetNoAudio: Story = { args: { kind: 'not-yet', hasAudio: false }, decorators: headRoom };
/** İpucu çubukta yazar, buton soruya döndürür. */
export const Hint: Story = { args: { kind: 'hint', message: 'It says “meow”.' } };
/** İpucu HintButton içinde açılacaksa çubuk yalnızca onu önerir. */
export const HintOffer: Story = { args: { kind: 'hint' } };
export const Revealed: Story = { args: { kind: 'revealed', message: 'A cat says “meow”.' } };

export const Overview: Story = {
  render: () => (
    // Karakterin başı çubuğun üstünden taşar: her çubuğun üstünde adı ve ona yetecek yer durur.
    <Stack gap="md">
      {feedbackKinds.map((kind) => (
        <Stack key={kind} gap="xl">
          <Stack padding="md">
            <Text tone="soft">{kind}</Text>
          </Stack>
          <FeedbackBar kind={kind} message={kind === 'hint' ? 'It says “meow”.' : undefined} onAction={() => {}} />
        </Stack>
      ))}
    </Stack>
  ),
};
