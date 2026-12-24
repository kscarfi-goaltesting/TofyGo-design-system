import { useState } from 'react';
import { pawProgressSizes, pawSkills, type PawSkillSet } from '@tofygo/core';
import { Button, Card, PawProgress, Stack, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'paw-progress',
  title: 'Bileşenler/Yolculuk/PawProgress',
  component: PawProgress,
  args: { skills: { reading: true, listening: true }, size: 'lg', city: 'London' },
  parameters: { center: true },
} satisfies Meta<typeof PawProgress>;
export default meta;
type Story = StoryObj<typeof meta>;

const first = (count: number): PawSkillSet => Object.fromEntries(pawSkills.slice(0, count).map((skill) => [skill, true]));

export const Default: Story = {};
export const WithLabels: Story = { args: { showLabels: true, size: 'xl' } };
/** Sıradaki beceri kesik kenarla bekler, tek kalın ad odur. */
export const Current: Story = { args: { showLabels: true, size: 'xl', current: 'speaking' } };
/** Beceri bitince parmak dolar. Dördüncüden sonra yastık da dolar. */
export const Filling: Story = { render: () => <FillingDemo step={1} /> };
/** Birden çok parmak 110 ms arayla dolar: markanın ezgisi. */
export const AllAtOnce: Story = { render: () => <FillingDemo step={4} /> };

function FillingDemo({ step }: { step: number }) {
  const [{ round, count }, set] = useState({ round: 0, count: 0 });
  const isDone = count >= pawSkills.length;
  return (
    <Card>
      <Stack gap="lg" align="center">
        <PawProgress size="xl" skills={first(count)} cityId={round} city="London" current={pawSkills[count]} showLabels />
        <Button onPress={() => set(isDone ? { round: round + 1, count: 0 } : { round, count: count + step })}>{isDone ? 'Next city' : 'Finish a skill'}</Button>
      </Stack>
    </Card>
  );
}

/** Dört boy, sıfırdan dörde bütün hâller ve sıradaki beceri. */
export const Overview: Story = {
  render: () => (
    <Stack gap="xl" align="stretch">
      <Stack direction="horizontal" gap="lg" align="end" wrap>
        {[...pawProgressSizes].slice(0, 3).map((size, index) => (
          <PawProgress key={size} size={size} skills={first(index + 1)} />
        ))}
      </Stack>
      <Stack direction="horizontal" gap="lg" align="end" wrap>
        {[...pawProgressSizes].slice(0, 3).map((size) => (
          <PawProgress key={size} size={size} skills={first(1)} current="listening" />
        ))}
      </Stack>
      <Stack direction="horizontal" gap="lg" wrap>
        {[0, 1, 2, 3, 4].map((count) => (
          <Stack key={count} gap="xs" align="center">
            <PawProgress skills={first(count)} />
            <Text size="helper">{count} of 4</Text>
          </Stack>
        ))}
      </Stack>
      <Card>
        <Stack align="center">
          <PawProgress size="xl" skills={first(3)} current="writing" showLabels city="London" />
        </Stack>
      </Card>
    </Stack>
  ),
};
