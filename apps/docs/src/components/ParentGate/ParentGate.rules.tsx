import type { ReactNode } from 'react';
import { LockIcon } from '@ds/icons';
import { Dialog, EmptyState, NumberPad, OverlayPreview, ParentGate, Stack, Text, CharacterStage } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const nothing = () => {};
const gate = (
  <OverlayPreview>
    <ParentGate open onOpenChange={nothing} onPass={nothing} createQuestion={() => ({ a: 14, b: 6 })} />
  </OverlayPreview>
);
const fake = (title: string, children: ReactNode) => (
  <OverlayPreview>
    <Dialog open size="sm" onOpenChange={nothing} title={title}>
      {children}
    </Dialog>
  </OverlayPreview>
);

export default {
  'no-lock': {
    do: gate,
    dont: fake('Locked', <EmptyState icon={LockIcon} title="You cannot open this." />),
  },
  'new-question': {
    do: fake(
      'Ask a grown-up',
      <Stack gap="sm">
        <Text strong>Not yet. Here is a new question.</Text>
        <NumberPad label="What is 13 × 7?" onSubmit={nothing} />
      </Stack>,
    ),
    dont: fake(
      'Ask a grown-up',
      <Stack gap="sm">
        <Text strong>That is not the answer. 2 tries left, then wait 30 seconds.</Text>
        <NumberPad label="What is 14 × 6?" onSubmit={nothing} />
      </Stack>,
    ),
  },
  'plain-gate': {
    do: gate,
    dont: fake(
      'Can you open the gate?',
      <Stack gap="sm" align="center">
        <CharacterStage motion="think" size="sm" alt="" paused />
        <NumberPad label="What is 14 × 6?" onSubmit={nothing} />
      </Stack>,
    ),
  },
} satisfies RuleExamples;
