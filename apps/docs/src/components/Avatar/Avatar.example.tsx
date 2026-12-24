import { SuitcaseIcon } from '@tofygo/icons';
import { Avatar, Heading, Stack } from '@tofygo/ui';

export default function Example() {
  return (
    <Stack direction="horizontal" gap="sm" align="center">
      <Avatar name="Deniz" item={SuitcaseIcon} ink="street-light" size="lg" decorative />
      <Heading level={2}>Deniz</Heading>
    </Stack>
  );
}
