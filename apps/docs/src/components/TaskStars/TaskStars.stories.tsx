import { useState } from 'react';
import { taskStarsSizes } from '@tofygo/core';
import { Button, Card, Heading, Stack, TaskStars } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'task-stars',
  title: 'Bileşenler/Yolculuk/TaskStars',
  component: TaskStars,
  args: { value: 3, size: 'lg' },
  parameters: { center: true },
} satisfies Meta<typeof TaskStars>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Görev bitince yıldızlar sırayla oturur. */
export const Landing: Story = { render: () => <LandingDemo /> };

function LandingDemo() {
  const [turn, setTurn] = useState(0);
  return (
    <Card>
      <Stack gap="lg" align="center">
        <Heading level={2} align="center">
          Market day is done!
        </Heading>
        <TaskStars key={turn} value={4} size="lg" animated />
        <Button variant="secondary" onPress={() => setTurn(turn + 1)}>
          Play again
        </Button>
      </Stack>
    </Card>
  );
}

/** Üç boy ve birden dörde bütün hâller. */
export const Overview: Story = {
  render: () => (
    <Stack gap="xl">
      {taskStarsSizes.map((size) => (
        <Stack key={size} gap="md">
          {([1, 2, 3, 4] as const).map((value) => (
            <TaskStars key={value} size={size} value={value} />
          ))}
        </Stack>
      ))}
    </Stack>
  ),
};
