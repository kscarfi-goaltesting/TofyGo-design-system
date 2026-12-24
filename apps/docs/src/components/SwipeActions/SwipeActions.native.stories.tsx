import { EditIcon, PrinterIcon, TrashIcon } from '@tofygo/icons';
import { Card, List, ListItem, Stack, SwipeActions, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const go = () => {};
const print = { id: 'print', label: 'Print', icon: PrinterIcon, onPress: go };
const remove = { id: 'delete', label: 'Delete', icon: TrashIcon, tone: 'critical', onPress: go } as const;

const meta = {
  id: 'swipe-actions',
  title: 'Bileşenler/Eylem/SwipeActions',
  component: SwipeActions,
  args: { children: <ListItem title="Deniz" description="12 words this week" onPress={go} />, actions: [print, remove], menuLabel: 'Actions for Deniz' },
} satisfies Meta<typeof SwipeActions>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Satırı sola kaydır ya da üç noktaya bas. */
export const Default: Story = {};
export const OneAction: Story = { args: { actions: [print] } };
/** Kartın içindeki listede satır kartın kenarında kesilir, dışına taşmaz. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" align="stretch">
      <Text strong>Reports</Text>
      <Card>
        <List label="Reports" divided>
          {['Deniz', 'Ada', 'Can'].map((name) => (
            <SwipeActions key={name} menuLabel={`Actions for ${name}`} actions={[print, remove]}>
              <ListItem title={name} description="Week 8" onPress={go} />
            </SwipeActions>
          ))}
        </List>
      </Card>
      <SwipeActions
        menuLabel="İşlemler: Deniz’in okuma raporu"
        actions={[
          { id: 'rename', label: 'Yeniden adlandır', icon: EditIcon, onPress: go },
          { id: 'delete', label: 'Sil', icon: TrashIcon, tone: 'critical', onPress: go },
        ]}
      >
        <ListItem title="Deniz’in bu haftaki okuma ve dinleme raporu" description="Üç şehir, on iki kelime" />
      </SwipeActions>
    </Stack>
  ),
};
