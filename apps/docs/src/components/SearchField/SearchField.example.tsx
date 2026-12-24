import { useState } from 'react';
import { searchItems } from '@tofygo/core';
import { SearchField, Stack, Text } from '@tofygo/ui';

const cities = ['Amsterdam', 'Çanakkale', 'İstanbul', 'İzmir', 'London', 'Muğla', 'Paris', 'Şanlıurfa'];

export default function Example() {
  const [query, setQuery] = useState('');
  const found = searchItems(cities, query, (city) => city);

  return (
    <Stack gap="md">
      <SearchField label="Search cities" value={query} onChange={setQuery} resultCount={found.length} emptyMessage="No match. Try the first letter." />
      <Stack gap="xs">
        {found.map((city) => (
          <Text key={city}>{city}</Text>
        ))}
      </Stack>
    </Stack>
  );
}
