import { SegmentedControl } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const pick = (...labels: string[]) => labels.map((label) => ({ value: label, label }));

export default {
  'few': {
    do: <SegmentedControl label="Level" options={pick('Easy', 'Medium', 'Hard')} fullWidth />,
    dont: <SegmentedControl label="City" options={pick('Istanbul', 'London', 'Tokyo', 'Cairo', 'Rio', 'Seoul', 'Lisbon')} fullWidth />,
  },
  'same-kind': {
    do: <SegmentedControl label="Level" options={pick('Easy', 'Hard')} fullWidth />,
    dont: <SegmentedControl label="Level" options={pick('Easy', 'Hard', 'Sound off')} fullWidth />,
  },
  'short-words': {
    do: <SegmentedControl label="Show" options={pick('Day', 'Week', 'Month')} fullWidth />,
    dont: <SegmentedControl label="Show" options={pick('Show today', 'Show the last seven days')} fullWidth />,
  },
} satisfies RuleExamples;
