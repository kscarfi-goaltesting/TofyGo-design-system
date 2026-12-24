import { MicrophoneOffIcon } from '@tofygo/icons';
import { Alert, Button, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'next-step': {
    do: (
      <Alert icon={MicrophoneOffIcon} title="Your microphone is off">
        You can still listen and read.
      </Alert>
    ),
    dont: <Alert icon={MicrophoneOffIcon} title="Microphone unavailable" />,
  },
  'quiet-action': {
    do: (
      <Alert
        icon={MicrophoneOffIcon}
        title="Your microphone is off"
        action={
          <Button variant="quiet" size="sm">
            Try again
          </Button>
        }
      />
    ),
    dont: <Alert icon={MicrophoneOffIcon} title="Your microphone is off" action={<Button>Try again</Button>} />,
  },
  'one-box': {
    do: (
      <Alert title="Two files need a change">
        One is over 10 MB. One is not a picture.
      </Alert>
    ),
    dont: (
      <Stack gap="xs">
        <Alert title="Two files need a change" />
        <Alert title="One is over 10 MB" />
        <Alert title="One is not a picture" />
      </Stack>
    ),
  },
  'critical-rare': {
    do: (
      <Alert tone="critical" title="Deleting is permanent">
        Stamps and reports go with the account.
      </Alert>
    ),
    dont: (
      <Alert tone="critical" title="This file is over 10 MB">
        Pick a smaller one to add it.
      </Alert>
    ),
  },
} satisfies RuleExamples;
