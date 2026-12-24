import { createContext } from 'react';
import type { SurfaceTone } from '@tofygo/core';

/**
 * En yakın zeminin tonu. `Surface` onu yazar ve okur: aynı tondaki yüzeyin içinde ikinci bir kart çizilmez.
 * Kendi zemini olan kap (Card, açılan katman) içindekine `null` verir.
 */
export const SurfaceContext = createContext<SurfaceTone | null>(null);
