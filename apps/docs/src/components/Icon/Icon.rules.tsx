import { CalendarIcon, CheckIcon, ListenIcon, MapPointIcon, MicrophoneIcon, NotYetIcon, PassportIcon, StarIcon } from '@tofygo/icons';
import { Icon, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'next-to-word': {
    do: (
      <Stack gap="xs">
        <Stack direction="horizontal" gap="xs">
          <Icon icon={PassportIcon} tone="primary" />
          <Text strong>My passport</Text>
        </Stack>
        <Stack direction="horizontal" gap="xs">
          <Icon icon={CalendarIcon} tone="primary" />
          <Text strong>My days</Text>
        </Stack>
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="md">
        <Icon icon={PassportIcon} tone="primary" size="md" />
        <Icon icon={CalendarIcon} tone="primary" size="md" />
        <Icon icon={MapPointIcon} tone="primary" size="md" />
      </Stack>
    ),
  },
  'one-per-line': {
    do: (
      <Stack direction="horizontal" gap="xs">
        <Icon icon={ListenIcon} />
        <Text>Listen and pick the picture.</Text>
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="xs">
        <Icon icon={ListenIcon} />
        <Icon icon={MicrophoneIcon} />
        <Text>Listen and pick the picture.</Text>
        <Icon icon={StarIcon} />
      </Stack>
    ),
  },
  'shape-too': {
    do: (
      <Stack gap="xs">
        <Stack direction="horizontal" gap="xs">
          <Icon icon={CheckIcon} tone="correct" />
          <Text>an apple</Text>
        </Stack>
        <Stack direction="horizontal" gap="xs">
          <Icon icon={NotYetIcon} tone="not-yet" />
          <Text>a hat</Text>
        </Stack>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Stack direction="horizontal" gap="xs">
          <Icon icon={StarIcon} tone="correct" />
          <Text>an apple</Text>
        </Stack>
        <Stack direction="horizontal" gap="xs">
          <Icon icon={StarIcon} tone="not-yet" />
          <Text>a hat</Text>
        </Stack>
      </Stack>
    ),
  },
} satisfies RuleExamples;
