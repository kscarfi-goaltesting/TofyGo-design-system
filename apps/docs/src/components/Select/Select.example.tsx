import { useState } from 'react';
import { Button, Select, Stack } from '@tofygo/ui';

const cities = [
  { value: 'istanbul', label: 'Istanbul' },
  { value: 'london', label: 'London' },
  { value: 'tokyo', label: 'Tokyo' },
  { value: 'cairo', label: 'Cairo' },
  { value: 'lisbon', label: 'Lisbon' },
];

export default function Example() {
  const [city, setCity] = useState<string | null>(null);
  const [asked, setAsked] = useState(false);
  const missing = asked && city === null;
  return (
    <Stack>
      <Select label="Next city" placeholder="Pick a city" options={cities} value={city} onChange={setCity} status={missing ? 'not-yet' : 'default'} message={missing ? 'Pick a city to go on.' : undefined} />
      <Button onPress={() => setAsked(true)}>Pack my bag</Button>
    </Stack>
  );
}
