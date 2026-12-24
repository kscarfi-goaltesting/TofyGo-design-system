import { RadioGroup } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const times = [
  { value: '10', label: '10 minutes' },
  { value: '20', label: '20 minutes' },
  { value: '30', label: '30 minutes' },
];

export default {
  'start-with-one': {
    do: <RadioGroup label="How long today?" options={times} defaultValue="10" />,
    dont: <RadioGroup label="How long today?" options={times} />,
  },
  'all-answers': {
    do: <RadioGroup label="Do you have a pet?" options={[{ value: 'cat', label: 'A cat' }, { value: 'dog', label: 'A dog' }, { value: 'other', label: 'Another pet' }, { value: 'none', label: 'No pet' }]} />,
    dont: <RadioGroup label="Do you have a pet?" options={[{ value: 'cat', label: 'A cat' }, { value: 'dog', label: 'A dog' }]} />,
  },
  'tell-apart': {
    do: <RadioGroup label="How hard?" options={[{ value: '1', label: 'Easy', description: 'Short words.' }, { value: '2', label: 'Medium', description: 'Short sentences.' }]} defaultValue="1" />,
    dont: <RadioGroup label="Level" options={[{ value: '1', label: 'A1' }, { value: '2', label: 'A2' }]} defaultValue="1" />,
  },
} satisfies RuleExamples;
