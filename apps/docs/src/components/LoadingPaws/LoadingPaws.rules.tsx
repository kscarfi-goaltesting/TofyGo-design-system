import { Button, Card, LoadingPaws, Stack, TofyStage } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'no-percent': {
    do: (
      <Card>
        <LoadingPaws size="md" phase="loading" />
      </Card>
    ),
    dont: (
      <Card>
        <LoadingPaws size="md" phase="loading" title="Loading 42%" />
      </Card>
    ),
  },
  'way-out': {
    do: (
      <Card>
        <LoadingPaws
          size="md"
          phase="long"
          action={
            <Button size="md" variant="quiet">
              Go back
            </Button>
          }
        />
      </Card>
    ),
    dont: (
      <Card>
        <LoadingPaws size="md" phase="long" title="Loading…" longMessage="Please wait." />
      </Card>
    ),
  },
  'no-tofy': {
    do: (
      <Card>
        <LoadingPaws size="md" phase="loading" />
      </Card>
    ),
    dont: (
      <Card>
        <Stack gap="none" align="center">
          <TofyStage motion="walk" alt="" paused />
          <LoadingPaws size="md" phase="loading" />
        </Stack>
      </Card>
    ),
  },
} satisfies RuleExamples;
