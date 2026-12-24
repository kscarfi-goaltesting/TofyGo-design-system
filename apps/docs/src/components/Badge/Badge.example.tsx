import { useState } from 'react';
import { CheckCircleIcon, StarIcon } from '@tofygo/icons';
import { Badge, Button, Card, Heading, Stack, Text } from '@tofygo/ui';

export default function Example() {
  const [done, setDone] = useState(false);

  return (
    <Card>
      <Stack gap="sm">
        {done ? (
          <Badge tone="correct" icon={CheckCircleIcon}>
            Done
          </Badge>
        ) : (
          <Badge tone="primary" icon={StarIcon}>
            New
          </Badge>
        )}
        <Heading level={3}>At the ferry port</Heading>
        <Text>Read a short story about Istanbul.</Text>
        <Button onPress={() => setDone(!done)} fullWidth>
          {done ? 'Read again' : 'Read'}
        </Button>
      </Stack>
    </Card>
  );
}
