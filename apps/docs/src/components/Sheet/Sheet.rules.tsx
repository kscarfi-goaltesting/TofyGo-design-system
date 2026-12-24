import type { ReactNode } from 'react';
import type { SheetSize } from '@tofygo/core';
import { Button, List, ListItem, OverlayPreview, Sheet, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const draw = (title: string, children: ReactNode, actions?: ReactNode, size?: SheetSize) => (
  <OverlayPreview>
    <Sheet open size={size} onOpenChange={() => {}} title={title} actions={actions}>
      {children}
    </Sheet>
  </OverlayPreview>
);
const words = (
  <List label="Words" divided>
    <ListItem title="suitcase" />
    <ListItem title="ticket" />
  </List>
);

export default {
  'one-layer': {
    do: draw('New words', words, <Button>Start</Button>),
    dont: draw(
      'New words',
      <>
        {words}
        <Sheet open onOpenChange={() => {}} title="Suitcase">
          <Text>You put your clothes in it.</Text>
        </Sheet>
      </>,
    ),
  },
  'short-first': {
    do: draw('Pick a voice', <Text>Both voices speak slowly.</Text>),
    dont: draw(
      'Pick a voice',
      <>
        <Text>Both voices speak slowly.</Text>
        <Text> </Text>
        <Text> </Text>
        <Text> </Text>
        <Text> </Text>
        <Text> </Text>
      </>,
    ),
  },
  'title-says': {
    do: draw('New words', words),
    dont: draw('Options', words),
  },
} satisfies RuleExamples;
