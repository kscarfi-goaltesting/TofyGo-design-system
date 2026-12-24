import { AvatarGroup, Card, Heading, Stack } from '@tofygo/ui';

const children = [
  { id: 'a', name: 'Ada', ink: 'city-park' },
  { id: 'b', name: 'Deniz', ink: 'passport' },
  { id: 'c', name: 'Emre', ink: 'dusk' },
  { id: 'd', name: 'Lina', ink: 'street-light' },
] as const;

export default function Example() {
  return (
    <Card>
      <Stack gap="sm">
        <Heading level={3}>Class 4A</Heading>
        <AvatarGroup label="Class 4A" avatars={children} max={3} />
      </Stack>
    </Card>
  );
}
