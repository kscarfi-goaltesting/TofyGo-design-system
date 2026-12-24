import { PasswordField, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const two = [
  { id: 'length', label: 'At least 10 letters', met: false },
  { id: 'number', label: 'One number', met: false },
];

export default {
  'rules-first': {
    do: <PasswordField label="New password" purpose="new" rules={two} />,
    dont: <PasswordField label="New password" purpose="new" status="not-yet" message="Too short. Use at least 10 letters and a number." />,
  },
  'one-field': {
    do: <PasswordField label="New password" purpose="new" />,
    dont: (
      <Stack gap="md" align="stretch">
        <PasswordField label="New password" purpose="new" />
        <PasswordField label="New password again" purpose="new" />
      </Stack>
    ),
  },
  'few-rules': {
    do: <PasswordField label="New password" purpose="new" rules={two} />,
    dont: (
      <PasswordField
        label="New password"
        purpose="new"
        rules={['8 letters', 'A capital letter', 'A small letter', 'A number', 'A symbol', 'No name inside'].map((label) => ({ id: label, label, met: false }))}
      />
    ),
  },
} satisfies RuleExamples;
