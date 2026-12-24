import { BookIcon } from '@tofygo/icons';
import { Chip, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'short': {
    do: (
      <Stack direction="horizontal" gap="xs" wrap>
        <Chip defaultSelected>Animals</Chip>
        <Chip onChange={() => {}}>Food</Chip>
      </Stack>
    ),
    dont: <Chip onChange={() => {}}>I would like to learn words about animals</Chip>,
  },
  'one-line-of-chips': {
    do: (
      <Stack direction="horizontal" gap="xs" wrap>
        {['Animals', 'Food', 'Space', 'Sport', 'Music'].map((topic) => (
          <Chip key={topic} onChange={() => {}}>
            {topic}
          </Chip>
        ))}
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="xs">
        {['Animals', 'Food'].map((topic) => (
          <Chip key={topic} onChange={() => {}}>
            {topic}
          </Chip>
        ))}
        <Chip>…</Chip>
      </Stack>
    ),
  },
  'kind': {
    do: (
      <Stack direction="horizontal" gap="xs" wrap>
        <Chip defaultSelected>Easy</Chip>
        <Chip icon={BookIcon}>12 pages</Chip>
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="xs" wrap>
        <Chip defaultSelected>Easy</Chip>
        <Chip icon={BookIcon} onPress={() => {}}>
          12 pages
        </Chip>
      </Stack>
    ),
  },
} satisfies RuleExamples;
