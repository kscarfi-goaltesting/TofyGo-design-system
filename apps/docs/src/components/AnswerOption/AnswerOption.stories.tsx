import { answerOptionStatuses } from '@tofygo/core';
import { AnswerOption, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'answer-option',
  title: 'Bileşenler/Soru/AnswerOption',
  component: AnswerOption,
  args: { value: 'cat', label: 'a cat', onChoose: () => {} },
} satisfies Meta<typeof AnswerOption>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Correct: Story = { args: { status: 'correct' } };
export const NotYet: Story = { args: { status: 'not-yet' } };
export const Checking: Story = { args: { status: 'selected' } };
export const Tried: Story = { args: { status: 'disabled' } };
export const WithPicture: Story = { args: { word: 'apple', label: 'an apple', value: 'apple' } };

export const Overview: Story = {
  render: () => (
    <Stack gap="xs">
      {answerOptionStatuses.map((status) => (
        <AnswerOption key={status} value={status} label={`a cat (${status})`} status={status} onChoose={() => {}} />
      ))}
      <AnswerOption size="xl" value="bicycle" label="a bicycle" word="bicycle" onChoose={() => {}} />
      <AnswerOption value="long" label="a very long answer that needs a second line on a small phone" status="not-yet" />
    </Stack>
  ),
};
