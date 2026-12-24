import { Calendar, DatePicker, Stack, Text, TextField } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const heard = (label: string) => (
  <Stack gap="xs">
    <Calendar label={label} defaultValue="2026-12-17" />
    <Text size="helper" tone="soft">
      Heard: {label}, December 2026
    </Text>
  </Stack>
);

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
    do: heard('Report day'),
    dont: heard('Date'),
  },
} satisfies RuleExamples;
