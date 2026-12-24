import { useState } from 'react';
import { NumberInput } from '@tofygo/ui';

export default function Example() {
  const [minutes, setMinutes] = useState<number | null>(20);
  return <NumberInput label="Daily time" description="On school days." value={minutes} onChange={setMinutes} min={5} max={60} step={5} unit="minutes" />;
}
