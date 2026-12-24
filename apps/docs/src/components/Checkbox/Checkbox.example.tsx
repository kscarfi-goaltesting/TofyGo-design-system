import { useState } from 'react';
import { Button, Checkbox, Stack } from '@tofygo/ui';

export default function Example() {
  const [agreed, setAgreed] = useState(false);
  const [report, setReport] = useState(false);
  const [tried, setTried] = useState(false);
  const missing = tried && !agreed;

  return (
    <Stack gap="md">
      <Stack gap="xs">
        <Checkbox label="I agree to the terms" checked={agreed} onChange={setAgreed} status={missing ? 'not-yet' : 'default'} message={missing ? 'Tick this box to go on.' : undefined} />
        <Checkbox label="Email me a weekly report" description="One short email every Sunday." checked={report} onChange={setReport} />
      </Stack>
      <Button onPress={() => setTried(true)} fullWidth>
        Create account
      </Button>
    </Stack>
  );
}
