import { popoverSizes } from '@tofygo/core';
import { InfoIcon } from '@tofygo/icons';
import { Button, OverlayPreview, Popover, Stack, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'popover',
  title: 'Bileşenler/Açılır katman/Popover',
  component: Popover,
  args: {
    trigger: (
      <Button variant="secondary" icon={InfoIcon}>
        About this word
      </Button>
    ),
    title: 'Suitcase',
    children: <Text>You put your clothes in it.</Text>,
  },
  parameters: { center: true },
} satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Açık hâli: dar pencerede alttan gelir, geniş pencerede butonunun yanında durur. */
export const Open: Story = { args: { defaultOpen: true } };

/** Boylar ve içerikler açık hâlde. */
export const Overview: Story = {
  render: (args) => (
    <OverlayPreview>
      <Stack gap="lg">
        {popoverSizes.map((size) => (
          <Stack key={size} gap="xs">
            <Popover {...args} size={size} open onOpenChange={() => {}} />
          </Stack>
        ))}
      </Stack>
    </OverlayPreview>
  ),
};
