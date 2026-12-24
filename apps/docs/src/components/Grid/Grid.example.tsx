import { Card, Grid, Heading, Stack, Text } from '@tofygo/ui';

const words = ['apple', 'bridge', 'camera', 'key', 'map', 'suitcase'];

export default function Example() {
  return (
    <Stack gap="sm">
      <Heading level={2}>Words for today</Heading>
      <Grid itemWidth="xs" maxColumns={4}>
        {words.map((word) => (
          <Card key={word} size="md">
            <Text size="label" align="center">
              {word}
            </Text>
          </Card>
        ))}
      </Grid>
    </Stack>
  );
}
