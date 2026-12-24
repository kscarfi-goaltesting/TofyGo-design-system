import { useState } from 'react';
import type { ThemeChoice } from '@tofygo/core';
import { ThemeSwitch } from '@tofygo/ui';

export default function Example() {
  // Seçimi TofyProvider'a `theme` olarak ver ve sakla: bir sonraki açılışta aynı tema gelsin.
  const [theme, setTheme] = useState<ThemeChoice>('auto');
  return <ThemeSwitch value={theme} onChange={setTheme} />;
}
