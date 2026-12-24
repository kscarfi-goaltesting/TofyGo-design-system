import { Button, ReportCard } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const next = 'Speaking with one word at a time, 10 minutes.';
const open = (
  <Button size="md">
    Open lesson
  </Button>
);

export default {
  'one-step': {
    do: <ReportCard title="Deniz’s week" summary="Deniz finished four tasks." nextStep={next} action={open} />,
    dont: <ReportCard title="Deniz’s week" summary="Deniz finished four tasks." nextStep="Speak every day, read two books, look at all the words again and write a letter." action={open} />,
  },
  'no-loss': {
    do: <ReportCard title="Deniz’s week" summary="Deniz can now follow a short talk about a city." nextStep={next} />,
    dont: <ReportCard title="Deniz’s week" summary="Listening dropped by 12% this week." nextStep={next} />,
  },
  'no-compare': {
    do: <ReportCard title="Deniz’s week" summary="Four tasks in London, one in Istanbul." nextStep={next} />,
    dont: <ReportCard title="Deniz’s week" summary="Deniz is 17th of 24 children in Class 4B." nextStep={next} />,
  },
} satisfies RuleExamples;
