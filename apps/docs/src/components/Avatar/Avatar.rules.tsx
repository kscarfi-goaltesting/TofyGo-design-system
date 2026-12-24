import { SuitcaseIcon, UserIcon } from '@tofygo/icons';
import { Avatar, Button, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const Person = ({ name, ink, shown = true }: { name: string; ink: 'passport' | 'city-park'; shown?: boolean }) => (
  <Stack direction="horizontal" gap="xs" align="center">
    <Avatar name={name} ink={ink} decorative={shown} />
    {shown && <Text size="label">{name}</Text>}
  </Stack>
);

export default {
  'no-photo': {
    do: <Avatar name="Ada" item={SuitcaseIcon} ink="street-light" size="lg" />,
    dont: (
      <Stack gap="sm" align="start">
        <Avatar name="Ada" item={UserIcon} ink="dusk" size="lg" />
        <Button size="sm" variant="secondary">
          Upload a photo
        </Button>
      </Stack>
    ),
  },
  'name-near': {
    do: (
      <Stack gap="xs">
        <Person name="Deniz" ink="passport" />
        <Person name="Defne" ink="city-park" />
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Person name="Deniz" ink="passport" shown={false} />
        <Person name="Defne" ink="city-park" shown={false} />
      </Stack>
    ),
  },
  'say-once': {
    do: (
      <Stack gap="xs">
        <Person name="Deniz" ink="passport" />
        <Text size="helper" tone="soft">
          Heard: Deniz
        </Text>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Person name="Deniz" ink="passport" />
        <Text size="helper" tone="soft">
          Heard: Deniz, image, Deniz
        </Text>
      </Stack>
    ),
  },
} satisfies RuleExamples;
