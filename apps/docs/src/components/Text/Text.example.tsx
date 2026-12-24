import { Card, Stack, Text } from '@tofygo/ui';

export default function Example() {
  return (
    <Card>
      <Stack gap="xs">
        <Text size="word" lang="en">
          suitcase
        </Text>
        <Text lang="en">My suitcase is blue.</Text>
        <Text size="helper" tone="soft" lang="tr">
          bavul
        </Text>
      </Stack>
    </Card>
  );
}
