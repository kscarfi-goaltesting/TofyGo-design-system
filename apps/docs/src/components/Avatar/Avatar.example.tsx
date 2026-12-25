import { SuitcaseIcon } from '@ds/icons';
import { Avatar, Heading, Stack } from '@ds/ui';

export default function Example() {
  return (
    <Stack direction="horizontal" gap="sm" align="center">
      <Avatar name="Deniz" item={SuitcaseIcon} color={4} size="lg" decorative />
      <Heading level={2}>Deniz</Heading>
    </Stack>
  );
}
