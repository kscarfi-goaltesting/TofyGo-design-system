import { LetterTile, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const row = (letters: readonly string[], placed = -1) => (
  <Stack direction="horizontal" gap="xs">
    {letters.map((letter, index) => (
      <LetterTile key={index} letter={letter} status={index === placed ? 'placed' : 'idle'} onPress={() => {}} />
    ))}
  </Stack>
);

export default {
  'keep-gap': { do: row(['a', 'h', 't'], 1), dont: row(['a', 't']) },
  'one-letter': { do: row(['k', 'e', 'y']), dont: row(['um', 'bre', 'lla']) },
  'lower-case': { do: row(['t', 'e', 'a']), dont: row(['T', 'E', 'A']) },
} satisfies RuleExamples;
