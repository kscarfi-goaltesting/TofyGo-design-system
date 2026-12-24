import { NumberInput, TimePicker } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'not-duration': {
    do: <NumberInput label="Break after" unit="minutes" defaultValue={20} />,
    dont: <TimePicker label="Break after" defaultValue="00:20" />,
  },
  'say-limit': {
    do: <TimePicker label="Reminder" status="not-yet" message="Choose 08:00 or later." defaultValue="06:30" />,
    dont: <TimePicker label="Reminder" status="not-yet" message="This time is not allowed." defaultValue="06:30" />,
  },
  'say-what': {
    do: <TimePicker label="Reminder" description="We send one reminder a day." defaultValue="18:30" />,
    dont: <TimePicker label="Time" defaultValue="18:30" />,
  },
} satisfies RuleExamples;
