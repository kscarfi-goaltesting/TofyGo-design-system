import { useState } from 'react';
import { dialogSizes } from '@tofygo/core';
import { TrashIcon } from '@tofygo/icons';
import { Button, Dialog, OverlayPreview, Stack, Text, TextField } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const actions = (
  <>
    <Button variant="secondary" size="md">
      Keep class
    </Button>
    <Button variant="critical" size="md" icon={TrashIcon}>
      Delete class
    </Button>
  </>
);

const meta = {
  id: 'dialog',
  title: 'Bileşenler/Açılır katman/Dialog',
  component: Dialog,
  args: { open: false, onOpenChange: () => {}, title: 'Delete Class 4B?', description: 'Its reports are deleted too. This cannot be undone.', actions },
  parameters: { center: true, audience: 'adult' },
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Butona bas: pencere açılır, odak içine geçer. */
export const Default: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(args.open);
    return (
      <>
        <Button variant="secondary" onPress={() => setOpen(true)}>
          Delete class
        </Button>
        <Dialog
          {...args}
          open={open}
          onOpenChange={setOpen}
          actions={
            <>
              <Button variant="secondary" size="md" onPress={() => setOpen(false)}>
                Keep class
              </Button>
              <Button variant="critical" size="md" icon={TrashIcon} onPress={() => setOpen(false)}>
                Delete class
              </Button>
            </>
          }
        />
      </>
    );
  },
};
/** Açık hâli. Dar pencerede alta yaslanır. */
export const Open: Story = { args: { open: true } };
/** Uzun içerik pencerenin içinde kayar, butonlar altta kalır. */
export const LongContent: Story = {
  args: {
    open: true,
    title: 'What the report shows',
    description: undefined,
    children: Array.from({ length: 12 }, (_, index) => <Text key={index}>The report shows the tasks of this week, one skill at a time. It does not compare children.</Text>),
    actions: <Button size="md">Close report help</Button>,
  },
};

/** Üç genişlik: karar, form ve açıklama. */
export const Overview: Story = {
  render: () => (
    <OverlayPreview>
      <Stack gap="lg">
        {dialogSizes.map((size) => (
          <Dialog
            key={size}
            open
            onOpenChange={() => {}}
            size={size}
            title={size === 'sm' ? 'Delete Class 4B?' : size === 'md' ? 'Rename class' : 'What the report shows'}
            description={size === 'sm' ? 'Its reports are deleted too. This cannot be undone.' : undefined}
            actions={size === 'sm' ? actions : <Button size="md">{size === 'md' ? 'Save name' : 'Open report'}</Button>}
          >
            {size === 'md' && <TextField label="Class name" defaultValue="Class 4B" />}
            {size === 'lg' && <Text>The report shows the tasks of this week, one skill at a time. It does not compare children.</Text>}
          </Dialog>
        ))}
      </Stack>
    </OverlayPreview>
  ),
};
