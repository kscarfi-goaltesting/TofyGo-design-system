import { useState } from 'react';
import { ReadingIcon, SpeakingIcon } from '@tofygo/icons';
import { Card, Grid, Heading, Icon, Stack, Text } from '@tofygo/ui';

const skills = [
  { id: 'reading', name: 'Reading', text: 'Short stories', icon: ReadingIcon },
  { id: 'speaking', name: 'Speaking', text: 'Words to say', icon: SpeakingIcon },
];

export default function Example() {
  const [chosen, setChosen] = useState('reading');
  return (
    <Grid itemWidth="sm">
      {skills.map((skill) => (
        <Card key={skill.id} selected={chosen === skill.id} onPress={() => setChosen(skill.id)}>
          <Stack gap="xs">
            <Icon icon={skill.icon} size="md" tone="primary" />
            <Heading level={3}>{skill.name}</Heading>
            <Text>{skill.text}</Text>
          </Stack>
        </Card>
      ))}
    </Grid>
  );
}
