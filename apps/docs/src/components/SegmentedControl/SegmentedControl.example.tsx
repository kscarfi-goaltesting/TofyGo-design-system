import { useState } from 'react';
import { SegmentedControl, Stack, Text } from '@tofygo/ui';

const levels = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

export default function Example() {
  const [level, setLevel] = useState('easy');

  return (
    <Stack gap="sm">
      <SegmentedControl label="Level" options={levels} value={level} onChange={setLevel} fullWidth />
      <Text tone="soft">{level === 'hard' ? 'Long words. Take your time.' : 'Short words first.'}</Text>
    </Stack>
  );
}
