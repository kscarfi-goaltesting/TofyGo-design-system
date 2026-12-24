import { useState } from 'react';
import { FlashcardsIcon, MemoryGameIcon, SpellSprintIcon } from '@tofygo/icons';
import { Card, Heading, Icon, Stack, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'card',
  title: 'Bileşenler/Yazı ve düzen/Card',
  component: Card,
  args: {
    children: (
      <Stack gap="xs">
        <Icon icon={FlashcardsIcon} size="lg" />
        <Heading level={3}>Flashcards</Heading>
        <Text>Turn the card. Say the word.</Text>
      </Stack>
    ),
  },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Compact: Story = { args: { size: 'md' } };
export const Pressable: Story = { args: { onPress: () => {} } };
export const Disabled: Story = { args: { onPress: () => {}, disabled: true } };

const games = [
  { id: 'cards', name: 'Flashcards', icon: FlashcardsIcon },
  { id: 'memory', name: 'Memory Game', icon: MemoryGameIcon },
  { id: 'spell', name: 'Spell Sprint', icon: SpellSprintIcon },
];
export const Selectable: Story = {
  render: function Render() {
    const [picked, setPicked] = useState('memory');
    return (
      <Stack gap="xs">
        {games.map(({ id, name, icon }) => (
          <Card key={id} size="md" selected={picked === id} onPress={() => setPicked(id)}>
            <Stack direction="horizontal" gap="sm">
              <Icon icon={icon} size="md" />
              <Text strong>{name}</Text>
            </Stack>
          </Card>
        ))}
      </Stack>
    );
  },
};

export const Overview: Story = {
  render: (args) => (
    <Stack gap="sm" horizontalFrom="md">
      <Stack gap="sm" grow>
        <Card>{args.children}</Card>
        <Card size="md">{args.children}</Card>
      </Stack>
      <Stack gap="sm" grow>
        <Card onPress={() => {}}>{args.children}</Card>
        <Card selected onPress={() => {}}>
          {args.children}
        </Card>
        <Card disabled onPress={() => {}}>
          {args.children}
        </Card>
      </Stack>
    </Stack>
  ),
};
