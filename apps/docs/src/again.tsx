import { useState, type ReactNode } from 'react';
import { Button } from '@ds/ui';

/** Örnekte kapatılan parça gerçekten gider. Onu geri getiren buton yalnızca örnektedir. */
export function Again({ children, label = 'Show it again' }: { children: (close: () => void) => ReactNode; label?: string }) {
  const [isOpen, setOpen] = useState(true);
  if (isOpen) return children(() => setOpen(false));
  return (
    <Button variant="secondary" onPress={() => setOpen(true)}>
      {label}
    </Button>
  );
}
