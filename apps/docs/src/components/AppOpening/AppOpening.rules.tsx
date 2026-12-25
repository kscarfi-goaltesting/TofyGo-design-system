import { AppOpening, Button, Heading, Logo, Stack, Surface, Text } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const nothing = () => {};

export default {
  once: {
    do: (
      <Surface tone="page">
        <Stack align="center" gap="lg">
          <Heading level={1} align="center">
            Where to today?
          </Heading>
          <Button onPress={nothing}>Start in Istanbul</Button>
        </Stack>
      </Surface>
    ),
    dont: (
      <Surface tone="brand">
        <Stack align="center" gap="lg">
          <Logo />
          <Text align="center">Your next question is coming.</Text>
        </Stack>
      </Surface>
    ),
  },
  'nothing-else': {
    do: <AppOpening onFinish={nothing} />,
    dont: (
      <Surface tone="brand" emblem="top-right">
        <Stack align="center" gap="lg">
          <Logo />
          <Heading level={2} align="center">
            Learn English on the road
          </Heading>
          <Button variant="accent">Start</Button>
          <Text size="helper">Version 2.4</Text>
        </Stack>
      </Surface>
    ),
  },
  'tap-anywhere': {
    do: <AppOpening onFinish={nothing} />,
    dont: (
      <Surface tone="brand" emblem="bottom-left">
        <Stack align="stretch" gap="lg">
          <Stack align="end">
            <Button variant="quiet" size="sm">
              Skip
            </Button>
          </Stack>
          <Stack align="center">
            <Logo />
          </Stack>
        </Stack>
      </Surface>
    ),
  },
} satisfies RuleExamples;
