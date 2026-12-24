import { useState } from 'react';
import { Card, Heading, Link, Stack, Text } from '@tofygo/ui';

export default function Example() {
  const [page, setPage] = useState<'home' | 'passport'>('home');

  if (page === 'passport')
    return (
      <Card>
        <Stack gap="xs">
          <Heading level={2}>My Passport</Heading>
          <Text>Two stamps so far.</Text>
          <Link standalone href="#home" onPress={() => setPage('home')}>
            Back to the map
          </Link>
        </Stack>
      </Card>
    );

  return (
    <Card>
      <Stack gap="xs">
        <Heading level={2}>The map</Heading>
        <Text>
          Your stamps live in{' '}
          <Link href="#passport" onPress={() => setPage('passport')}>
            My Passport
          </Link>
          .
        </Text>
      </Stack>
    </Card>
  );
}
