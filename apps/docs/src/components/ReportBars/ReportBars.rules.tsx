import { Card, ReportBars } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const caption = 'Questions to look at again';
const items = [
  { id: 'context', label: 'Words in context', value: 11 },
  { id: 'main', label: 'Main idea', value: 6 },
  { id: 'detail', label: 'Detail', value: 3 },
];
const draw = (name: string, rows: typeof items & { valueLabel?: string }[]) => (
  <Card>
    <ReportBars caption={name} items={rows} />
  </Card>
);

export default {
  'no-verdict': {
    do: draw(caption, items),
    dont: draw(
      caption,
      items.map((item, index) => ({ ...item, valueLabel: ['11, worst', '6', '3, best'][index]! })),
    ),
  },
  'say-what': {
    do: draw(caption, items),
    dont: draw('Results', items),
  },
  'no-children': {
    do: draw(caption, items),
    dont: draw(
      'Correct answers, Class 4B',
      items.map((item, index) => ({ ...item, label: ['Ada', 'Mira', 'Deniz'][index]! })),
    ),
  },
} satisfies RuleExamples;
