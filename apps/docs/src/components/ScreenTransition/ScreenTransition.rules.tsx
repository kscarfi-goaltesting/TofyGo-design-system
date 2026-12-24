import { Button, Heading, ScreenTransition, Spinner, Stack, Surface, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'has-heading': {
    do: (
      <ScreenTransition screenKey="do">
        <Surface rounded padding="md">
          <Heading level={3}>Your trips</Heading>
          <Text>Pick a city.</Text>
        </Surface>
      </ScreenTransition>
    ),
    dont: (
      <ScreenTransition screenKey="dont">
        <Surface rounded padding="md">
          <Text>Pick a city.</Text>
        </Surface>
      </ScreenTransition>
    ),
  },
  'ready-screen': {
    do: (
      <ScreenTransition screenKey="do">
        <Surface rounded padding="md">
          <Heading level={3}>Lisbon</Heading>
          <Text>Four tasks are here.</Text>
        </Surface>
      </ScreenTransition>
    ),
    dont: (
      <ScreenTransition screenKey="dont">
        <Surface rounded padding="md">
          <Spinner label="Opening Lisbon" />
        </Surface>
      </ScreenTransition>
    ),
  },
  'whole-screen': {
    do: (
      <ScreenTransition screenKey="do">
        <Surface rounded padding="md" tone="lilac">
          <Heading level={3}>What does Mia buy?</Heading>
        </Surface>
      </ScreenTransition>
    ),
    dont: (
      <Surface rounded padding="md" tone="lilac">
        <Stack gap="xs">
          <Heading level={3}>What does Mia buy?</Heading>
          <ScreenTransition screenKey="dont">
            <Button variant="secondary">A map</Button>
          </ScreenTransition>
        </Stack>
      </Surface>
    ),
  },
} satisfies RuleExamples;
