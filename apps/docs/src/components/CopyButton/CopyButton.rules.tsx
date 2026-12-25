import { CopyButton, Stack, Text, Toast } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';
import { Pressed } from './pressed.tsx';

const code = 'RIVER 27';
const link = 'https://example.com/join/4A';

export default {
  'says-what': {
    do: (
      <Stack gap="xs">
        <CopyButton value={code} label="Copy class code" />
        <CopyButton value={link} label="Copy invite link" />
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <CopyButton value={code} label="Copy" />
        <CopyButton value={link} label="Copy" />
      </Stack>
    ),
  },
  'icon-by-value': {
    do: (
      <Stack direction="horizontal" gap="xs" align="center">
        <Text size="question">{code}</Text>
        <CopyButton value={code} label="Copy class code" iconOnly />
      </Stack>
    ),
    dont: <CopyButton value={code} label="Copy class code" iconOnly />,
  },
  'no-toast': {
    do: (
      <Pressed>
        <CopyButton value={code} label="Copy class code" />
      </Pressed>
    ),
    dont: (
      <Stack gap="md">
        <Pressed>
          <CopyButton value={code} label="Copy class code" />
        </Pressed>
        <Toast tone="correct" title="Class code copied" />
      </Stack>
    ),
  },
} satisfies RuleExamples;
