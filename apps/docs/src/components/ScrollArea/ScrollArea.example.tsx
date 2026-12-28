import { Card, Heading, List, ListItem, ScrollArea, Stack } from '@ds/ui';

const words = ['apple', 'backpack', 'bicycle', 'bottle', 'bread', 'bridge', 'camera', 'clock', 'flower', 'key', 'map', 'orange'];

export default function Example() {
  return (
    <Card>
      <Stack gap="sm">
        <Heading level={3}>Words</Heading>
        <ScrollArea label="Words" maxHeight="sm">
          <List>
            {words.map((word) => (
              <ListItem key={word} size="md" title={word} />
            ))}
          </List>
        </ScrollArea>
      </Stack>
    </Card>
  );
}
