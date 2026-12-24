import { useState } from 'react';
import { CityWindow, Heading, Stack } from '@tofygo/ui';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <Stack gap="lg" align="center">
      <Heading level={1} align="center">
        {open ? 'You are in London.' : 'Where next?'}
      </Heading>
      <CityWindow city="london" label="Open London" size="xl" onEnter={() => setOpen(true)} />
    </Stack>
  );
}
