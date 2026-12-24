import { NumberInput, TextField } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'right-step': {
    do: <NumberInput label="Daily time" defaultValue={20} step={5} min={5} max={60} unit="minutes" />,
    dont: <NumberInput label="Daily time" defaultValue={21} step={1} min={1} max={60} unit="minutes" />,
  },
  'unit': {
    do: <NumberInput label="Daily time" defaultValue={20} step={5} min={5} max={60} unit="minutes" />,
    dont: <NumberInput label="Daily time" defaultValue={20} step={5} min={5} max={60} />,
  },
  'not-for-codes': {
    do: <TextField label="School number" defaultValue="0412" />,
    dont: <NumberInput label="School number" defaultValue={412} />,
  },
} satisfies RuleExamples;
