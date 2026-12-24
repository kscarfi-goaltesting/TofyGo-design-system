import { useState, type CSSProperties } from 'react';
import { Button, Stack } from '@tofygo/react';
import './web.css';

export default function Bar() {
  const [done, setDone] = useState(2);

  return (
    <Stack gap="sm">
      <div className="bar" role="progressbar" aria-label="Lesson" aria-valuemin={0} aria-valuemax={10} aria-valuenow={done}>
        <div className="bar__fill" style={{ '--ratio': done / 10 } as CSSProperties} />
      </div>
      <Button size="sm" variant="secondary" onPress={() => setDone(done === 10 ? 2 : done + 1)}>
        Next
      </Button>
    </Stack>
  );
}
