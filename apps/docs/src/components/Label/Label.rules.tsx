import { HintText, Label, Stack } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';
import { BadgePicker } from './BadgePicker.tsx';

const picker = <BadgePicker value="leaf" onChange={() => {}} />;

export default {
  'name-stays': {
    do: (
      <Stack gap="xs" align="stretch">
        <Label>Class badge</Label>
        {picker}
      </Stack>
    ),
    dont: picker,
  },
  'word-not-star': {
    do: (
      <Stack gap="xs" align="stretch">
        <Label optional>Second badge</Label>
        {picker}
      </Stack>
    ),
    dont: (
      <Stack gap="xs" align="stretch">
        <Label>Class badge *</Label>
        {picker}
      </Stack>
    ),
  },
  'short-name': {
    do: (
      <Stack gap="xs" align="stretch">
        <Label>Class badge</Label>
        <HintText>It stands next to the class name.</HintText>
        {picker}
      </Stack>
    ),
    dont: (
      <Stack gap="xs" align="stretch">
        <Label>Class badge, the picture that stands next to the class name</Label>
        {picker}
      </Stack>
    ),
  },
} satisfies RuleExamples;
