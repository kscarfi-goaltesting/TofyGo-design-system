import { useState } from 'react';
import { Button, Heading, ScreenTransition, Stack, Surface } from '@tofygo/ui';

const screens = ['Pick a city', 'Listen to Mia', 'Read the sign'];

export default function Example() {
  const [step, setStep] = useState(0);
  return (
    // Anahtar değişince sayfa kayar. Odak yeni başlığa kendiliğinden gider.
    <ScreenTransition screenKey={String(step)}>
      <Surface tone="lilac" rounded>
        <Stack gap="md">
          <Heading level={2}>{screens[step]}</Heading>
          <Button onPress={() => setStep((step + 1) % screens.length)}>Next</Button>
        </Stack>
      </Surface>
    </ScreenTransition>
  );
}
