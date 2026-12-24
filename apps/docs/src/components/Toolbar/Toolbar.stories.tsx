import { useState } from 'react';
import { toolbarSizes, type ToolbarItem } from '@tofygo/core';
import { ArchiveIcon, CopyIcon, DownloadIcon, EditIcon, PinIcon, PrinterIcon, ShareIcon, TrashIcon } from '@tofygo/icons';
import { Card, Divider, Heading, Stack, Text, Toolbar, type ToolbarProps } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const nothing = () => {};
const actions: ToolbarItem[] = [
  { id: 'edit', label: 'Edit', icon: EditIcon, onPress: nothing },
  { id: 'copy', label: 'Make a copy', icon: CopyIcon, onPress: nothing },
  { id: 'share', label: 'Share', icon: ShareIcon, onPress: nothing },
  { type: 'separator', id: 'line-1' },
  { id: 'print', label: 'Print', icon: PrinterIcon, onPress: nothing },
  { id: 'download', label: 'Download', icon: DownloadIcon, onPress: nothing },
  { type: 'separator', id: 'line-2' },
  { id: 'archive', label: 'Archive', icon: ArchiveIcon, onPress: nothing },
  { id: 'delete', label: 'Delete', icon: TrashIcon, onPress: nothing, disabled: true },
];

/** `pin` basılınca açık kalır. */
function Live({ items, ...props }: Partial<ToolbarProps>) {
  const [pinned, setPinned] = useState(true);
  return <Toolbar label="Lesson actions" {...props} items={[{ id: 'pin', label: 'Pin', icon: PinIcon, selected: pinned, onPress: () => setPinned(!pinned) }, ...(items ?? actions)]} />;
}

const meta = {
  id: 'toolbar',
  title: 'Bileşenler/Eylem/Toolbar',
  component: Toolbar,
  args: { label: 'Lesson actions', items: actions },
  render: (props) => <Live {...props} />,
  parameters: { center: true, audience: 'adult' },
} satisfies Meta<typeof Toolbar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Hepsi sığıyorsa "More" butonu yoktur. */
export const Few: Story = { args: { items: actions.slice(0, 3) } };

/** Boylar ve bir dersin üstündeki yeri. */
export const Overview: Story = {
  render: () => (
    <Stack>
      {toolbarSizes.map((size) => (
        <Stack key={size} gap="xs">
          <Text size="label">{`Size ${size}`}</Text>
          <Live size={size} />
        </Stack>
      ))}
      <Card>
        <Stack gap="sm">
          <Heading level={3}>The farm</Heading>
          <Text>Ten words and three games. Class 4B plays it on Monday.</Text>
          <Divider />
          <Live size="sm" />
        </Stack>
      </Card>
    </Stack>
  ),
};
