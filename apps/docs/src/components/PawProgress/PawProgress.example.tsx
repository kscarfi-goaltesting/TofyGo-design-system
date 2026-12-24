import { useState } from 'react';
import { Button, Heading, PawProgress, Stack, type PawSkill } from '@tofygo/ui';

const order: PawSkill[] = ['reading', 'listening', 'speaking', 'writing'];

export default function Example() {
  const [done, setDone] = useState<PawSkill[]>(['reading']);
  const next = order.find((skill) => !done.includes(skill));
  const skills = Object.fromEntries(done.map((skill) => [skill, true]));
  return (
    <Stack gap="lg" align="center">
      <Heading level={2}>London</Heading>
      <PawProgress city="London" cityId="london" skills={skills} current={next} size="xl" showLabels />
      {next && <Button onPress={() => setDone([...done, next])}>Start {next}</Button>}
    </Stack>
  );
}
