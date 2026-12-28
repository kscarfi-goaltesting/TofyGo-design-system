import { AppProvider } from '@ds/ui';
import { useState } from 'react';
import { silentAudio } from '../../media/demo-sound.ts';
import type { Meta, StoryObj } from '../../story.ts';
import { Question, type QuestionProps } from './Question.tsx';

const talk = silentAudio(4);

const meta = {
  id: 'ekranlar-soru',
  title: 'Ekranlar/Soru',
  component: Question,
  args: {
    city: 'cairo',
    speaker: 'woman-at-market',
    questions: [
      {
        id: 'trip',
        title: 'What is the talk about?',
        audio: 'talk-trip.mp3',
        options: [
          { value: 'trip', label: 'A school trip' },
          { value: 'fair', label: 'A science fair' },
          { value: 'game', label: 'A sports game' },
        ],
        answer: 'trip',
        hint: 'Listen for the word “bus”.',
      },
      {
        id: 'time',
        title: 'When does the bus leave?',
        audio: 'talk-trip.mp3',
        options: [
          { value: 'eight', label: 'At eight' },
          { value: 'nine', label: 'At nine' },
          { value: 'ten', label: 'At ten' },
        ],
        answer: 'nine',
        hint: 'It is after eight.',
      },
      {
        id: 'bring',
        title: 'What do the children bring?',
        audio: 'talk-trip.mp3',
        options: [
          { value: 'hat', label: 'A hat' },
          { value: 'book', label: 'A book' },
          { value: 'ball', label: 'A ball' },
        ],
        answer: 'hat',
        hint: 'It is a sunny day.',
      },
    ],
    onClose: () => {},
  },
  parameters: { bleed: true, screen: 'Question' },
} satisfies Meta<typeof Question>;
export default meta;

/** Kapatınca ve görev bitince ekran baştan başlar: gerçek uygulamada şehir ekranına dönülür. */
function Loop(props: QuestionProps) {
  const [round, setRound] = useState(0);
  return (
    <AppProvider createAudio={talk}>
      <Question
        {...props}
        key={round}
        onClose={() => {
          props.onClose();
          setRound(round + 1);
        }}
      />
    </AppProvider>
  );
}

export const Default: StoryObj<typeof meta> = { render: (args) => <Loop {...args} /> };
