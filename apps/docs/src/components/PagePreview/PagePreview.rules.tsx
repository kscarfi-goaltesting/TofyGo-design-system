import { PrinterIcon } from '@ds/icons';
import { Button, Heading, PagePreview, Stack, Text } from '@ds/ui';
import type { ReactNode } from 'react';
import type { RuleExamples } from '../../doc.ts';

const words = [{ text: 'ticket', word: 'ticket' }, { text: 'letter', word: 'letter' }, { text: 'suitcase', word: 'suitcase' }, { text: 'map', word: 'map' }, { text: 'seagull' }, { text: 'harbour' }] as const;
const cards = <PagePreview label="Cards to cut out: ticket, letter, suitcase, map, seagull and harbour." face={{ kind: 'cards', cards: words }} pages={2} />;
const empty = <PagePreview label="Six empty cards." face={{ kind: 'cards', cards: [] }} pages={2} />;
const sheet = (paper: ReactNode, about: ReactNode) => (
  <Stack gap="sm" align="start">
    {paper}
    {about}
  </Stack>
);
const about = (
  <>
    <Heading level={3} size="card">
      Word cards: this week
    </Heading>
    <Text>6 words · 2 pages</Text>
  </>
);

export default {
  'real-first-page': {
    do: sheet(cards, about),
    dont: sheet(empty, about),
  },
  'say-the-pages': {
    do: sheet(cards, about),
    dont: sheet(cards, null),
  },
  'button-below': {
    do: sheet(
      cards,
      <Button size="md" variant="secondary" icon={PrinterIcon}>
        Print
      </Button>,
    ),
    dont: sheet(cards, <Text>Tap the page to print it.</Text>),
  },
} satisfies RuleExamples;
