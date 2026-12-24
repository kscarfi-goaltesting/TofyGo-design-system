import { useState } from 'react';
import { Card, ChildRow, List, Stack, Text } from '@tofygo/ui';

const children = [
  { name: 'Ada', activity: 'Listening in Tokyo, today', city: 'tokyo' },
  { name: 'Deniz', activity: 'Finished London, yesterday', city: 'london' },
] as const;

export default function Example() {
  const [open, setOpen] = useState<string>();
  return (
    <Card>
      <Stack gap="md">
        <List label="Class 4B">
          {children.map(({ name, activity, city }) => (
            <ChildRow key={name} name={name} activity={activity} avatar={{ city }} onPress={() => setOpen(name)} />
          ))}
        </List>
        {open && <Text>{`${open}’s report is open.`}</Text>}
      </Stack>
    </Card>
  );
}
