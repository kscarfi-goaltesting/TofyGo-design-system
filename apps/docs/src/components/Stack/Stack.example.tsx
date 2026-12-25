import { ListenIcon } from '@ds/icons';
import { Button, Stack, Text } from '@ds/ui';

export default function Example() {
  return (
    <Stack horizontalFrom="sm" gap="md" align="center">
      <Stack gap="xs" grow>
        <Text strong>Listen to the story</Text>
        <Text size="helper" tone="soft">
          Two minutes
        </Text>
      </Stack>
      <Button icon={ListenIcon}>Listen</Button>
    </Stack>
  );
}
