import { Card, Heading, ScrollArea, Stack, Text } from '@ds/ui';

const words = ['apple', 'backpack', 'bicycle', 'bottle', 'bread', 'bridge', 'camera', 'clock', 'flower', 'key', 'map', 'orange'];

export default function Example() {
  return (
    <Card>
      <Stack gap="sm">
        <Heading level={3}>Words</Heading>
        <ScrollArea label="Words" maxHeight="sm">
          <Stack gap="xs">
            {words.map((word) => (
              <Text key={word} size="label">
                {word}
              </Text>
            ))}
          </Stack>
        </ScrollArea>
      </Stack>
    </Card>
  );
}
