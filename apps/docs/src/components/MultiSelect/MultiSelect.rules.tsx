import { CheckboxGroup, MultiSelect, OverlayPreview, Stack, Switch } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const list = (...labels: string[]) => labels.map((label) => ({ value: label, label }));
const days = list('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday');
const classes = list('Class 3A', 'Class 3B', 'Class 4A', 'Class 4B');
const open = (label: string, options: ReturnType<typeof list>, chosen: string[], max?: number) => (
  <OverlayPreview>
    <Stack gap="xs">
      <MultiSelect label={label} options={options} defaultValue={chosen} max={max} />
    </Stack>
  </OverlayPreview>
);
const times = list('Before school', 'After school', 'Before bed');

export default {
  'show-few': {
    do: <CheckboxGroup label="When do you listen?" options={times} defaultValue={['After school']} />,
    dont: open('When do you listen?', times, ['After school']),
  },
  'say-limit': {
    do: open('Classes', classes, ['Class 3A', 'Class 3B'], 2),
    dont: <MultiSelect label="Classes" options={classes} defaultValue={['Class 3A', 'Class 3B', 'Class 4A']} status="danger" message="You can pick up to 2." />,
  },
  'plural-label': {
    do: <MultiSelect label="Listening days" options={days} />,
    dont: <MultiSelect label="Day" placeholder="Pick a day" options={days} />,
  },
  'no-all-row': {
    do: (
      <Stack>
        <Switch label="Send to the whole school" />
        <MultiSelect label="Classes" options={classes} defaultValue={['Class 3A']} />
      </Stack>
    ),
    dont: open('Classes', [...list('All classes'), ...classes], ['All classes', 'Class 3A']),
  },
} satisfies RuleExamples;
