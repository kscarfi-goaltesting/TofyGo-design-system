import { useState, type ReactNode } from 'react';
import { AppOpening } from '@ds/ui';

export default function Example({ ready = true, children }: { ready?: boolean; children?: ReactNode }) {
  const [opened, setOpened] = useState(false);
  return opened ? children : <AppOpening ready={ready} onFinish={() => setOpened(true)} />;
}
