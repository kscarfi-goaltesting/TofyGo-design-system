import { Card, Divider, Heading, Stack, Text } from '@tofygo/ui';

export default function Example() {
  return (
    <Card>
      <Stack gap="sm">
        <Heading level={3}>The night bus</Heading>
        <Text>A bus takes a new road home.</Text>
        <Divider />
        <Stack direction="horizontal" gap="sm">
          <Text strong>Istanbul</Text>
          <Divider orientation="vertical" />
          <Text strong>12 pages</Text>
        </Stack>
      </Stack>
    </Card>
  );
}
