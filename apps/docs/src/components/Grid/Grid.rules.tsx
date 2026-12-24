import type { ReactNode } from 'react';
import { Button, Card, Grid, Image, Stack, Text } from '@tofygo/ui';
import { words } from '../../media/index.ts';
import type { RuleExamples } from '../../doc.ts';

const word = (name: 'apple' | 'key' | 'camera' | 'map', label: string) => (
  <Card key={name} size="md">
    <Stack gap="xs">
      <Image source={words[name]} alt="" ratio="1:1" fit="contain" />
      <Text size="label" align="center">
        {label}
      </Text>
    </Stack>
  </Card>
);
const Row = ({ children }: { children: ReactNode }) => (
  <Stack direction="horizontal" gap="xs" align="stretch">
    {children}
  </Stack>
);

export default {
  'same-shape': {
    do: (
      <Grid itemWidth="xs">
        {word('apple', 'apple')}
        {word('key', 'key')}
      </Grid>
    ),
    dont: (
      <Grid itemWidth="xs">
        {word('apple', 'apple')}
        <Button size="md">Play</Button>
      </Grid>
    ),
  },
  'breathing': {
    do: (
      <Grid itemWidth="xs">
        {word('camera', 'camera')}
        {word('map', 'map')}
      </Grid>
    ),
    dont: (
      <Row>
        {(['camera', 'map', 'key', 'apple'] as const).map((name) => (
          <Stack key={name} grow>
            {word(name, name)}
          </Stack>
        ))}
      </Row>
    ),
  },
  'left-over': {
    do: (
      <Grid itemWidth="xs">
        {['One', 'Two', 'Three'].map((text) => (
          <Card key={text} size="md">
            <Text>{text}</Text>
          </Card>
        ))}
      </Grid>
    ),
    dont: (
      <Stack gap="sm">
        <Grid itemWidth="xs">
          {['One', 'Two'].map((text) => (
            <Card key={text} size="md">
              <Text>{text}</Text>
            </Card>
          ))}
        </Grid>
        <Card size="md">
          <Text>Three</Text>
        </Card>
      </Stack>
    ),
  },
} satisfies RuleExamples;
