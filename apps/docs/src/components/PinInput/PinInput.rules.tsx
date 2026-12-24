import { Button, PinInput, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'where-is-it': {
    do: <PinInput label="Class code" description="Your teacher has it." />,
    dont: <PinInput label="Code" />,
  },
  'no-button': {
    do: <PinInput label="Class code" defaultValue="1204" status="correct" message="You are in!" />,
    dont: (
      <Stack gap="md" align="stretch">
        <PinInput label="Class code" defaultValue="1204" />
        <Button>Send the code</Button>
      </Stack>
    ),
  },
  'keep-the-code': {
    do: <PinInput label="Class code" defaultValue="1240" status="not-yet" message="Not yet. Look once more." />,
    dont: <PinInput label="Class code" status="not-yet" message="Not yet. Type it all again." />,
  },
} satisfies RuleExamples;
