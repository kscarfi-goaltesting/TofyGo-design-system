import { BookmarkIcon, ListenIcon, StarIcon, TuningIcon } from '@ds/icons';
import { IconButton, Stack, Text } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'known-icons': {
    do: (
      <Stack direction="horizontal" gap="sm">
        <IconButton icon={ListenIcon} label="Listen to apple" variant="secondary" shape="pill" />
        <Text strong>apple</Text>
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="sm">
        <IconButton icon={TuningIcon} label="Tune" variant="secondary" shape="pill" />
        <Text strong>apple</Text>
      </Stack>
    ),
  },
  'name-the-thing': {
    do: (
      <Stack gap="xs">
        <IconButton icon={ListenIcon} label="Listen to apple" variant="secondary" />
        <Text size="helper">Listen to apple, button</Text>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <IconButton icon={ListenIcon} label="Icon" variant="secondary" />
        <Text size="helper">Icon, button</Text>
      </Stack>
    ),
  },
  'shape-shows-state': {
    do: (
      <Stack direction="horizontal" gap="sm">
        <IconButton icon={BookmarkIcon} selectedIcon={StarIcon} label="Save this word" />
        <IconButton icon={BookmarkIcon} selectedIcon={StarIcon} selected label="Save this word" />
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="sm">
        <IconButton icon={BookmarkIcon} label="Save this word" />
        <IconButton icon={BookmarkIcon} selected label="Save this word" />
      </Stack>
    ),
  },
} satisfies RuleExamples;
