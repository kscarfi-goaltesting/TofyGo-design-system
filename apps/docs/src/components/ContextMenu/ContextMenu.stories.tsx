import type { MenuEntry } from '@tofygo/core';
import { ClassIcon, EditIcon, SendIcon, TrashIcon } from '@tofygo/icons';
import { Card, ContextMenu, List, ListItem, Stack, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const onPress = () => {};
const items: MenuEntry[] = [
  { id: 'rename', label: 'Rename', icon: EditIcon, onPress },
  { id: 'send', label: 'Send report', icon: SendIcon, onPress },
  { id: 'delete', label: 'Delete class', icon: TrashIcon, tone: 'critical', onPress },
];

const meta = {
  id: 'context-menu',
  title: 'Bileşenler/Açılır katman/ContextMenu',
  component: ContextMenu,
  args: { label: 'More for Class 4B', items, children: <ListItem title="Class 4B" description="24 children" icon={ClassIcon} onPress={onPress} /> },
  parameters: { audience: 'adult' },
} satisfies Meta<typeof ContextMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Satıra sağ tıkla ya da uzun bas. Üç nokta da aynı menüyü açar. */
export const Default: Story = {};

/** Satırda ve kartta. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      <Card>
        <List label="Classes" divided>
          {['Class 4A', 'Class 4B'].map((name) => (
            <ContextMenu key={name} label={`More for ${name}`} items={items}>
              <ListItem title={name} description="24 children" icon={ClassIcon} onPress={onPress} />
            </ContextMenu>
          ))}
        </List>
      </Card>
      <ContextMenu label="More for this note" items={items} size="sm">
        <Card>
          <Text strong>Trip to the museum</Text>
          <Text tone="soft">Bring a hat and some water.</Text>
        </Card>
      </ContextMenu>
    </Stack>
  ),
};
