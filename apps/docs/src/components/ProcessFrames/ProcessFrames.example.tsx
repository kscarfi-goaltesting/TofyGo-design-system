import { useState } from 'react';
import { Button, ProcessFrames, QuestionHeader, Stack } from '@tofygo/ui';

const frames = [
  { id: 'bus', word: 'bus', alt: 'A big car for many people', caption: 'We get on the bus.' },
  { id: 'ticket', word: 'ticket', alt: 'A small paper', caption: 'First we buy a ticket.' },
  { id: 'bench', word: 'bench', alt: 'A long seat outside', caption: 'We sit and wait.' },
] as const;

export default function Example() {
  const [checked, setChecked] = useState(false);
  return (
    <Stack gap="md" align="stretch">
      <QuestionHeader>What happens first?</QuestionHeader>
      {/* Çocuk bir kareyi taşıyınca denetim kapanır; "Check" yeniden denetler. */}
      <ProcessFrames label="Going by bus" frames={frames} answer={['ticket', 'bench', 'bus']} checked={checked} onOrder={() => setChecked(false)} />
      <Button onPress={() => setChecked(true)}>Check</Button>
    </Stack>
  );
}
