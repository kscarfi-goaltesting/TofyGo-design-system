import { PrinterIcon } from '@tofygo/icons';
import { IconButton, OverlayPreview, Stack, Text, TextField, Tooltip } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const print = <IconButton icon={PrinterIcon} label="Print" variant="secondary" />;

export default {
  'extra-only': {
    do: (
      <OverlayPreview>
        <TextField label="Class code" description="Six letters. It is on your teacher’s list." />
      </OverlayPreview>
    ),
    dont: (
      <OverlayPreview>
        <Stack gap="xs">
          <TextField label="Class code" />
          <Tooltip placement="bottom" content="The code must have six letters." />
        </Stack>
      </OverlayPreview>
    ),
  },
  'not-the-name': {
    do: (
      <OverlayPreview>
        <Stack gap="xs">
          <Tooltip content="Prints both sides of the page.">{print}</Tooltip>
        </Stack>
      </OverlayPreview>
    ),
    dont: (
      <OverlayPreview>
        <Stack gap="xs">
          <Tooltip content="Print">{print}</Tooltip>
        </Stack>
      </OverlayPreview>
    ),
  },
  'one-sentence': {
    do: (
      <OverlayPreview>
        <Stack gap="xs">
          <Text strong>Days on the road</Text>
          <Tooltip placement="bottom" content="Days with at least one task." />
        </Stack>
      </OverlayPreview>
    ),
    dont: (
      <OverlayPreview>
        <Stack gap="xs">
          <Text strong>Days on the road</Text>
          <Tooltip placement="bottom" content="This number shows the days with at least one task. A day starts in the morning. Days without a task are not counted. The number never goes down." />
        </Stack>
      </OverlayPreview>
    ),
  },
} satisfies RuleExamples;
