import { useState } from 'react';
import { ListenIcon, PassportIcon } from '@ds/icons';
import { Button, CoachMark, IconButton, Stack } from '@ds/ui';

export default function Example() {
  /** 0: gezi bitti. Uygulama bunu saklar, gelen kişi ikinci kez görmez. */
  const [step, setStep] = useState(1);
  const end = () => setStep(0);
  return (
    <Stack direction="horizontal" gap="lg" align="center">
      <CoachMark open={step === 1} onOpenChange={end} onNext={() => setStep(2)} step={{ index: 1, count: 2 }} message="Your stamps live here.">
        <IconButton icon={PassportIcon} label="Passport" variant="secondary" />
      </CoachMark>
      <CoachMark open={step === 2} onOpenChange={end} step={{ index: 2, count: 2 }} message="Tap here to listen.">
        <Button icon={ListenIcon}>Listen</Button>
      </CoachMark>
    </Stack>
  );
}
