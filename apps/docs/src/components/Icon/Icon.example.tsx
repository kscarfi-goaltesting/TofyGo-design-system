import { useState } from 'react';
import { StarIcon } from '@tofygo/icons';
import { Button, Icon, Stack, Text } from '@tofygo/ui';

export default function Example() {
  const [stars, setStars] = useState(2);
  return (
    <Stack gap="sm">
      <Stack direction="horizontal" gap="xs">
        <Icon icon={StarIcon} size="md" tone="primary" playKey={stars} />
        <Text strong>{stars} stars</Text>
      </Stack>
      <Button variant="secondary" onPress={() => setStars(stars + 1)}>
        Add a star
      </Button>
    </Stack>
  );
}
