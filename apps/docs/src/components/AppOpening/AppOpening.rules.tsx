import type { ReactNode } from 'react';
import { AppOpening, AspectRatio, Button, Heading, Logo, Stack, Surface, Text } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const nothing = () => {};
/** Açılış ekranı kaplar. Çerçevesi olmasa adın boyuna iner, dev iz seçilmezdi. */
const Screen = ({ children }: { children: ReactNode }) => <AspectRatio ratio="4:3">{children}</AspectRatio>;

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
    do: (
      <Screen>
        <AppOpening onFinish={nothing} />
      </Screen>
    ),
    dont: (
      <Screen>
        <Surface tone="brand" emblem="top-right" fill>
          <Stack align="center" justify="center" gap="lg" grow>
            <Logo />
            <Heading level={2} align="center">
              Learn English on the road
            </Heading>
            <Button variant="accent">Start</Button>
            <Text size="helper">Version 2.4</Text>
          </Stack>
        </Surface>
      </Screen>
    ),
  },
  'tap-anywhere': {
    do: (
      <Screen>
        <AppOpening onFinish={nothing} />
      </Screen>
    ),
    dont: (
      <Screen>
        <Surface tone="brand" emblem="bottom-left" fill>
          <Stack align="end">
            <Button variant="quiet" size="sm">
              Skip
            </Button>
          </Stack>
          <Stack align="center" justify="center" grow>
            <Logo />
          </Stack>
        </Surface>
      </Screen>
    ),
  },
} satisfies RuleExamples;
