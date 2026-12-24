import { Button, Heading, Stack, TaskStars } from '@tofygo/ui';

export default function Example({ stars = 3, onNext }: { stars?: 1 | 2 | 3 | 4; onNext?: () => void }) {
  return (
    <Stack gap="lg" align="center">
      <Heading level={1} align="center">
        Market day is done!
      </Heading>
      <TaskStars value={stars} size="lg" animated />
      <Button onPress={onNext}>Next task</Button>
    </Stack>
  );
}
