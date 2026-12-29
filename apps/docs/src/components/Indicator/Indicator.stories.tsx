import { useState } from 'react';
import { indicatorSizes, indicatorTones } from '@ds/core';
import { BellIcon, InboxIcon, MyJourneyIcon, PassportIcon } from '@ds/icons';
import { Button, Card, Heading, Icon, IconButton, Indicator, Stack, Text } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'indicator',
  title: 'Bileşenler/Yazı ve düzen/Indicator',
  component: Indicator,
  args: { label: 'New stamp', children: <IconButton icon={PassportIcon} label="Passport" variant="secondary" /> },
  parameters: { center: true },
} satisfies Meta<typeof Indicator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OnIcon: Story = { args: { size: 'sm', children: <Icon icon={MyJourneyIcon} size="md" /> } };
/** Yalnızca yetişkin ekranında. 9'dan fazlası "9+" yazılır. */
export const Count: Story = {
  render: () => (
    <Stack direction="horizontal" gap="lg">
      <Indicator label="New messages" count={3} size="sm">
        <IconButton icon={InboxIcon} label="Inbox" variant="secondary" />
      </Indicator>
      <Indicator label="New messages" count={12}>
        <IconButton icon={InboxIcon} label="Inbox" variant="secondary" />
      </Indicator>
    </Stack>
  ),
  parameters: { audience: 'adult' },
};
/** Bir parçanın köşesinde değil, yazının başında. */
export const Alone: Story = {
  render: () => (
    <Stack direction="horizontal" gap="xs">
      <Indicator label="New" size="sm" />
      <Text>Lisbon</Text>
    </Stack>
  ),
};
/** Rengi neyin yeni olduğunu söyler: doğru, henüz değil, ödül. Kırmızı yalnızca yetişkin ekranındadır. */
export const Tones: Story = {
  render: () => (
    <Stack direction="horizontal" gap="md" wrap>
      {indicatorTones.map((tone) => (
        <Indicator key={tone} tone={tone} label={`New, ${tone}`}>
          <IconButton icon={InboxIcon} label={`Inbox, ${tone}`} variant="secondary" />
        </Indicator>
      ))}
    </Stack>
  ),
  parameters: { audience: 'adult' },
};
/** Yeni bir şey yok: nokta gider, yeri kalır. */
export const Hidden: Story = { args: { visible: false } };

/** Yeni sayı oturur. Hepsi okununca rozet küçülüp gider. */
export const Counting: Story = {
  render: function Render() {
    const [count, setCount] = useState(2);
    return (
      <Stack>
        <Stack direction="horizontal">
          <Indicator label="New messages" count={count}>
            <IconButton icon={InboxIcon} label="Inbox" variant="secondary" />
          </Indicator>
        </Stack>
        <Stack direction="horizontal" gap="xs" wrap>
          <Button size="md" variant="secondary" onPress={() => setCount(count + 1)}>
            New message
          </Button>
          <Button size="md" variant="secondary" onPress={() => setCount(0)}>
            Read all
          </Button>
        </Stack>
      </Stack>
    );
  },
  parameters: { audience: 'adult' },
};

/** Bütün boylar, yerler ve renkler. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      {indicatorSizes.map((size) => (
        <Stack key={size} direction="horizontal" gap="md" wrap>
          <Indicator label="New stamp" size={size}>
            <IconButton icon={PassportIcon} label="Passport" variant="secondary" />
          </Indicator>
          <Indicator label="New stamp" size={size}>
            <IconButton icon={PassportIcon} label="Passport" variant="primary" shape="pill" />
          </Indicator>
          <Indicator label="New city" size={size}>
            <Icon icon={MyJourneyIcon} size="lg" />
          </Indicator>
          <Indicator label="New message" size={size}>
            <Icon icon={BellIcon} size="md" />
          </Indicator>
          <Indicator label="New message" size={size} visible={false}>
            <Icon icon={BellIcon} size="md" />
          </Indicator>
        </Stack>
      ))}
      <Stack direction="horizontal" gap="md" wrap>
        {indicatorTones
          .filter((tone) => tone !== 'danger')
          .map((tone) => (
            <Indicator key={tone} tone={tone} label={`New, ${tone}`}>
              <IconButton icon={InboxIcon} label={`Inbox, ${tone}`} variant="secondary" />
            </Indicator>
          ))}
      </Stack>
      {/* Büyük yazıda rozet köşeden taşar: kartın iç boşluğu satırın ucundakine yer bırakır. */}
      <AdultOnly>
        <Card>
          <Stack direction="horizontal" gap="md" wrap>
            {indicatorTones.map((tone) => (
              <Indicator key={tone} tone={tone} count={3} label={`New messages, ${tone}`}>
                <IconButton icon={InboxIcon} label={`Inbox, ${tone}`} variant="secondary" />
              </Indicator>
            ))}
          </Stack>
        </Card>
      </AdultOnly>
      <Card>
        <Stack gap="sm">
          <Heading level={3}>Cities</Heading>
          <Stack direction="horizontal" gap="xs">
            <Indicator label="New" size="sm" />
            <Text>Lisbon</Text>
          </Stack>
          <Stack direction="horizontal" gap="xs">
            <Indicator label="New" size="sm" visible={false} />
            <Text>Istanbul</Text>
          </Stack>
        </Stack>
      </Card>
    </Stack>
  ),
};
