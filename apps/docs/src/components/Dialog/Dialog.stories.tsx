import { useState } from 'react';
import { dialogSizes } from '@ds/core';
import { Button, Dialog, OverlayPreview, Stack, Text, TextField } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const actions = (
  <>
    <Button variant="secondary" size="md">
      Cancel
    </Button>
    <Button size="md">Save name</Button>
  </>
);
const field = <TextField label="Class name" defaultValue="Class 4B" />;

const meta = {
  id: 'dialog',
  title: 'Bileşenler/Açılır katman/Dialog',
  component: Dialog,
  args: { open: false, onOpenChange: () => {}, title: 'New name for Class 4B', description: 'Children see the new name.', children: field, actions },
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
          Rename class
        </Button>
        <Dialog
          {...args}
          open={open}
          onOpenChange={setOpen}
          actions={
            <>
              <Button variant="secondary" size="md" onPress={() => setOpen(false)}>
                Cancel
              </Button>
              <Button size="md" onPress={() => setOpen(false)}>
                Save name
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

/** Üç genişlik: kısa bilgi, form ve açıklama. */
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
            title={size === 'sm' ? 'Your class code' : size === 'md' ? 'New name for Class 4B' : 'What the report shows'}
            description={size === 'sm' ? 'Children type RIVER-27 to join Class 4B.' : undefined}
            actions={size === 'md' ? actions : <Button size="md">{size === 'sm' ? 'Copy code' : 'Open report'}</Button>}
          >
            {size === 'md' && field}
            {size === 'lg' && <Text>The report shows the tasks of this week, one skill at a time. It does not compare children.</Text>}
          </Dialog>
        ))}
      </Stack>
    </OverlayPreview>
  ),
};
