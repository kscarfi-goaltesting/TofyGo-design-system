import { AlertIcon } from '@tofygo/icons';
import { Button, Card, EmptyState, OfflineState, Spinner, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const nothing = () => {};

export default {
  'no-blame': {
    do: (
      <Card>
        <OfflineState onRetry={nothing} />
      </Card>
    ),
    dont: (
      <Card>
        <EmptyState icon={AlertIcon} title="Connection error 503" action={<Button size="md">Try again</Button>} />
      </Card>
    ),
  },
  'what-stays': {
    do: (
      <Card>
        <OfflineState description="Your stamps are still here." onRetry={nothing} />
      </Card>
    ),
    dont: (
      <Card>
        <OfflineState description="Your last task may be deleted." onRetry={nothing} />
      </Card>
    ),
  },
  'one-button': {
    do: (
      <Card>
        <OfflineState retrying onRetry={nothing} />
      </Card>
    ),
    dont: (
      <Card>
        <EmptyState
          title="No internet right now."
          action={
            <Stack gap="sm" align="center">
              <Button size="md" disabled>
                Try again
              </Button>
              <Spinner delayed={false} />
            </Stack>
          }
        />
      </Card>
    ),
  },
} satisfies RuleExamples;
