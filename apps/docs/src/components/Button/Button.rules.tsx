import { Button, Stack, Surface, TextField } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'one-primary': {
    do: (
      <Stack gap="xs">
        <Button variant="secondary" fullWidth>
          Listen again
        </Button>
        <Button fullWidth>Continue</Button>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Button fullWidth>Listen again</Button>
        <Button fullWidth>Continue</Button>
      </Stack>
    ),
  },
  'verb-first': {
    do: <Button>Open passport</Button>,
    dont: <Button>OK</Button>,
  },
  'keep-enabled': {
    do: (
      <Stack gap="sm">
        <TextField label="Class name" status="not-yet" message="Write a name first." />
        <Button>Save</Button>
      </Stack>
    ),
    dont: (
      <Stack gap="sm">
        <TextField label="Class name" />
        <Button disabled>Save</Button>
      </Stack>
    ),
  },
  'accent-on-dark': {
    do: (
      <Surface tone="night" rounded>
        <Button variant="accent">Press</Button>
      </Surface>
    ),
    dont: (
      <Surface tone="morning" rounded>
        <Button variant="accent">Press</Button>
      </Surface>
    ),
  },
} satisfies RuleExamples;
