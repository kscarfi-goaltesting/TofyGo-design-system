import { useState } from 'react';
import { PinInput } from '@tofygo/ui';

export default function Example({ openClass }: { openClass?: (code: string) => Promise<boolean> }) {
  const [status, setStatus] = useState<'default' | 'correct' | 'not-yet'>('default');
  const check = async (code: string) => setStatus((await openClass?.(code)) ? 'correct' : 'not-yet');
  return (
    <PinInput
      label="Class code"
      description="Your teacher has it."
      kind="letters"
      length={6}
      status={status}
      message={status === 'correct' ? 'You are in!' : status === 'not-yet' ? 'Not yet. Look once more.' : undefined}
      onChange={() => setStatus('default')}
      onComplete={(code) => void check(code)}
    />
  );
}
