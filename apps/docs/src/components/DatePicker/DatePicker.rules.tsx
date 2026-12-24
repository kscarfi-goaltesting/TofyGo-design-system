import { DatePicker, SegmentedControl, TextField } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'say-what': {
    do: <DatePicker label="Report day" description="We send it in the morning." defaultValue="2026-12-17" />,
    dont: <DatePicker label="Date" defaultValue="2026-12-17" />,
  },
  'say-limit': {
    do: <DatePicker label="Report day" status="not-yet" message="Choose January 4, 2027 or later." defaultValue="2026-12-17" />,
    dont: <DatePicker label="Report day" status="not-yet" message="Invalid date." defaultValue="2026-12-17" />,
  },
  'few-choices': {
    do: (
      <SegmentedControl
        label="Show"
        options={[
          { value: 'this', label: 'This week' },
          { value: 'last', label: 'Last week' },
        ]}
      />
    ),
    dont: <DatePicker label="Show the week of" defaultValue="2026-12-14" />,
  },
  'no-text-field': {
    do: <DatePicker label="First lesson" defaultValue="2027-01-04" />,
    dont: <TextField label="First lesson (MM/DD/YYYY)" defaultValue="4 Jan" />,
  },
} satisfies RuleExamples;
