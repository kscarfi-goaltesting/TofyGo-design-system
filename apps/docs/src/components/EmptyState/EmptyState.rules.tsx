import { PassportIcon, ChartIcon } from '@tofygo/icons';
import { Button, Card, EmptyState, Stack, TofyStage } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'beginning': {
    do: <EmptyState icon={PassportIcon} title="No stamps yet. Where first?" />,
    dont: <EmptyState icon={PassportIcon} title="No data" />,
  },
  'one-step': {
    do: <EmptyState icon={PassportIcon} title="No stamps yet. Where first?" action={<Button>Pick a city</Button>} />,
    dont: (
      <EmptyState
        icon={PassportIcon}
        title="No stamps yet. Where first?"
        action={
          <Stack gap="xs" align="stretch">
            <Button>Pick a city</Button>
            <Button>Play a game</Button>
            <Button>Read a story</Button>
          </Stack>
        }
      />
    ),
  },
  'calm-adult': {
    do: (
      <Card>
        <EmptyState icon={ChartIcon} title="The first report comes on Monday" />
      </Card>
    ),
    dont: (
      <Card>
        <Stack gap="sm" align="center">
          <TofyStage motion="jump" alt="" paused />
          <EmptyState icon={ChartIcon} title="The first report comes on Monday" />
        </Stack>
      </Card>
    ),
  },
} satisfies RuleExamples;
