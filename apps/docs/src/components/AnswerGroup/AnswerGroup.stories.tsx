import { answerOptionSizes, useAnswerFlow } from '@ds/core';
import { AnswerGroup, FeedbackBar, Stack, Text } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const words = [
  { value: 'apple', label: 'an apple', word: 'apple' },
  { value: 'bicycle', label: 'a bicycle', word: 'bicycle' },
  { value: 'ball', label: 'a ball', word: 'ball' },
  { value: 'backpack', label: 'a backpack', word: 'backpack' },
] as const;
const plain = [
  { value: 'cat', label: 'a cat' },
  { value: 'dog', label: 'a dog' },
  { value: 'bird', label: 'a bird' },
];

const meta = {
  id: 'answer-group',
  title: 'Bileşenler/Soru/AnswerGroup',
  component: AnswerGroup,
  args: { label: 'Which one is a cat?', options: plain, answer: 'cat' },
} satisfies Meta<typeof AnswerGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const List: Story = {};
export const Grid: Story = { args: { label: 'Which one can you ride?', options: words, answer: 'bicycle', layout: 'grid' } };

/** Telefonda kalan yeri dolduran kartlar, yer en azken: çizim 48 pikseldir. */
export const Fill: Story = { args: { ...Grid.args, size: 'fill' } };

/** Sorunun tamamı: şık, geri bildirim, yeniden dinleme, ipucu, cevap. */
export const WithFeedback: Story = {
  parameters: { bleed: true },
  render: function Render(args) {
    const flow = useAnswerFlow({ answer: 'cat' });
    return (
      <Stack gap="none">
        <Stack padding="md" gap="md">
          <Text size="question">{args.label}</Text>
          <AnswerGroup {...args} flow={flow} />
        </Stack>
        <FeedbackBar kind={flow.feedback} playKey={flow.attempts} hasAudio={false} message={flow.feedback === 'hint' ? 'It says “meow”.' : undefined} onAction={flow.proceed} />
      </Stack>
    );
  },
};

export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      {answerOptionSizes.filter((size) => size !== 'fill').map((size) => (
        <AnswerGroup key={size} label="Which one is a cat?" options={plain} answer="cat" size={size} />
      ))}
      <AnswerGroup label="Which one can you ride?" options={words} answer="bicycle" layout="grid" />
    </Stack>
  ),
};
