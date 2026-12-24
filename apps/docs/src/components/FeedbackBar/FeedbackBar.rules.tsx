import { FeedbackBar } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const next = () => undefined;

export default {
  'say-next-step': {
    do: <FeedbackBar kind="not-yet" tofy={false} onAction={next} />,
    dont: <FeedbackBar kind="not-yet" tofy={false} title="Wrong!" actionLabel="Next" onAction={next} />,
  },
  'quiet-hint': {
    do: <FeedbackBar kind="hint" message="It says “meow”." onAction={next} />,
    dont: <FeedbackBar kind="hint" message="The answer is: a cat." onAction={next} />,
  },
  'one-praise': {
    do: <FeedbackBar kind="correct" tofy={false} onAction={next} />,
    dont: <FeedbackBar kind="correct" tofy={false} title="Perfect! You are a genius!!!" onAction={next} />,
  },
} satisfies RuleExamples;
