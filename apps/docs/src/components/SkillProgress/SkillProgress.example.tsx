import { useState } from 'react';
import { Button, Heading, SkillProgress, Stack, type Skill } from '@ds/ui';

const order: Skill[] = ['reading', 'listening', 'speaking', 'writing'];

export default function Example() {
  const [done, setDone] = useState<Skill[]>(['reading']);
  const next = order.find((skill) => !done.includes(skill));
  const skills = Object.fromEntries(done.map((skill) => [skill, true]));
  return (
    <Stack gap="lg" align="center">
      <Heading level={2}>London</Heading>
      <SkillProgress city="London" cityId="london" skills={skills} current={next} size="xl" showLabels />
      {next && <Button onPress={() => setDone([...done, next])}>Start {next}</Button>}
    </Stack>
  );
}
