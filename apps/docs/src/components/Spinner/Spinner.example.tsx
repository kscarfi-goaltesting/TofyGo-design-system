import { useEffect, useState } from 'react';
import { Card, Spinner, Stack, Text } from '@tofygo/ui';

export default function Example() {
  const [words, setWords] = useState<string[] | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setWords(['apple', 'bread', 'tea']), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Card>
      {words ? (
        <Text>{words.join(', ')}</Text>
      ) : (
        <Stack align="center" gap="xs">
          <Spinner label="" />
          <Text>Getting your words…</Text>
        </Stack>
      )}
    </Card>
  );
}
