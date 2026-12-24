import { Button, Checkbox, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'positive-label': {
    do: <Checkbox label="Email me a weekly report" defaultChecked />,
    dont: <Checkbox label="Do not email me reports" />,
  },
  'starts-empty': {
    do: <Checkbox label="Email me news and offers" />,
    dont: <Checkbox label="Email me news and offers" defaultChecked />,
  },
  'one-question': {
    do: (
      <Stack gap="xs">
        <Checkbox label="Email me a weekly report" defaultChecked />
        <Checkbox label="Email me news" />
      </Stack>
    ),
    dont: <Checkbox label="Email me reports and news" defaultChecked />,
  },
  'say-what-is-missing': {
    do: (
      <Stack gap="sm">
        <Checkbox label="I agree to the terms" status="not-yet" message="Tick this box to go on." />
        <Button>Create account</Button>
      </Stack>
    ),
    dont: (
      <Stack gap="sm">
        <Checkbox label="I agree to the terms" />
        <Button disabled>Create account</Button>
      </Stack>
    ),
  },
} satisfies RuleExamples;
