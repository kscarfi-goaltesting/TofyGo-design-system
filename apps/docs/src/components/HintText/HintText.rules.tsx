import { FieldMessage, HintText, Label, Stack } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';
import { BadgePicker } from '../Label/BadgePicker.tsx';

const name = <Label>Class badge</Label>;
const hint = <HintText>It stands next to the class name.</HintText>;
const picker = <BadgePicker value="leaf" onChange={() => {}} />;
const untouched = <BadgePicker value={null} onChange={() => {}} />;

export default {
  'before-control': {
    do: (
      <Stack gap="xs" align="stretch">
        {name}
        {hint}
        {picker}
      </Stack>
    ),
    dont: (
      <Stack gap="xs" align="stretch">
        {name}
        {picker}
        {hint}
      </Stack>
    ),
  },
  'new-information': {
    do: (
      <Stack gap="xs" align="stretch">
        {name}
        {hint}
        {picker}
      </Stack>
    ),
    dont: (
      <Stack gap="xs" align="stretch">
        {name}
        <HintText>Pick a class badge from the class badges.</HintText>
        {picker}
      </Stack>
    ),
  },
  'stays-on-error': {
    do: (
      <Stack gap="xs" align="stretch">
        {name}
        {hint}
        {untouched}
        <FieldMessage status="danger">Pick one badge.</FieldMessage>
      </Stack>
    ),
    dont: (
      <Stack gap="xs" align="stretch">
        {name}
        <FieldMessage status="danger">Pick one badge.</FieldMessage>
        {untouched}
      </Stack>
    ),
  },
} satisfies RuleExamples;
