import { useState } from 'react';
import { PassportIcon } from '@ds/icons';
import { IconButton, Indicator, Stack, Text } from '@ds/ui';

export default function Example() {
  const [fresh, setFresh] = useState(true);

  return (
    <Stack direction="horizontal" gap="sm">
      <Indicator label="New stamp" visible={fresh}>
        <IconButton icon={PassportIcon} label={fresh ? 'Passport, new stamp' : 'Passport'} variant="secondary" onPress={() => setFresh(false)} />
      </Indicator>
      <Text>{fresh ? 'Open your passport.' : 'You saw the new stamp.'}</Text>
    </Stack>
  );
}
