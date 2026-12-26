import { useEffect, useState } from 'react';

type Tema = 'light' | 'dark' | 'auto';
const read = () => (parent === window ? undefined : (parent.document.documentElement.dataset.theme as Tema | undefined));

/** Kitap sayfasının içine konan küçük çerçeve sayfanın temasını izler: üst çubuktaki tema butonu onu da değiştirir. */
export function useSayfaninTemasi(): Tema | undefined {
  const [tema, setTema] = useState(read);
  useEffect(() => {
    if (parent === window) return;
    const watch = new MutationObserver(() => setTema(read()));
    watch.observe(parent.document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => watch.disconnect();
  }, []);
  return tema;
}
