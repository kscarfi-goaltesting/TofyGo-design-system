import { useState } from 'react';
import { Button, PageHeader, Stack, Text } from '@tofygo/ui';

export default function Example() {
  const [city, setCity] = useState<string | null>('Istanbul');
  if (city === null)
    return (
      <Stack align="stretch">
        <PageHeader title="My passport" />
        <Button onPress={() => setCity('Istanbul')}>Istanbul</Button>
      </Stack>
    );
  return (
    <Stack align="stretch">
      <PageHeader title={city} description="Twelve words so far." onBack={() => setCity(null)} />
      <Text>Your stamp is on page two.</Text>
    </Stack>
  );
}
