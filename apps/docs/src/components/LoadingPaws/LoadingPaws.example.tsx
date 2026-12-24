import { useEffect, useState } from 'react';
import { Button, Heading, LoadingPaws, Stack } from '@tofygo/ui';

export default function Example() {
  const [city, setCity] = useState<string>();
  useEffect(() => {
    if (city) return;
    const timer = setTimeout(() => setCity('London'), 4000);
    return () => clearTimeout(timer);
  }, [city]);

  if (!city) return <LoadingPaws action={<Button variant="quiet">Go back</Button>} />;
  return (
    <Stack gap="md" align="start">
      <Heading level={1}>{city}</Heading>
      <Button onPress={() => setCity(undefined)}>Open it again</Button>
    </Stack>
  );
}
