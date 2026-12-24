import { CheckboxGroup, TagInput, TextField } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const days = ['Monday', 'Wednesday', 'Friday'].map((day) => ({ value: day, label: day }));

export default {
  'short-tags': {
    do: <TagInput label="Subjects" defaultValue={['Animals', 'Food']} />,
    dont: <TagInput label="Subjects" defaultValue={['Games about farm animals', 'Food from other countries']} />,
  },
  'known-list': {
    do: <CheckboxGroup label="Lesson days" options={days} defaultValue={['Monday']} />,
    dont: <TagInput label="Lesson days" defaultValue={['Monday']} placeholder="Type a day" />,
  },
  'say-limit': {
    do: <TagInput label="Subjects" description="Up to three subjects." max={3} defaultValue={['Animals', 'Food']} />,
    dont: <TagInput label="Subjects" max={3} defaultValue={['Animals', 'Food']} />,
  },
  'many-only': {
    do: <TextField label="Class name" defaultValue="Class 4B" />,
    dont: <TagInput label="Class name" defaultValue={['Class 4B']} />,
  },
} satisfies RuleExamples;
