import { useState } from 'react';
import { navigationBarSizes } from '@tofygo/core';
import { GamepadIcon, HomeIcon, MyJourneyIcon, PassportIcon, UserCircleIcon } from '@tofygo/icons';
import { Card, Heading, NavigationBar, Stack, Surface, Text, type NavigationBarProps } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const items = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'journey', label: 'Journey', icon: MyJourneyIcon },
  { id: 'games', label: 'Games', icon: GamepadIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon },
];
const turkish = [
  { id: 'home', label: 'Ana sayfa', icon: HomeIcon },
  { id: 'journey', label: 'Yolculuk', icon: MyJourneyIcon },
  { id: 'games', label: 'Oyunlar', icon: GamepadIcon },
  { id: 'passport', label: 'Pasaport', icon: PassportIcon },
  { id: 'me', label: 'Ben', icon: UserCircleIcon },
];

/** Dokununca gerçekten geçen menü. */
function Live({ value: first, ...props }: NavigationBarProps) {
  const [value, setValue] = useState(first);
  return <NavigationBar {...props} value={value} onChange={setValue} />;
}

const meta = {
  id: 'navigation-bar',
  title: 'Bileşenler/Gezinme/NavigationBar',
  component: NavigationBar,
  args: { items, value: 'home' },
  parameters: { bleed: true },
  render: (args) => <Live {...args} />,
} satisfies Meta<typeof NavigationBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Yeni bir şey olduğunu nokta gösterir, sözünü ekran okuyucu söyler. */
export const WithNotice: Story = { args: { items: items.map((item) => (item.id === 'passport' ? { ...item, notice: 'New stamp' } : item)) } };
/** Beş öğe ve uzun Türkçe kelimeler. */
export const FiveItems: Story = { args: { label: 'Ana menü', items: turkish, value: 'journey' } };
export const Adult: Story = { args: { value: 'journey' }, parameters: { bleed: true, audience: 'adult' } };
/** Ekranda: içeriğin altında, kenardan kenara. */
export const InScreen: Story = {
  render: (args) => (
    <Stack gap="none" align="stretch">
      <Surface tone="morning" paw="top-right">
        <Stack gap="lg">
          <Heading level={1}>Hi, Deniz!</Heading>
          <Card>
            <Stack gap="xs">
              <Heading level={2} size="card">
                Istanbul
              </Heading>
              <Text>Four words are waiting for you.</Text>
            </Stack>
          </Card>
        </Stack>
      </Surface>
      <Live {...args} />
    </Stack>
  ),
};

/** İki boy, bildirim noktası ve beş öğe. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" align="stretch">
      {navigationBarSizes.map((size) => (
        <Live key={size} label={`Main, ${size}`} size={size} items={items} value="journey" />
      ))}
      <Live label="With a notice" items={items.map((item) => (item.id === 'home' || item.id === 'passport' ? { ...item, notice: 'New stamp' } : item))} value="home" />
      <Live label="Ana menü" items={turkish} value="me" />
    </Stack>
  ),
};
