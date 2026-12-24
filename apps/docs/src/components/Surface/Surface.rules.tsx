import { Button, Heading, Stack, Surface, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'one-yellow': {
    do: (
      <Stack gap="sm">
        <Surface tone="street-light" rounded padding="md">
          <Heading level={3}>Ask a grown-up</Heading>
        </Surface>
        <Surface tone="lilac" rounded padding="md">
          <Text>Settings are for grown-ups.</Text>
        </Surface>
      </Stack>
    ),
    dont: (
      <Stack gap="sm">
        <Surface tone="street-light" rounded padding="md">
          <Heading level={3}>Ask a grown-up</Heading>
        </Surface>
        <Surface tone="street-light" rounded padding="md">
          <Text>Settings are for grown-ups.</Text>
        </Surface>
      </Stack>
    ),
  },
  'one-print': {
    do: (
      <Surface tone="paper" paw="bottom-right" rounded>
        <Stack gap="xl">
          <Heading level={3}>We were here!</Heading>
          <Text>Istanbul</Text>
        </Stack>
      </Surface>
    ),
    dont: (
      <Surface tone="paper" paw="bottom-right" rounded>
        <Stack gap="sm">
          <Heading level={3}>We were here!</Heading>
          <Surface tone="mint" paw="top-right" rounded padding="md">
            <Text>Istanbul</Text>
          </Surface>
        </Stack>
      </Surface>
    ),
  },
  'other-tone': {
    do: (
      <Surface tone="paper" rounded>
        <Stack gap="sm">
          <Heading level={3}>We were here!</Heading>
          <Surface tone="sun" rounded padding="md">
            <Text>Tokyo is next.</Text>
          </Surface>
        </Stack>
      </Surface>
    ),
    dont: (
      <Surface tone="paper" rounded>
        <Stack gap="sm">
          <Heading level={3}>We were here!</Heading>
          <Surface tone="paper" rounded padding="md">
            <Text>Tokyo is next.</Text>
          </Surface>
        </Stack>
      </Surface>
    ),
  },
  'let-theme-follow': {
    do: (
      <Surface tone="night" rounded>
        <Stack gap="sm">
          <Heading level={3}>That’s all for today!</Heading>
          <Button variant="secondary">Bye, Tofy</Button>
        </Stack>
      </Surface>
    ),
    dont: (
      <Stack gap="sm">
        <Surface tone="night" rounded>
          <Text>{' '}</Text>
        </Surface>
        <Heading level={3}>That’s all for today!</Heading>
        <Button variant="secondary">Bye, Tofy</Button>
      </Stack>
    ),
  },
} satisfies RuleExamples;
