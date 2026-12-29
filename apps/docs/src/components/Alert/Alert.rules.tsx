import { MicrophoneOffIcon } from '@ds/icons';
import { Alert, Button, Stack } from '@ds/ui';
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
  'danger-rare': {
    do: (
      <Alert tone="danger" title="Deleting is permanent">
        Stamps and reports go with the account.
      </Alert>
    ),
    dont: (
      <Alert tone="danger" title="Reports come on Mondays">
        The next one is ready in two days.
      </Alert>
    ),
  },
  'one-tint': {
    do: (
      <Stack gap="xs">
        <Alert tone="correct" variant="tinted" title="Saved to your notebook" />
        <Alert title="New words are ready" />
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Alert tone="correct" variant="tinted" title="Saved to your notebook" />
        <Alert tone="info" variant="tinted" title="New words are ready" />
        <Alert tone="not-yet" variant="tinted" title="One word to go" />
      </Stack>
    ),
  },
} satisfies RuleExamples;
