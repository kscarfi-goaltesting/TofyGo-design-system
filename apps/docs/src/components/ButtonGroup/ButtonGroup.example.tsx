import { useState } from 'react';
import { MinusIcon, PlusIcon } from '@ds/icons';
import { Button, ButtonGroup, Stack, Text } from '@ds/ui';

const sizes = ['helper', 'body', 'question'] as const;

export default function Example() {
  const [step, setStep] = useState(1);

  return (
    <Stack gap="md">
      <Text size={sizes[step]}>The ferry is coming.</Text>
      <ButtonGroup label="Text size">
        <Button variant="secondary" icon={MinusIcon} disabled={step === 0} onPress={() => setStep(step - 1)}>
          Smaller
        </Button>
        <Button variant="secondary" icon={PlusIcon} disabled={step === sizes.length - 1} onPress={() => setStep(step + 1)}>
          Bigger
        </Button>
      </ButtonGroup>
    </Stack>
  );
}
