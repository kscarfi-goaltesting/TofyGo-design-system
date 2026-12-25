import { Card, Heading, Stack, Text, Timestamp } from '@ds/ui';

const lesson = '2026-12-25T07:12:00Z';

export default function Example() {
  return (
    <Card>
      <Stack gap="xs">
        <Heading level={2}>Deniz</Heading>
        <Text>
          Last lesson: <Timestamp value={lesson} />
        </Text>
        <Text size="helper" tone="soft">
          The report was ready on <Timestamp value="2026-12-20T15:00:00Z" format="full" />.
        </Text>
      </Stack>
    </Card>
  );
}
