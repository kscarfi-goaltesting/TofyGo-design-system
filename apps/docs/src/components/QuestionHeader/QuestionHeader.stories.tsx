import { useState } from 'react';
import { AnswerGroup, Button, Card, LearningImage, QuestionHeader, Stack, AppProvider } from '@ds/ui';
import { silentAudio } from '../../media/demo-sound.ts';
import { pictures } from '../../media/index.ts';
import type { Meta, StoryObj } from '../../story.ts';

const sentence = silentAudio(1.8);

const meta = {
  id: 'question-header',
  title: 'Bileşenler/Soru/QuestionHeader',
  component: QuestionHeader,
  args: { children: 'What is the talk about?', audio: 'talk.mp3', position: { value: 6, total: 10 } },
  decorators: [
    (Story) => (
      <AppProvider createAudio={sentence}>
        <Story />
      </AppProvider>
    ),
  ],
} satisfies Meta<typeof QuestionHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Örnek çalıcı sessizdir: basınca görünen her şey gerçektir, ses çıkmaz. */
export const Default: Story = {};
/** Okuma sorusunda dinle butonu yoktur. */
export const TextOnly: Story = { args: { children: 'Which place keeps old things?', audio: undefined } };
export const Playing: Story = { args: { audio: undefined, onListen: () => {}, playing: true } };
/** İki satıra inen soru. Buton ortada kalır. */
export const TwoLines: Story = { args: { children: 'What will the girl do after her music lesson?' } };

const options = [
  { value: 'station', label: 'A train station' },
  { value: 'museum', label: 'A museum' },
  { value: 'greenhouse', label: 'A greenhouse' },
];

function Question() {
  return (
    <Stack gap="md" align="stretch">
      <QuestionHeader audio="where.mp3" position={{ value: 3, total: 10 }}>
        Where is the family?
      </QuestionHeader>
      <LearningImage source={pictures.museum} alt="Three people look at a big stone statue" />
      <AnswerGroup label="Where is the family?" options={options} answer="museum" />
    </Stack>
  );
}

const questions = ['Where is the family?', 'What do they look at?', 'Who has a red hat?'];
/** Yeni soru alttan gelir, dinle butonu yerinde kalır. */
export const NextQuestion: Story = {
  render: function Render(args) {
    const [turn, setTurn] = useState(0);
    return (
      <Stack>
        <QuestionHeader {...args} position={{ value: turn + 1, total: 3 }}>
          {questions[turn]!}
        </QuestionHeader>
        <Button onPress={() => setTurn((turn + 1) % questions.length)}>Next question</Button>
      </Stack>
    );
  },
};

/** Sorunun yeri: başlık, görsel, şıklar. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" align="stretch">
      <Question />
      <Card>
        <QuestionHeader>Which word starts with K?</QuestionHeader>
      </Card>
    </Stack>
  ),
};
