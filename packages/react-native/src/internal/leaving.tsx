import { createContext, use, type ReactNode } from 'react';

/** Öğe ekrandan gidiyor mu? `PressBox` buna bakar. */
export const LeavingContext = createContext(false);

/**
 * Ekrandan giden parçanın içi. Giden parça dokunuşa kapalıdır ama klavyenin Enter'ı ve ekran okuyucunun basışı yine gelir:
 * arka arkaya iki basış işi iki kez yapardı. Giden ekranın içindeki açık çubuk da ekranla birlikte gider.
 */
export function Leaving({ when = true, children }: { when?: boolean; children: ReactNode }) {
  const around = use(LeavingContext);
  return <LeavingContext value={around || when}>{children}</LeavingContext>;
}
