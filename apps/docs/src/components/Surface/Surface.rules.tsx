import { Button, Heading, Stack, Surface, Text } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'one-yellow': {
    do: (
      <Stack gap="sm">
        <Surface tone="accent" rounded padding="md">
          <Heading level={3}>Ask a grown-up</Heading>
        </Surface>
        <Surface tone="calm" rounded padding="md">
          <Text>Settings are for grown-ups.</Text>
        </Surface>
      </Stack>
    ),
    dont: (
      <Stack gap="sm">
        <Surface tone="accent" rounded padding="md">
          <Heading level={3}>Ask a grown-up</Heading>
        </Surface>
        <Surface tone="accent" rounded padding="md">
          <Text>Settings are for grown-ups.</Text>
        </Surface>
      </Stack>
    ),
  },
  'one-print': {
    do: (
      <Stack gap="sm">
        <Surface tone="record" rounded padding="md">
          <Heading level={3}>We were here!</Heading>
          <Text>Istanbul</Text>
        </Surface>
        <Surface tone="success" rounded padding="md">
          <Heading level={3}>Tokyo is next.</Heading>
          <Text>Four words are waiting.</Text>
        </Surface>
      </Stack>
    ),
    dont: (
      <Stack gap="sm">
        <Surface tone="record" emblem="bottom-right" rounded padding="md">
          <Heading level={3}>We were here!</Heading>
          <Text>Istanbul</Text>
        </Surface>
        <Surface tone="success" emblem="bottom-right" rounded padding="md">
          <Heading level={3}>Tokyo is next.</Heading>
          <Text>Four words are waiting.</Text>
        </Surface>
      </Stack>
    ),
  },
  'other-tone': {
    do: (
      <Surface tone="record" rounded>
        <Stack gap="sm">
          <Heading level={3}>We were here!</Heading>
          <Surface tone="notice" rounded padding="md">
            <Text>Tokyo is next.</Text>
          </Surface>
        </Stack>
      </Surface>
    ),
    dont: (
      <Surface tone="record" rounded>
        <Stack gap="sm">
          <Heading level={3}>We were here!</Heading>
          <Surface tone="record" rounded padding="md">
            <Text>Tokyo is next.</Text>
          </Surface>
        </Stack>
      </Surface>
    ),
  },
  'let-theme-follow': {
    do: (
      <Surface tone="finale" rounded>
        <Stack gap="sm">
          <Heading level={3}>That’s all for today!</Heading>
          <Button variant="secondary">Bye, Tofy</Button>
        </Stack>
      </Surface>
    ),
    dont: (
      <Stack gap="sm">
        <Surface tone="finale" rounded>
          <Text>{' '}</Text>
        </Surface>
        <Heading level={3}>That’s all for today!</Heading>
        <Button variant="secondary">Bye, Tofy</Button>
      </Stack>
    ),
  },
} satisfies RuleExamples;
