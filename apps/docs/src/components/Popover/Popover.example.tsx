import { InfoIcon } from '@tofygo/icons';
import { Button, Popover, Stack, Text } from '@tofygo/ui';

export default function Example() {
  return (
    <Stack gap="sm" align="start">
      <Text>Deniz put a map in the suitcase.</Text>
      <Popover
        title="Suitcase"
        trigger={
          <Button variant="secondary" icon={InfoIcon}>
            Suitcase
          </Button>
        }
      >
        <Text>You put your clothes in it.</Text>
      </Popover>
    </Stack>
  );
}
