import { useState } from 'react';
import { Button, PassportPage, Stack } from '@tofygo/ui';

export default function Example() {
  const [done, setDone] = useState(false);
  return (
    <Stack gap="lg" align="stretch">
      <PassportPage
        title="My passport"
        stamps={[
          { city: 'istanbul', stamped: true, note: '24 May' },
          { city: 'london', stamped: done, note: '2 June' },
          { city: 'tokyo', stamped: false },
        ]}
        newStamp={done ? 'london' : undefined}
      />
      <Button onPress={() => setDone(true)}>Finish London</Button>
    </Stack>
  );
}
