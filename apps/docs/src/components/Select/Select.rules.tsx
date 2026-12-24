import { AnswerGroup, OverlayPreview, RadioGroup, Select, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const list = (...labels: string[]) => labels.map((label) => ({ value: label, label }));
const cities = list('Istanbul', 'London', 'Tokyo', 'Cairo', 'Lisbon');
const open = (label: string, options: ReturnType<typeof list>, chosen?: string) => (
  <OverlayPreview>
    <Stack gap="xs">
      <Select label={label} options={options} defaultValue={chosen} />
    </Stack>
  </OverlayPreview>
);

export default {
  'show-few': {
    do: <RadioGroup label="Listen how?" options={list('Slowly', 'Normal')} defaultValue="Normal" />,
    dont: open('Listen how?', list('Slowly', 'Normal'), 'Normal'),
  },
  'order': {
    do: open('Class', list('Class 3A', 'Class 3B', 'Class 4A', 'Class 4B')),
    dont: open('Class', list('Class 4B', 'Class 3A', 'Class 4A', 'Class 3B')),
  },
  'say-next': {
    do: <Select label="Your city" placeholder="Pick a city" options={cities} status="not-yet" message="Pick a city to go on." />,
    dont: <Select label="Your city" placeholder="Your city" options={cities} status="not-yet" message="This field is empty." />,
  },
  'not-for-answers': {
    do: <AnswerGroup label="Where is the tower?" options={list('In London', 'In Cairo', 'In Tokyo')} answer="In London" />,
    dont: open('Where is the tower?', list('In London', 'In Cairo', 'In Tokyo')),
  },
} satisfies RuleExamples;
