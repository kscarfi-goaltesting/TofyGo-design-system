import { Calendar, DatePicker, Stack, TextField } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  limits: {
    do: <Calendar label="Lesson day" defaultValue="2026-12-17" min="2026-12-14" max="2026-12-25" />,
    dont: <Calendar label="Lesson day" defaultValue="2026-12-17" />,
  },
  'form-field': {
    do: (
      <Stack>
        <TextField label="Class" defaultValue="Class 4B" />
        <DatePicker label="Report day" defaultValue="2026-12-17" />
      </Stack>
    ),
    dont: (
      <Stack>
        <TextField label="Class" defaultValue="Class 4B" />
        <Calendar label="Report day" defaultValue="2026-12-17" />
      </Stack>
    ),
  },
  'clear-label': {
    do: <Calendar label="Report day" defaultValue="2026-12-17" />,
    dont: <Calendar label="Date" defaultValue="2026-12-17" />,
  },
} satisfies RuleExamples;
