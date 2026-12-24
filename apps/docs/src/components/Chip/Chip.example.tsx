import { useState } from 'react';
import { CatIcon, PizzaIcon, RocketIcon } from '@tofygo/icons';
import { Button, Chip, Stack, Text } from '@tofygo/ui';

const topics = [
  { id: 'animals', label: 'Animals', icon: CatIcon },
  { id: 'food', label: 'Food', icon: PizzaIcon },
  { id: 'space', label: 'Space', icon: RocketIcon },
];

export default function Example() {
  const [chosen, setChosen] = useState<string[]>([]);

  return (
    <Stack gap="md">
      <Text size="label">What do you like?</Text>
      <Stack direction="horizontal" gap="xs" wrap>
        {topics.map(({ id, label, icon }) => (
          <Chip key={id} icon={icon} selected={chosen.includes(id)} onChange={(on) => setChosen(on ? [...chosen, id] : chosen.filter((topic) => topic !== id))}>
            {label}
          </Chip>
        ))}
      </Stack>
      <Button disabled={chosen.length === 0}>Continue</Button>
    </Stack>
  );
}
