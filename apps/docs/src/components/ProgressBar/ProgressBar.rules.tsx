import { ProgressBar, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'count': {
    do: <ProgressBar label="Words this week" value={6} max={10} />,
    dont: <ProgressBar label="Words this week" value={6} max={10} valueLabel="60 percent" />,
  },
  'one-thing': {
    do: (
      <Stack gap="md" align="stretch">
        <ProgressBar label="Words" value={6} max={10} />
        <ProgressBar label="Stories" value={1} max={3} />
      </Stack>
    ),
    dont: <ProgressBar label="Words, stories and games" value={7} max={18} />,
  },
  'no-debt': {
    do: <ProgressBar label="Words this week" value={6} max={10} />,
    dont: <ProgressBar label="Words this week" value={6} max={10} valueLabel="4 still missing" />,
  },
} satisfies RuleExamples;
