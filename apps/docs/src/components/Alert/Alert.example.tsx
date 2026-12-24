import { useState } from 'react';
import { MicrophoneIcon, MicrophoneOffIcon } from '@tofygo/icons';
import { Alert, Button, Stack, Text } from '@tofygo/ui';

export default function Example() {
  const [microphone, setMicrophone] = useState<'on' | 'off'>('off');

  return (
    <Stack>
      <Text>Say the word out loud.</Text>
      {microphone === 'off' && (
        <Alert
          live
          icon={MicrophoneOffIcon}
          title="Your microphone is off"
          action={
            <Button variant="quiet" size="sm" onPress={() => setMicrophone('on')}>
              Try again
            </Button>
          }
        >
          You can still listen and read.
        </Alert>
      )}
      <Button icon={MicrophoneIcon} disabled={microphone === 'off'} fullWidth>
        Speak
      </Button>
    </Stack>
  );
}
