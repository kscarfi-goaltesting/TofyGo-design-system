import { speechBubbleSizes } from '@ds/core';
import { SpeechBubble, Stack, CharacterStage } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'speech-bubble',
  title: 'Bileşenler/Tofy/SpeechBubble',
  component: SpeechBubble,
  args: { children: 'Ready for Istanbul?' },
  parameters: { center: true },
} satisfies Meta<typeof SpeechBubble>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Balon Tofy'nin 16 px yanında durur ve ondan yana belirir. */
export const WithCharacter: Story = {
  render: () => (
    <Stack direction="horizontal" gap="none" align="center">
      <CharacterStage motion="speak" size="sm" alt="" />
      <SpeechBubble size="lg">Ready for Istanbul?</SpeechBubble>
    </Stack>
  ),
};
/** Tofy sağdaysa balon sağdan gelir. */
export const CharacterOnTheRight: Story = {
  render: () => (
    <Stack direction="horizontal" gap="none" align="center" justify="end">
      <SpeechBubble side="end">Your stamp is waiting. Shall we go?</SpeechBubble>
      <CharacterStage motion="hello" size="sm" alt="" />
    </Stack>
  ),
};
/** Tofy altta büyük duruyorsa balon üstündedir. */
export const Above: Story = {
  render: () => (
    <Stack gap="sm" align="center">
      <SpeechBubble side="bottom" size="lg">
        We can start with one city.
      </SpeechBubble>
      <CharacterStage motion="hello" alt="" />
    </Stack>
  ),
};
export const Turkish: Story = { args: { children: 'Haydi başlayalım. Önce hangi şehre gidelim?', lang: 'tr' } };

/** İki boy, tek ve iki cümle. Ekranda tek Tofy olur. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      <Stack direction="horizontal" gap="none" align="center">
        <CharacterStage motion="speak" size="sm" alt="" />
        <SpeechBubble>Ready for Istanbul?</SpeechBubble>
      </Stack>
      {speechBubbleSizes.map((size) => (
        <SpeechBubble key={size} size={size}>
          Look at the picture again. Who has an umbrella?
        </SpeechBubble>
      ))}
    </Stack>
  ),
};
