import { FlashCard, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'short-back': {
    do: <FlashCard text="key" back="You open a door with it." defaultFlipped />,
    dont: <FlashCard text="key" back="A small piece of metal. It has a special shape. People use it to open and close doors, boxes and cars." defaultFlipped />,
  },
  'one-big': {
    do: <FlashCard text="hat" word="hat" back="You wear it on your head." />,
    dont: (
      <Stack direction="horizontal" gap="xs">
        <FlashCard text="hat" word="hat" back="You wear it on your head." />
        <FlashCard text="tea" word="tea" back="A hot drink." />
      </Stack>
    ),
  },
  'answer-behind': {
    do: <FlashCard text="bread" word="bread" back="ekmek" backLang="tr" />,
    dont: <FlashCard text="bread (ekmek)" word="bread" back="ekmek" backLang="tr" />,
  },
} satisfies RuleExamples;
