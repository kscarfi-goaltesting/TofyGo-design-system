import { useState } from 'react';
import { AnswerGroup, AppProvider, Button, Grid, QuestionHeader, SceneCard, Stack, Text, type CityName } from '@ds/ui';
import { silentAudio } from '../../media/demo-sound.ts';
import type { Meta, StoryObj } from '../../story.ts';

const talk = silentAudio(2.4);
const listen = () => {};

const meta = {
  id: 'scene-card',
  title: 'Bileşenler/Soru/SceneCard',
  component: SceneCard,
  args: { city: 'cairo', speaker: 'woman-at-market', audio: 'talk.mp3' },
  decorators: [
    (Story) => (
      <AppProvider createAudio={talk}>
        <Story />
      </AppProvider>
    ),
  ],
} satisfies Meta<typeof SceneCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Örnek çalıcı sessizdir: basınca görünen her şey gerçektir, ses çıkmaz. */
export const Default: Story = {};
/** Alçak kart: dört şıklı soruda ve kısa telefonda. */
export const Low: Story = { args: { size: 'md' } };

/** Kalan yeri dolduran boy, yer buton kadarken: resim butonun yanındadır. */
export const Strip: Story = { args: { size: 'fill' } };
export const Playing: Story = { args: { audio: undefined, onListen: listen, playing: true } };
/** Konuşan verilmezse ya da marka komşusunu çizmemişse kart yalnızca yeri ve sesi gösterir. */
export const PlaceOnly: Story = { args: { speaker: undefined, audio: undefined, onListen: listen, playing: true } };
/** Ses verilmezse dinle butonu da oyuğu da yoktur. */
export const Silent: Story = { args: { audio: undefined } };
/** Markanın çizmediği şehirde yalnızca dinle butonu kalır. Ekran bunu `hasScene` ile önceden bilir ve düz açılır. */
export const NotDrawn: Story = { args: { city: 'my-city' as CityName } };

const options = [
  { value: 'trip', label: 'A school trip' },
  { value: 'fair', label: 'A science fair' },
  { value: 'game', label: 'A sports game' },
];
const questions = ['What is the talk about?', 'What time is the bus?', 'What do they need?'];
/** Soru değişir, sahne yerinde kalır: aynı konuşma sürüyor. */
export const NextQuestion: Story = {
  render: function Render(args) {
    const [turn, setTurn] = useState(0);
    return (
      <Stack gap="md" align="stretch">
        <SceneCard {...args} />
        <QuestionHeader position={{ value: turn + 1, total: 3 }}>{questions[turn]!}</QuestionHeader>
        <Button onPress={() => setTurn((turn + 1) % questions.length)}>Next question</Button>
      </Stack>
    );
  },
};

/** Kartın yeri: soru ve şıkların üstünde. Altında boyları ve konuşan komşular. */
export const Overview: Story = {
  render: () => (
    <Stack gap="xl" align="stretch">
      <Stack gap="md" align="stretch">
        <SceneCard city="cairo" speaker="woman-at-market" audio="talk.mp3" />
        <QuestionHeader>What is the talk about?</QuestionHeader>
        <AnswerGroup label="What is the talk about?" options={options} answer="trip" />
      </Stack>
      <Grid itemWidth="lg" gap="lg">
        {(
          [
            ['lg, çalarken', 'lisbon', 'grandfather-reading', 'lg', true],
            ['lg, sessiz', 'tokyo', 'child-on-bicycle', 'lg', false],
            ['md, çalarken', 'london', 'teen-with-ball', 'md', true],
            ['md, konuşan yok', 'rio', undefined, 'md', true],
            ['fill, yer azken', 'cairo', 'woman-at-market', 'fill', false],
          ] as const
        ).map(([name, city, speaker, size, playing]) => (
          <Stack key={name} gap="xs" align="stretch">
            <SceneCard city={city} speaker={speaker} size={size} onListen={listen} playing={playing} />
            <Text size="helper">
              {name}
            </Text>
          </Stack>
        ))}
      </Grid>
    </Stack>
  ),
};
