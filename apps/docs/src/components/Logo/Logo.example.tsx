import { Button, Logo, Stack, Surface, Text } from '@ds/ui';

export default function Example() {
  return (
    <Surface tone="page" emblem="top-right" rounded>
      <Stack gap="lg" align="start">
        <Logo kind="horizontal" />
        <Text>Pack your bag. The first city is waiting.</Text>
        <Button>Start</Button>
      </Stack>
    </Surface>
  );
}
