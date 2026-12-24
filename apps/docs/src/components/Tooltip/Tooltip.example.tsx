import { PrinterIcon } from '@tofygo/icons';
import { IconButton, Stack, Text, Tooltip } from '@tofygo/ui';

export default function Example() {
  return (
    <Stack gap="md">
      <Stack direction="horizontal" gap="xs" align="center">
        <Text strong>23 days on the road</Text>
        <Tooltip content="Days with at least one task." label="About this number" />
      </Stack>
      <Tooltip content="Prints both sides of the page." placement="end">
        <IconButton icon={PrinterIcon} label="Print" variant="secondary" />
      </Tooltip>
    </Stack>
  );
}
