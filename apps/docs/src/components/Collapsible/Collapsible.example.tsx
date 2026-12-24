import { Card, Collapsible, Heading, Stack, Text } from '@tofygo/ui';

export default function Example() {
  return (
    <Card>
      <Stack gap="xs">
        <Heading level={3}>A long way home</Heading>
        <Text>Listen first. Then read along.</Text>
        <Collapsible label="Show the text" openLabel="Hide the text">
          The train left at nine. Deniz had a small suitcase. The map was in it.
        </Collapsible>
      </Stack>
    </Card>
  );
}
