import { SuitcaseIcon, UserIcon } from '@ds/icons';
import { Avatar, Button, Stack, Text } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const Person = ({ name, color, shown = true }: { name: string; color: 1 | 3; shown?: boolean }) => (
  <Stack direction="horizontal" gap="xs" align="center">
    <Avatar name={name} color={color} decorative={shown} />
    {shown && <Text size="label">{name}</Text>}
  </Stack>
);

export default {
  'no-photo': {
    do: <Avatar name="Ada" item={SuitcaseIcon} color={4} size="lg" />,
    dont: (
      <Stack gap="sm" align="start">
        <Avatar name="Ada" item={UserIcon} color={2} size="lg" />
        <Button size="sm" variant="secondary">
          Upload a photo
        </Button>
      </Stack>
    ),
  },
  'name-near': {
    do: (
      <Stack gap="xs">
        <Person name="Deniz" color={1} />
        <Person name="Defne" color={3} />
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Person name="Deniz" color={1} shown={false} />
        <Person name="Defne" color={3} shown={false} />
      </Stack>
    ),
  },
  'say-once': {
    do: (
      <Stack gap="xs">
        <Person name="Deniz" color={1} />
        <Text size="helper" tone="soft">
          Heard: Deniz
        </Text>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Person name="Deniz" color={1} />
        <Text size="helper" tone="soft">
          Heard: Deniz, image, Deniz
        </Text>
      </Stack>
    ),
  },
  'one-shape': {
    do: (
      <Stack direction="horizontal" gap="xs">
        <Avatar name="Deniz" shape="circle" />
        <Avatar name="Mira" color={2} shape="circle" />
        <Avatar name="Ada" color={3} shape="circle" />
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="xs">
        <Avatar name="Deniz" shape="circle" />
        <Avatar name="Mira" color={2} />
        <Avatar name="Ada" color={3} shape="circle" />
      </Stack>
    ),
  },
} satisfies RuleExamples;
