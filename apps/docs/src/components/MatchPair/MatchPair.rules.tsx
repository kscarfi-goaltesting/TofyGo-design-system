import { MatchPair, type WordName } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const game = (words: readonly WordName[], names: readonly string[]) => (
  <MatchPair
    label="Match the words"
    left={words.map((word) => ({ id: `${word}-picture`, pairId: word, text: word, word }))}
    right={names.map((word, index) => ({ id: `${word}-${index}`, pairId: word, text: word }))}
  />
);

export default {
  'few-pairs': {
    do: game(['key', 'tea', 'hat'], ['hat', 'key', 'tea']),
    dont: game(['key', 'tea', 'hat', 'boots', 'bread', 'camera', 'umbrella'], ['hat', 'key', 'bread', 'umbrella', 'tea', 'camera', 'boots']),
  },
  'mixed-order': { do: game(['key', 'tea', 'hat'], ['tea', 'hat', 'key']), dont: game(['key', 'tea', 'hat'], ['key', 'tea', 'hat']) },
  'one-answer': { do: game(['key', 'tea', 'hat'], ['hat', 'key', 'tea']), dont: game(['key', 'tea', 'hat'], ['key', 'tea', 'key']) },
} satisfies RuleExamples;
