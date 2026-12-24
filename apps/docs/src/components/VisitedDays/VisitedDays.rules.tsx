import { Stack, Text, VisitedDays } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const today = '2026-12-24';
const week = ['2026-12-21', '2026-12-23', today];

export default {
  'total': {
    do: <VisitedDays today={today} days={week} total={23} />,
    dont: (
      <Stack gap="xs">
        <Text strong>3 day streak</Text>
        <VisitedDays today={today} days={week} total={3} />
      </Stack>
    ),
  },
  'quiet-gap': {
    do: <VisitedDays today={today} days={week} total={23} />,
    dont: (
      <Stack gap="xs">
        <VisitedDays today={today} days={week} total={23} />
        <Text>You missed Tuesday</Text>
      </Stack>
    ),
  },
  'first-task': {
    do: <VisitedDays today={today} days={week} total={23} />,
    dont: (
      <Stack gap="xs">
        <VisitedDays today={today} days={week.slice(0, 2)} total={22} />
        <Text>Your paw print comes tonight</Text>
      </Stack>
    ),
  },
} satisfies RuleExamples;
