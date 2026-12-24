import { useState } from 'react';
import { GamepadIcon, HomeIcon, PassportIcon } from '@tofygo/icons';
import { Heading, NavigationBar, Stack, Surface } from '@tofygo/ui';

const pages = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'games', label: 'Games', icon: GamepadIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon, notice: 'New stamp' },
];

export default function Example() {
  const [page, setPage] = useState('home');
  // Sayfaya girilince noktanın işi biter.
  const items = pages.map((item) => (item.id === page ? { ...item, notice: undefined } : item));
  return (
    <Stack gap="none" align="stretch">
      <Surface tone="lilac" paw="bottom-right">
        <Heading level={1}>{pages.find((item) => item.id === page)?.label}</Heading>
      </Surface>
      <NavigationBar items={items} value={page} onChange={setPage} />
    </Stack>
  );
}
