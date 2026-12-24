import { useState } from 'react';
import { WifiOffIcon } from '@tofygo/icons';
import { Banner, Button, Heading, Stack, Text } from '@tofygo/ui';

export default function Example() {
  const [online, setOnline] = useState(true);
  const [closed, setClosed] = useState(false);

  const change = () => {
    setOnline(!online);
    setClosed(false);
  };

  return (
    <Stack gap="none">
      {!online && !closed && <Banner icon={WifiOffIcon} title="No internet right now" description="Lessons on this phone still work." onClose={() => setClosed(true)} />}
      <Stack padding="md">
        <Heading level={2}>Choose a city</Heading>
        <Text>Istanbul is on this phone.</Text>
        <Button variant="secondary" onPress={change}>
          {online ? 'Turn the internet off' : 'Turn the internet on'}
        </Button>
      </Stack>
    </Stack>
  );
}
