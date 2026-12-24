import { Checkbox, CheckboxGroup, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const likes = [
  { value: 'songs', label: 'Songs' },
  { value: 'photos', label: 'Photos' },
  { value: 'maps', label: 'Maps' },
];

export default {
  'ask': {
    do: <CheckboxGroup label="What do you like?" options={likes} />,
    dont: (
      <Stack gap="xs">
        {likes.map(({ value, label }) => (
          <Checkbox key={value} label={label} />
        ))}
      </Stack>
    ),
  },
  'say-how-many': {
    do: <CheckboxGroup label="Pick two" options={likes} />,
    dont: <CheckboxGroup label="Pick" options={likes} defaultValue={['songs', 'photos', 'maps']} status="not-yet" message="Only two. Take one out." />,
  },
  'short-list': {
    do: <CheckboxGroup label="Send me" options={[{ value: 'week', label: 'Weekly report' }, { value: 'city', label: 'A new city' }]} />,
    dont: <CheckboxGroup label="Send me" options={[{ value: 'all', label: 'Weekly report, a new city, class news and also the offers of our partners' }, { value: 'city', label: 'A new city' }]} />,
  },
} satisfies RuleExamples;
