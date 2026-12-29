import { useState } from 'react';
import { GamepadIcon } from '@ds/icons';
import { Button, Card, Heading, OfflineState, Stack, Text } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'offline-state',
  title: 'Bileşenler/Durum/OfflineState',
  component: OfflineState,
  args: { size: 'full', description: 'Your stamps are still here.', onRetry: () => {} },
  parameters: { bleed: true },
} satisfies Meta<typeof OfflineState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** İnternet var ama sayfa açılmadı: boş bir bank, pasaportun kâğıdı ve damgaların durduğu. */
export const NotLoaded: Story = { args: { reason: 'not-loaded', description: undefined } };
/** Butona bas: buton bekler, yazısı değişir, ekran yerinden oynamaz. */
export const Trying: Story = {
  render: function Render(args) {
    const [retrying, setRetrying] = useState(false);
    const retry = () => {
      setRetrying(true);
      setTimeout(() => setRetrying(false), 2500);
    };
    return <OfflineState {...args} retrying={retrying} onRetry={retry} />;
  },
};
export const Retrying: Story = { args: { retrying: true } };
/** Kartın içinde ve yetişkin ekranında. */
export const InCard: Story = {
  args: { size: 'md', description: 'The last report is still here.' },
  parameters: { audience: 'adult', bleed: false },
  render: (args) => (
    <Card>
      <OfflineState {...args} />
    </Card>
  ),
};

/** Gelmeyenin adı belli: başlık onu söyler, ikon o işi gösterir. */
export const AnotherReason: Story = {
  args: { size: 'md', title: 'This game did not open.', description: 'Your words are still here.', icon: GamepadIcon },
  parameters: { bleed: false },
};

/** Bağlantı dönünce içerik, hâlin yerinde belirir. */
export const Returning: Story = {
  args: { size: 'md', title: undefined, description: 'The last report is still here.' },
  parameters: { bleed: false },
  render: function Render(args) {
    const [offline, setOffline] = useState(true);
    const [retrying, setRetrying] = useState(false);
    const retry = () => {
      setRetrying(true);
      setTimeout(() => {
        setRetrying(false);
        setOffline(false);
      }, 1500);
    };
    return offline ? (
      <OfflineState {...args} retrying={retrying} onRetry={retry} />
    ) : (
      <Card>
        <Stack>
          <Heading level={3}>Weekly report</Heading>
          <Text>Deniz learned 12 words this week.</Text>
          <Button variant="secondary" onPress={() => setOffline(true)}>
            Go offline
          </Button>
        </Stack>
      </Card>
    );
  },
};

/** İki boy, duran ve denenen hâl. */
export const Overview: Story = {
  parameters: { bleed: false },
  render: () => (
    <Stack gap="md" align="stretch">
      <OfflineState size="full" description="Your stamps are still here." onRetry={() => {}} />
      <Card>
        <OfflineState onRetry={() => {}} />
      </Card>
      <Card>
        <OfflineState retrying onRetry={() => {}} />
      </Card>
    </Stack>
  ),
};
