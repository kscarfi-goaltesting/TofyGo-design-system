import { Card, ListItem, RangeSlider, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const min = (value: number) => `${value} min`;

export default {
  'both-ends': {
    do: <RangeSlider label="Ages" min={8} max={15} defaultValue={[9, 12]} />,
    dont: <RangeSlider label="Up to" min={0} max={60} defaultValue={[0, 30]} formatValue={min} />,
  },
  'result-nearby': {
    do: (
      <Card>
        <Stack>
          <RangeSlider label="Ages" min={8} max={15} defaultValue={[9, 12]} />
          <ListItem title="Class 4B" description="Ages 9 to 10" />
        </Stack>
      </Card>
    ),
    dont: (
      <Card>
        <RangeSlider label="Ages" min={8} max={15} defaultValue={[9, 12]} />
      </Card>
    ),
  },
  'short-values': {
    do: <RangeSlider label="Time in the app" min={0} max={60} defaultValue={[10, 25]} formatValue={min} />,
    dont: <RangeSlider label="Time" min={0} max={60} defaultValue={[10, 25]} formatValue={(value) => `${value} minutes in the app`} />,
  },
} satisfies RuleExamples;
