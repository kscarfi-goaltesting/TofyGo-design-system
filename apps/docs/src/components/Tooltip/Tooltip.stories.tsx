import { placements } from '@tofygo/core';
import { PrinterIcon } from '@tofygo/icons';
import { Grid, IconButton, OverlayPreview, Stack, Text, Tooltip } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'tooltip',
  title: 'Bileşenler/Açılır katman/Tooltip',
  component: Tooltip,
  args: { content: 'One stamp for each city.' },
  parameters: { center: true },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** İş yapan bir butonun açıklaması. */
export const OnButton: Story = { args: { content: 'Prints both sides of the page.', children: <IconButton icon={PrinterIcon} label="Print" /> }, parameters: { audience: 'adult' } };
/** Dört yönde. Yer yoksa karşı yana geçer. */
export const Placements: Story = {
  render: () => (
    <Stack direction="horizontal" gap="md" justify="center">
      {placements.map((placement) => (
        <Tooltip key={placement} placement={placement} content={`Opens at the ${placement}.`} label={`More info, ${placement}`} />
      ))}
    </Stack>
  ),
};

/** Kısa, uzun ve bir ikon butonuna bağlı açıklama. */
export const Overview: Story = {
  render: () => (
    <OverlayPreview>
      <Grid itemWidth="md" gap="lg">
        <Stack gap="xs">
          <Stack direction="horizontal" gap="xs" align="center">
            <Text strong>Stamps</Text>
          </Stack>
          <Tooltip content="One stamp for each city." placement="bottom" />
        </Stack>
        <Stack gap="xs">
          <Tooltip content="Your voice stays on this device. It is not sent anywhere." />
        </Stack>
        <Stack gap="xs">
          <Tooltip content="Print the page">
            <IconButton icon={PrinterIcon} label="Print" variant="secondary" />
          </Tooltip>
        </Stack>
      </Grid>
    </OverlayPreview>
  ),
};
