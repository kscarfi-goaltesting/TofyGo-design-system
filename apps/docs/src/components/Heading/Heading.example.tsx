import { Card, Heading, Stack, Text } from '@tofygo/ui';

export default function Example() {
  return (
    <Stack gap="md">
      <Heading level={1}>My passport</Heading>
      <Card>
        <Stack gap="xs">
          <Heading level={2} size="card">
            Istanbul
          </Heading>
          <Text>You learned 12 words here.</Text>
        </Stack>
      </Card>
    </Stack>
  );
}
