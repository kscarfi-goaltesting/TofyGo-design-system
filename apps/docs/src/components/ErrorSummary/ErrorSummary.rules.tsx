import { Button, ErrorSummary, Stack, TextField } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const pair = [
  { name: 'name', label: 'Class name', message: 'Write a name.' },
  { name: 'teacher', label: 'Second teacher', message: 'Write one name.' },
];
const go = () => {};
const name = <TextField label="Class name" status="danger" message="Write a name." />;
const teacher = <TextField label="Second teacher" status="danger" message="Write one name." />;
const list = <ErrorSummary errors={pair} onSelect={go} />;

export default {
  'same-sentence': {
    do: (
      <Stack align="stretch">
        {list}
        {name}
      </Stack>
    ),
    dont: (
      <Stack align="stretch">
        <ErrorSummary errors={pair.map((problem) => ({ ...problem, message: 'This is not valid.' }))} onSelect={go} />
        {name}
      </Stack>
    ),
  },
  'above-fields': {
    do: (
      <Stack align="stretch">
        {list}
        {name}
        {teacher}
        <Button>Save</Button>
      </Stack>
    ),
    dont: (
      <Stack align="stretch">
        {name}
        {teacher}
        <Button>Save</Button>
        {list}
      </Stack>
    ),
  },
  'only-many': {
    do: (
      <Stack align="stretch">
        {name}
        <Button>Save</Button>
      </Stack>
    ),
    dont: (
      <Stack align="stretch">
        <ErrorSummary errors={pair.slice(0, 1)} onSelect={go} />
        {name}
        <Button>Save</Button>
      </Stack>
    ),
  },
  'what-to-do': {
    do: <ErrorSummary errors={[{ name: 'email', label: 'Email', message: 'Add the part after @.' }, pair[0]!]} onSelect={go} />,
    dont: <ErrorSummary errors={[{ name: 'email', label: 'Email', message: 'Invalid.' }, { ...pair[0]!, message: 'Invalid.' }]} onSelect={go} />,
  },
} satisfies RuleExamples;
