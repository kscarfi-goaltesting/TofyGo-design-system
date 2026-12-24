import { useEffect, useState } from 'react';
import { Combobox } from '@tofygo/ui';

const schools = [
  { value: 'hill', label: 'Hill School', description: 'Ankara' },
  { value: 'river', label: 'River School', description: 'Istanbul' },
  { value: 'garden', label: 'Garden School', description: 'Izmir' },
];

/** Örnek: kendi sunucuna yapacağın istek burada durur. */
const ask = (text: string) => new Promise<typeof schools>((answer) => setTimeout(() => answer(schools.filter(({ label }) => label.toLowerCase().includes(text.toLowerCase()))), 600));

export default function Example() {
  const [school, setSchool] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [found, setFound] = useState({ text: '', options: schools });

  useEffect(() => {
    let current = true;
    // Her harfte değil, yazmaya ara verince sorulur.
    const wait = setTimeout(async () => {
      const options = await ask(text);
      if (current) setFound({ text, options });
    }, 250);
    return () => {
      current = false;
      clearTimeout(wait);
    };
  }, [text]);

  return (
    <Combobox
      label="School"
      placeholder="Type a school name"
      options={found.options}
      value={school}
      onChange={setSchool}
      onSearch={setText}
      loading={found.text !== text}
      emptyMessage="No match. Try the first word of the name."
    />
  );
}
