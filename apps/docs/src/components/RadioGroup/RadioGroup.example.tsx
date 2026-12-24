import { useState } from 'react';
import { RadioGroup } from '@tofygo/ui';

const levels = [
  { value: 'easy', label: 'Easy', description: 'Short words.' },
  { value: 'medium', label: 'Medium', description: 'Short sentences.' },
  { value: 'hard', label: 'Hard', description: 'Short stories.' },
];

export default function Example() {
  const [level, setLevel] = useState('easy');
  return <RadioGroup label="How hard?" options={levels} value={level} onChange={setLevel} />;
}
