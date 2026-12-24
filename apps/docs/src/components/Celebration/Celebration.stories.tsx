import { useState } from 'react';
import { Button, Celebration, Stack, Surface } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'celebration',
  title: 'Bileşenler/Tofy/Celebration',
  component: Celebration,
  args: { kind: 'task', title: 'You read it all!', stars: 3, ink: 2, taskNumber: 1, onAction: () => {} },
  parameters: { bleed: true },
} satisfies Meta<typeof Celebration>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Tek sayılı görev: Tofy damga basar. */
export const Default: Story = {};
/** Çift sayılı görev: Tofy pati çakar. */
export const HighFive: Story = { args: { taskNumber: 2, title: 'High five! Task done.', stars: 4 } };
/** Şehir bitti: damga iner, Tofy zıplar. */
export const City: Story = { args: { kind: 'city', city: 'london', title: 'We were here!', stars: undefined, ink: 5 } };
export const OneStar: Story = { args: { stars: 1, ink: 1, title: 'Task done!' } };
/** Yıldızı ve mürekkebi olmayan görev. */
export const TitleOnly: Story = { args: { stars: undefined, ink: undefined, title: 'Task done!' } };

function Replay() {
  const [task, setTask] = useState(0);
  if (task === 0)
    return (
      <Surface fill>
        <Stack gap="md">
          <Button onPress={() => setTask(1)}>Finish the task</Button>
        </Stack>
      </Surface>
    );
  if (task === 3) return <Celebration kind="city" city="istanbul" title="We were here!" ink={5} onAction={() => setTask(0)} />;
  return <Celebration kind="task" title={task === 1 ? 'You read it all!' : 'High five! Task done.'} stars={task === 1 ? 3 : 4} ink={2} taskNumber={task} onAction={() => setTask(task + 1)} />;
}
/** Üç kutlama art arda: damga, pati çak, şehir. */
export const Playable: Story = { render: () => <Replay /> };

/** Görev ve şehir. */
export const Overview: Story = {
  render: () => <Celebration kind="city" city="istanbul" title="We were here!" ink={5} onAction={() => {}} />,
};
