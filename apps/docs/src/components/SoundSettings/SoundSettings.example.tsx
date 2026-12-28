import { Card, Heading, SoundSettings, Stack } from '@ds/ui';

export default function Example() {
  return (
    <Card>
      <Stack gap="xs" align="stretch">
        <Heading level={2} size="card">
          Sounds
        </Heading>
        <SoundSettings />
      </Stack>
    </Card>
  );
}
