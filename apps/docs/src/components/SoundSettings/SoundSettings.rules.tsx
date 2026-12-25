import { Card, Divider, SoundSettings, Stack, Switch } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';
import { PretendPlayer, type PretendPlayerProps } from './pretend-player.tsx';

const shown = (settings: Omit<PretendPlayerProps, 'children'>) => (
  <Card>
    <PretendPlayer {...settings}>
      <SoundSettings />
    </PretendPlayer>
  </Card>
);

export default {
  'three-channels': {
    do: shown({ on: { haptics: true } }),
    dont: (
      <Card>
        <Switch label="Sounds, vibration and music" />
      </Card>
    ),
  },
  'hear-first': {
    do: shown({ on: {} }),
    dont: (
      <Card>
        <Stack gap="xs" align="stretch">
          <Switch label="Sound effects" />
          <Divider />
          <Switch label="Vibration" />
          <Divider />
          <Switch label="Music" />
        </Stack>
      </Card>
    ),
  },
  'say-why': {
    do: shown({ on: {}, missing: ['haptics'] }),
    dont: (
      <Card>
        <Stack gap="xs" align="stretch">
          <Switch label="Sound effects" description="Short sounds for taps and answers." />
          <Divider />
          <Switch label="Music" description="Quiet music between lessons." />
        </Stack>
      </Card>
    ),
  },
  'starts-off': {
    do: shown({ on: {} }),
    dont: shown({ on: { effects: true, haptics: true, music: true } }),
  },
} satisfies RuleExamples;
