import { useState } from 'react';
import { listItemSizes } from '@tofygo/core';
import { BellIcon, FlashcardsIcon, GlobeIcon, HelpIcon, ListenIcon, MemoryGameIcon, MyJourneyIcon, PassportIcon, SpellSprintIcon, UsersIcon } from '@tofygo/icons';
import { Card, Heading, List, ListItem, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const go = () => {};

const meta = {
  id: 'list-item',
  title: 'Bileşenler/Veri ve içerik/ListItem',
  component: ListItem,
  args: { title: 'Memory Game', icon: MemoryGameIcon, onPress: go },
  render: (args) => (
    <List>
      <ListItem {...args} />
    </List>
  ),
} satisfies Meta<typeof ListItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Açıklama varsa satır uzar. */
export const WithDescription: Story = { args: { description: 'Find the pairs.' } };
/** Ayarlar: sonda şu anki değer, aralarda süs çizgisi. */
export const Settings: Story = {
  parameters: { audience: 'adult' },
  render: () => (
    <Card>
      <List label="Settings" divided>
        <ListItem title="Language" icon={GlobeIcon} trailing="English" onPress={go} />
        <ListItem title="Reminders" icon={BellIcon} trailing="Off" onPress={go} />
        <ListItem title="Help" icon={HelpIcon} onPress={go} />
      </List>
    </Card>
  ),
};
/** Listeden biri seçilir. */
export const Selectable: Story = {
  render: function Selectable() {
    const [game, setGame] = useState('memory');
    return (
      <Card>
        <List label="Games">
          <ListItem title="Memory Game" description="Find the pairs." icon={MemoryGameIcon} selected={game === 'memory'} onPress={() => setGame('memory')} />
          <ListItem title="Flashcards" description="Turn the card. Say the word." icon={FlashcardsIcon} selected={game === 'cards'} onPress={() => setGame('cards')} />
          <ListItem title="Spell Sprint" description="Build the word." icon={SpellSprintIcon} selected={game === 'sprint'} onPress={() => setGame('sprint')} />
        </List>
      </Card>
    );
  },
};
export const Disabled: Story = { args: { disabled: true, description: 'Opens after your first stamp.' } };
/** Yalnızca okunan satır: basılmaz, oku yoktur. */
export const Information: Story = {
  render: () => (
    <Card>
      <List label="Class 4B">
        <ListItem title="Students" icon={UsersIcon} trailing={12} />
        <ListItem title="Listening tasks" icon={ListenIcon} trailing={6} />
      </List>
    </Card>
  ),
};

/** Bütün boylar ve durumlar. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" horizontalFrom="lg">
      <Stack grow>
        <Card>
          <Stack gap="sm">
            <Heading level={2}>My things</Heading>
            <List label="My things">
              <ListItem title="My Passport" description="See your stamps." icon={PassportIcon} onPress={go} />
              <ListItem title="My Journey" description="See where you went." icon={MyJourneyIcon} onPress={go} />
              <ListItem title="Memory Game" description="Find the pairs." icon={MemoryGameIcon} selected onPress={go} />
              <ListItem title="Spell Sprint" description="Opens after your first stamp." icon={SpellSprintIcon} disabled onPress={go} />
            </List>
          </Stack>
        </Card>
      </Stack>
      <Stack grow>
        <Card>
          <List label="Sizes" divided>
            {listItemSizes.map((size) => (
              <ListItem key={size} size={size} title={`Size ${size}`} icon={GlobeIcon} trailing="English" onPress={go} />
            ))}
            <ListItem title="No icon" onPress={go} />
            <ListItem title="Only information" icon={ListenIcon} trailing={6} />
            <ListItem title="A long title moves to the next line and pushes nothing away" description="The description does the same. The arrow stays in the middle." icon={HelpIcon} trailing="Sunday, 27 December" onPress={go} />
          </List>
        </Card>
      </Stack>
    </Stack>
  ),
};
