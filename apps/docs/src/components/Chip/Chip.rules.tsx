import { BookIcon } from '@ds/icons';
import { Chip, ScrollArea, Stack } from '@ds/ui';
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
      <ScrollArea orientation="horizontal" label="Topics">
        <Stack direction="horizontal" gap="xs">
          {['Animals', 'Food', 'Space', 'Sport', 'Music'].map((topic) => (
            <Chip key={topic} onChange={() => {}}>
              {topic}
            </Chip>
          ))}
        </Stack>
      </ScrollArea>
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
