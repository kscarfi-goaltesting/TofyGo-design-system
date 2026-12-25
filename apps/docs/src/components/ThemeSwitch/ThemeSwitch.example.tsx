import { useState } from 'react';
import { ThemeSwitch, type ThemeChoice } from '@ds/ui';

export default function Example() {
  // Seçimi AppProvider'a `theme` olarak ver ve sakla: bir sonraki açılışta aynı tema gelsin.
  const [theme, setTheme] = useState<ThemeChoice>('auto');
  return <ThemeSwitch value={theme} onChange={setTheme} />;
}
