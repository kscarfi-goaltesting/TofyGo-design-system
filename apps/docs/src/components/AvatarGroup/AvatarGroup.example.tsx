import { AvatarGroup, Card, Heading, Stack } from '@ds/ui';

const children = [
  { id: 'a', name: 'Ada', color: 3 },
  { id: 'b', name: 'Deniz', color: 1 },
  { id: 'c', name: 'Emre', color: 2 },
  { id: 'd', name: 'Lina', color: 4 },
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
