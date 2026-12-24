import type { MenuEntry } from '@tofygo/core';
import { menuSizes } from '@tofygo/core';
import { ChevronDownIcon, DownloadIcon, EditIcon, PrinterIcon, SendIcon, TrashIcon } from '@tofygo/icons';
import { Button, DropdownMenu, Grid, OverlayPreview, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const onPress = () => {};
const items: MenuEntry[] = [
  { id: 'rename', label: 'Rename', icon: EditIcon, onPress },
  { id: 'send', label: 'Send to parents', icon: SendIcon, onPress },
  { id: 'print', label: 'Print', icon: PrinterIcon, onPress, disabled: true },
  { id: 'delete', label: 'Delete', icon: TrashIcon, tone: 'critical', onPress },
];
const view: MenuEntry[] = [
  { type: 'heading', id: 'show', label: 'Show' },
  { id: 'names', label: 'Names', selected: true, onPress },
  { id: 'stamps', label: 'Stamps', selected: false, onPress },
  { type: 'separator', id: 'line' },
  { id: 'download', label: 'Download this list as a table', onPress, icon: DownloadIcon },
];
const report = (
  <Button variant="secondary" icon={ChevronDownIcon} iconPosition="end">
    Report
  </Button>
);
const list = (
  <Button variant="secondary" icon={ChevronDownIcon} iconPosition="end">
    View
  </Button>
);

const meta = {
  id: 'dropdown-menu',
  title: 'Bileşenler/Açılır katman/DropdownMenu',
  component: DropdownMenu,
  args: { trigger: report, label: 'Report actions', items },
  parameters: { center: true, audience: 'adult' },
} satisfies Meta<typeof DropdownMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Açılıp kapanan seçimler. Satıra basınca menü açık kalır. */
export const Choices: Story = { args: { trigger: list, label: 'View', items: view } };

/** Boylar, bölümler, seçimler, kapalı satır ve silme maddesi. */
export const Overview: Story = {
  render: (args) => (
    <OverlayPreview>
      <Grid itemWidth="md" gap="lg">
        {menuSizes.map((size) => (
          <Stack key={size} gap="xs">
            <DropdownMenu {...args} size={size} open onOpenChange={() => {}} />
          </Stack>
        ))}
        <Stack gap="xs">
          <DropdownMenu trigger={list} label="View" items={view} open onOpenChange={() => {}} />
        </Stack>
      </Grid>
    </OverlayPreview>
  ),
};
