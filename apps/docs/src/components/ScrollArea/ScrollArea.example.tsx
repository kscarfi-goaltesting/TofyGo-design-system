import { Card, Heading, ScrollArea, Stack, Text } from '@tofygo/ui';

const words = ['apple', 'backpack', 'bicycle', 'bottle', 'bread', 'bridge', 'camera', 'clock', 'flower', 'key', 'map', 'orange'];

export default function Example() {
  return (
    <Card>
      <Stack gap="sm">
        <Heading level={3}>Words</Heading>
        <ScrollArea label="Words" maxHeight="sm">
          <Stack gap="sm">
            {words.map((word) => (
              <Text key={word}>{word}</Text>
            ))}
          </Stack>
        </ScrollArea>
      </Stack>
    </Card>
  );
}
