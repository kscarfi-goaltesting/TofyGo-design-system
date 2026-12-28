import { Button, CharacterStage, Heading, SoundSettings, SoundWelcome, Stack, Surface } from '@ds/ui';
import type { ReactNode } from 'react';
import type { RuleExamples } from '../../doc.ts';
import { PretendPlayer } from '../SoundSettings/pretend-player.tsx';

const Real = () => (
  <PretendPlayer on={{}} silent>
    <SoundWelcome size="md" onDone={() => {}} />
  </PretendPlayer>
);
/** Yanlış örnekler bileşenle kurulamaz: soru elle dizilir. */
const ByHand = ({ children }: { children: ReactNode }) => (
  <Surface tone="welcome" rounded>
    <Stack align="center" gap="lg">
      <CharacterStage motion="hello" />
      <Heading level={2} align="center">
        Do you want sounds?
      </Heading>
      <Stack align="center" gap="sm">
        {children}
      </Stack>
    </Stack>
  </Surface>
);

export default {
  'two-equal-answers': {
    do: <Real />,
    dont: (
      <ByHand>
        <Button>Turn sounds on</Button>
        <Button variant="quiet" size="sm">
          Not now
        </Button>
      </ByHand>
    ),
  },
  'hear-it-first': {
    do: <Real />,
    dont: (
      <ByHand>
        <Button variant="secondary" fullWidth>
          Turn sounds on
        </Button>
        <Button variant="secondary" fullWidth>
          Not now
        </Button>
      </ByHand>
    ),
  },
  'ask-once': {
    do: (
      <PretendPlayer on={{ effects: true }} silent>
        <SoundSettings />
      </PretendPlayer>
    ),
    dont: <Real />,
  },
} satisfies RuleExamples;
