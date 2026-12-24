import { useState } from 'react';
import { NumberPad } from '@tofygo/ui';

export default function Example({ onAnswer }: { onAnswer?: (count: number) => void }) {
  const [answer, setAnswer] = useState('');
  return <NumberPad label="How many trains?" maxLength={2} value={answer} onChange={setAnswer} onSubmit={(text) => onAnswer?.(Number(text))} />;
}
