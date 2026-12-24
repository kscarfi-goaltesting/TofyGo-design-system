import { Button, Logo, Stack, Surface, Text } from '@tofygo/ui';

export default function Example() {
  return (
    <Surface tone="morning" paw="top-right" rounded>
      <Stack gap="lg" align="start">
        <Logo kind="horizontal" />
        <Text>Pack your bag. The first city is waiting.</Text>
        <Button>Start</Button>
      </Stack>
    </Surface>
  );
}
