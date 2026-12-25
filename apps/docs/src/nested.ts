import type { AppProviderProps } from '@ds/core';

type Modes = Required<Pick<AppProviderProps, 'theme' | 'audience' | 'contrast' | 'motion'>>;

/**
 * `scripts/every.ts` her hikâyeyi bir de iç içe sağlayıcıyla çizer; en yakın mod kazanmalıdır. Araç çubuğunda yeri yoktur.
 * `all`: dıştaki her modda tersini söyler, içteki hepsini yazar. `theme`: içteki yalnızca temayı yazar, gerisi dıştan gelir.
 */
export function nestedModes(kind: string | undefined, modes: Modes): { outer?: Partial<Modes>; inner: Partial<Modes> } {
  const theme = modes.theme === 'dark' ? 'light' : 'dark';
  if (kind === 'all') return { outer: { theme, audience: modes.audience === 'child' ? 'adult' : 'child', contrast: modes.contrast === 'high' ? 'normal' : 'high' }, inner: modes };
  if (kind === 'theme') return { outer: { ...modes, theme }, inner: { theme: modes.theme } };
  return { inner: modes };
}
