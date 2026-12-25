import { Button, Card, LoadingState, Stack, CharacterStage } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'no-percent': {
    do: (
      <Card>
        <LoadingState size="md" phase="loading" />
      </Card>
    ),
    dont: (
      <Card>
        <LoadingState size="md" phase="loading" title="Loading 42%" />
      </Card>
    ),
  },
  'way-out': {
    do: (
      <Card>
        <LoadingState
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
        <LoadingState size="md" phase="long" title="Loading…" longMessage="Please wait." />
      </Card>
    ),
  },
  'still-character': {
    do: (
      <Card>
        <Stack gap="none" align="center">
          <CharacterStage pose="suitcase" alt="" />
          <LoadingState size="md" phase="loading" />
        </Stack>
      </Card>
    ),
    dont: (
      <Card>
        <Stack gap="none" align="center">
          <CharacterStage motion="walk" alt="" paused />
          <LoadingState size="md" phase="loading" />
        </Stack>
      </Card>
    ),
  },
} satisfies RuleExamples;
