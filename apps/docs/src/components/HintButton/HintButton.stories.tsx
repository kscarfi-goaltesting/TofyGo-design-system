import { hintButtonSizes } from '@tofygo/core';
import { AnswerGroup, HintButton, QuestionHeader, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'hint-button',
  title: 'Bileşenler/Soru/HintButton',
  component: HintButton,
  args: { hint: 'Look at the sky in the picture.' },
  parameters: { center: true },
} satisfies Meta<typeof HintButton>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Bas ve aç: Tofy düşünür, söz yanında belirir. */
export const Default: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
export const Large: Story = { args: { size: 'lg', defaultOpen: true, hint: 'He says it after “because”. Listen for that word.' } };
export const Disabled: Story = { args: { disabled: true } };

const options = [
  { value: 'sunny', label: 'It is sunny' },
  { value: 'rainy', label: 'It is rainy' },
  { value: 'snowy', label: 'It is snowy' },
];

/** İkinci denemeden sonraki ekran ve iki boy. Tofy aynı anda bir yerde görünür. */
export const Overview: Story = {
  render: () => (
    <Stack gap="xl" align="stretch">
      <Stack gap="md" align="stretch">
        <QuestionHeader>How is the weather?</QuestionHeader>
        <AnswerGroup label="How is the weather?" options={options} />
        <HintButton defaultOpen hint="Look at the sky in the picture." />
      </Stack>
      <Stack direction="horizontal" gap="md" wrap align="start">
        {hintButtonSizes.map((size) => (
          <HintButton key={size} size={size} hint="Look at the sky in the picture." />
        ))}
        <HintButton disabled hint="Look at the sky in the picture." />
      </Stack>
    </Stack>
  ),
};
