import { Button, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'near-means-related': {
    do: (
      <Stack gap="md">
        <Stack gap="xs">
          <Text strong>Listening</Text>
          <Text size="helper">Four short stories</Text>
        </Stack>
        <Stack gap="xs">
          <Text strong>Speaking</Text>
          <Text size="helper">Six words to say</Text>
        </Stack>
      </Stack>
    ),
    dont: (
      <Stack gap="sm">
        <Text strong>Listening</Text>
        <Text size="helper">Four short stories</Text>
        <Text strong>Speaking</Text>
        <Text size="helper">Six words to say</Text>
      </Stack>
    ),
  },
  'wrap-buttons': {
    do: (
      <Stack direction="horizontal" gap="xs" wrap>
        <Button size="md">Devam et</Button>
        <Button size="md" variant="secondary">
          Yeniden dinle
        </Button>
        <Button size="md" variant="quiet">
          Şimdi değil
        </Button>
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="xs">
        <Button size="md">Devam et</Button>
        <Button size="md" variant="secondary">
          Yeniden dinle
        </Button>
        <Button size="md" variant="quiet">
          Şimdi değil
        </Button>
      </Stack>
    ),
  },
  'targets-apart': {
    do: (
      <Stack gap="sm">
        <Button fullWidth variant="secondary">
          Listen
        </Button>
        <Button fullWidth>Next</Button>
      </Stack>
    ),
    dont: (
      <Stack gap="none">
        <Button fullWidth variant="secondary">
          Listen
        </Button>
        <Button fullWidth>Next</Button>
      </Stack>
    ),
  },
} satisfies RuleExamples;
