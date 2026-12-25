import { StarIcon } from '@ds/icons';
import { AvatarGroup, Badge, Stack, Text } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const colors = [1, 4, 3, 2, 5] as const;
const named = (names: string[]) => names.map((name, index) => ({ id: `${name}-${index}`, name, color: colors[index % 5]! }));
const five = named(['Ada', 'Deniz', 'Emre', 'Lina', 'Mira']);
const many = named(Array.from({ length: 24 }, (_, index) => 'ADELMBCKSTNO'[index % 12]!));

export default {
  'no-rank': {
    do: (
      <Stack gap="xs">
        <Text size="label">Class 4A</Text>
        <AvatarGroup label="Class 4A" avatars={five} />
      </Stack>
    ),
    dont: (
      <Stack gap="xs" align="start">
        <Badge icon={StarIcon}>Most stars first</Badge>
        <AvatarGroup label="Class 4A" avatars={[...five].reverse()} />
      </Stack>
    ),
  },
  'few': {
    do: <AvatarGroup label="Class 4A" avatars={many} max={5} size="sm" />,
    dont: <AvatarGroup label="Class 4A" avatars={many} size="sm" />,
  },
  'label': {
    do: (
      <Stack gap="xs">
        <Text size="label">Class 4A</Text>
        <AvatarGroup label="Class 4A" avatars={five} />
      </Stack>
    ),
    dont: <AvatarGroup label="Class 4A" avatars={five} />,
  },
} satisfies RuleExamples;
