import { Button, NumberPad, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'one-check': {
    do: <NumberPad label="Your answer" defaultValue="7" onSubmit={() => {}} />,
    dont: (
      <Stack gap="md" align="stretch">
        <NumberPad label="Your answer" defaultValue="7" onSubmit={() => {}} />
        <Button>Check</Button>
      </Stack>
    ),
  },
  'limit': {
    do: <NumberPad label="Your answer" maxLength={2} defaultValue="24" />,
    dont: <NumberPad label="Your answer" defaultValue="244444444" />,
  },
  'big-keys': {
    do: <NumberPad label="Your answer" size="lg" defaultValue="7" />,
    dont: (
      <div style={{ inlineSize: 148 }}>
        <NumberPad label="Your answer" defaultValue="7" />
      </div>
    ),
  },
} satisfies RuleExamples;
