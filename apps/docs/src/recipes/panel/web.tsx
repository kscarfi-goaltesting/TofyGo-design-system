import { useRef } from 'react';
import { Button, Stack, Text } from '@tofygo/react';
import './web.css';

export default function Panel() {
  const panel = useRef<HTMLDialogElement>(null);

  return (
    <>
      <Button variant="secondary" onPress={() => panel.current?.showModal()}>
        Open
      </Button>
      <dialog ref={panel} className="panel" aria-label="Next stop">
        <Stack gap="md">
          <Text size="question">Next stop: London</Text>
          <Button onPress={() => panel.current?.close()}>Close</Button>
        </Stack>
      </dialog>
    </>
  );
}
