import { useState } from 'react';
import { SettingsIcon } from '@tofygo/icons';
import { Button, OverlayPreview, ParentGate, Stack, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const question = () => ({ a: 14, b: 6 });

const meta = {
  id: 'parent-gate',
  title: 'Bileşenler/Durum/ParentGate',
  component: ParentGate,
  args: { open: false, onOpenChange: () => {}, onPass: () => {}, description: 'Settings are for grown-ups.' },
  parameters: { center: true },
} satisfies Meta<typeof ParentGate>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Butona bas: kapı açılır. Doğru cevapta kapanır, odak butona döner. */
export const Default: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(args.open);
    const [passed, setPassed] = useState(false);
    return (
      <Stack gap="sm" align="start">
        <Button variant="secondary" icon={SettingsIcon} onPress={() => setOpen(true)}>
          Settings
        </Button>
        {passed && <Text>Settings are open.</Text>}
        <ParentGate {...args} open={open} onOpenChange={setOpen} onPass={() => setPassed(true)} />
      </Stack>
    );
  },
};
/** Açık hâli. Dar pencerede alta yaslanır. */
export const Open: Story = { args: { open: true, createQuestion: question } };

/** Sayfanın içinde çizilmiş hâli. */
export const Overview: Story = {
  render: () => (
    <OverlayPreview>
      <ParentGate open onOpenChange={() => {}} onPass={() => {}} createQuestion={question} />
    </OverlayPreview>
  ),
};
