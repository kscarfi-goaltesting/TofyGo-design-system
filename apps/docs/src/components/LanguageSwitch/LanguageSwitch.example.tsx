import { useState } from 'react';
import { LanguageSwitch } from '@tofygo/ui';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'tr', name: 'Türkçe' },
];

export default function Example() {
  // Seçilen kodu TofyProvider'a `locale` olarak ver ve sakla: bir sonraki açılışta aynı dil gelsin.
  const [language, setLanguage] = useState('en');
  return <LanguageSwitch languages={languages} value={language} onChange={setLanguage} />;
}
