import { Button, Heading, Stack, Surface, Text } from '@ds/ui';

export default function Example() {
  return (
    <Surface tone="brand" emblem="bottom-right" rounded>
      <Stack gap="md">
        <Stack gap="xs">
          <Heading level={2}>Istanbul is in your passport.</Heading>
          <Text>Twenty-three days on the road.</Text>
        </Stack>
        <Stack direction="horizontal">
          <Button variant="accent">Open passport</Button>
        </Stack>
      </Stack>
    </Surface>
  );
}
