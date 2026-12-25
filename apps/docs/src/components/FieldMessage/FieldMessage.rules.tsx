import { FieldMessage, Label, Stack, TextField } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';
import { BadgePicker } from '../Label/BadgePicker.tsx';

const name = <Label>Class badge</Label>;
const picker = <BadgePicker value={null} onChange={() => {}} />;
const message = <FieldMessage status="danger">Pick one badge.</FieldMessage>;

export default {
  'says-next-step': {
    do: (
      <Stack gap="xs" align="stretch">
        {name}
        {picker}
        {message}
      </Stack>
    ),
    dont: (
      <Stack gap="xs" align="stretch">
        {name}
        {picker}
        <FieldMessage status="danger">Invalid selection.</FieldMessage>
      </Stack>
    ),
  },
  'under-control': {
    do: (
      <Stack gap="lg" align="stretch">
        <Stack gap="xs" align="stretch">
          {name}
          {picker}
          {message}
        </Stack>
        <TextField label="Class name" defaultValue="Blue Whales" />
      </Stack>
    ),
    dont: (
      <Stack gap="lg" align="stretch">
        <Stack gap="xs" align="stretch">
          {name}
          {picker}
        </Stack>
        <TextField label="Class name" defaultValue="Blue Whales" />
        {message}
      </Stack>
    ),
  },
  'child-not-yet': {
    do: (
      <Stack gap="xs" align="stretch">
        <Label>Your badge</Label>
        {picker}
        <FieldMessage status="not-yet">Not yet. Pick one badge first.</FieldMessage>
      </Stack>
    ),
    dont: (
      <Stack gap="xs" align="stretch">
        <Label>Your badge</Label>
        {picker}
        <FieldMessage status="danger">Pick one badge first.</FieldMessage>
      </Stack>
    ),
  },
} satisfies RuleExamples;
