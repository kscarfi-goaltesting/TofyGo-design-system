import { feedbackKinds } from '@tofygo/core';
import { FeedbackBar, Stack } from '@tofygo/ui';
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

export const Correct: Story = {};
export const NotYet: Story = { args: { kind: 'not-yet' } };
export const Hint: Story = { args: { kind: 'hint', message: 'It says “meow”.' } };
export const Revealed: Story = { args: { kind: 'revealed', message: 'A cat says “meow”.' } };

export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      {feedbackKinds.map((kind) => (
        <Stack key={kind}>
          <FeedbackBar kind={kind} message={kind === 'hint' ? 'It says “meow”.' : undefined} onAction={() => {}} />
        </Stack>
      ))}
    </Stack>
  ),
};
