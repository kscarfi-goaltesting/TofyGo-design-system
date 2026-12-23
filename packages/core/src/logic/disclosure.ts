import { useEffect, useState } from 'react';
import { systemClock, type Clock } from './clock.ts';
import { useControllableState } from './controllable.ts';

/** `useDisclosure` ayarları. */
export interface DisclosureOptions {
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
}

/** Açılıp kapanan tek parça: pencere, menü, devamını göster. */
export function useDisclosure(options: DisclosureOptions = {}) {
  const { open: value, defaultOpen = false, onOpenChange } = options;
  const [isOpen, setOpen] = useControllableState({ value, defaultValue: defaultOpen, onChange: onOpenChange });
  return {
    isOpen,
    setOpen,
    open: () => setOpen(true),
    close: () => setOpen(false),
    toggle: () => setOpen(!isOpen),
  };
}

/** Katmanın ekrandaki hâli. `closing`: kapandı, çıkış hareketi sürüyor. */
export type PresencePhase = 'closed' | 'open' | 'closing';

/** Açık ya da kapalı isteğine göre yeni hâl. */
export function nextPresence(phase: PresencePhase, isOpen: boolean, exitDuration: number): PresencePhase {
  if (isOpen) return 'open';
  if (phase !== 'open') return phase;
  return exitDuration > 0 ? 'closing' : 'closed';
}

/** Kapanan katmanı çıkış hareketi bitene kadar ekranda tutar. Bu arada yeniden açılırsa hareket yarıda kesilir. */
export function usePresence(isOpen: boolean, exitDuration: number, clock: Clock = systemClock) {
  const [held, setHeld] = useState<PresencePhase>(isOpen ? 'open' : 'closed');
  const phase = nextPresence(held, isOpen, exitDuration);
  if (phase !== held) setHeld(phase);
  useEffect(() => {
    if (phase !== 'closing') return;
    const timer = clock.setTimeout(() => setHeld((last) => (last === 'closing' ? 'closed' : last)), exitDuration);
    return () => clock.clearTimeout(timer);
  }, [phase, exitDuration, clock]);
  return {
    phase,
    isMounted: phase !== 'closed',
    /** Çıkış hareketi erken bittiyse çağrılır. */
    finish: () => setHeld((last) => (last === 'closing' ? 'closed' : last)),
  };
}
