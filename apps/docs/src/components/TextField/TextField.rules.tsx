import { Stack, TextField } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'label-stays': {
    do: <TextField label="Class name" placeholder="Class 4B" />,
    dont: <TextField label="Class name" hideLabel placeholder="Class name" />,
  },
  'say-the-fix': {
    do: <TextField label="E-mail" defaultValue="name.example.com" status="not-yet" message="Add an @, like name@example.com." />,
    dont: <TextField label="E-mail" defaultValue="name.example.com" status="not-yet" message="Invalid value." />,
  },
  'width-fits': {
    do: (
      <Stack>
        <TextField label="Daily goal" defaultValue="12" suffix="words" />
      </Stack>
    ),
    dont: (
      <Stack>
        <TextField label="Daily goal" defaultValue="12" />
      </Stack>
    ),
  },
} satisfies RuleExamples;
