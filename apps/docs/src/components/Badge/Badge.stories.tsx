import { useState } from 'react';
import { badgeTones } from '@ds/core';
import { BookIcon, CheckCircleIcon, InfoIcon, ListeningIcon, NotYetIcon, ReadingIcon, StarIcon, WarningIcon, WifiOffIcon } from '@ds/icons';
import { Badge, Button, Card, Heading, Stack, Surface, Text } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'badge',
  title: 'Bileşenler/Yazı ve düzen/Badge',
  component: Badge,
  args: { children: 'New' },
  parameters: { center: true },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithIcon: Story = { args: { tone: 'correct', icon: CheckCircleIcon, children: 'Done' } };
export const NotYet: Story = { args: { tone: 'not-yet', icon: NotYetIcon, children: 'Not yet' } };
export const Strong: Story = { args: { tone: 'primary', emphasis: 'strong', children: 'New' } };
export const Small: Story = { args: { size: 'sm', icon: BookIcon, children: '12 pages' } };
export const Danger: Story = { args: { tone: 'danger', icon: WarningIcon, children: 'Not sent' }, parameters: { audience: 'adult' } };
/** Renkli yüzeyde etiket yüzeyin temasını alır. */
export const OnSurface: Story = {
  render: () => (
    <Surface tone="brand" rounded>
      <Stack direction="horizontal" gap="xs" wrap>
        <Badge tone="correct" icon={CheckCircleIcon}>
          Done
        </Badge>
        <Badge>Reading</Badge>
        <Badge tone="inverse">New</Badge>
      </Stack>
    </Surface>
  ),
};

/** Yazı yerinde değişince yenisi oturur. */
export const Counting: Story = {
  render: function Render(args) {
    const [pages, setPages] = useState(12);
    return (
      <Stack direction="horizontal" align="center" wrap>
        <Badge {...args} icon={BookIcon}>{`${pages} pages`}</Badge>
        <Button size="md" variant="secondary" onPress={() => setPages(pages + 1)}>
          Read a page
        </Button>
      </Stack>
    );
  },
};

/** Bütün görünümler ve boylar. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      {(['subtle', 'strong'] as const).map((emphasis) => (
        <Stack key={emphasis} direction="horizontal" gap="xs" wrap>
          {badgeTones.filter((tone) => tone !== 'danger').map((tone) => (
            <Badge key={tone} tone={tone} emphasis={emphasis}>
              {tone}
            </Badge>
          ))}
        </Stack>
      ))}
      <Stack direction="horizontal" gap="xs" wrap>
        <Badge tone="correct" icon={CheckCircleIcon}>
          Done
        </Badge>
        <Badge tone="not-yet" icon={NotYetIcon}>
          Not yet
        </Badge>
        <Badge tone="info" icon={InfoIcon}>
          Example
        </Badge>
        <Badge tone="primary" icon={StarIcon}>
          New
        </Badge>
        <Badge icon={WifiOffIcon}>Offline</Badge>
      </Stack>
      <AdultOnly>
        <Stack direction="horizontal" gap="xs" wrap>
          <Badge tone="danger" icon={WarningIcon}>
            Not sent
          </Badge>
          <Badge tone="danger" emphasis="strong" icon={WarningIcon}>
            Not sent
          </Badge>
        </Stack>
      </AdultOnly>
      <Stack direction="horizontal" gap="xs" wrap>
        <Badge size="sm" tone="correct" icon={CheckCircleIcon}>
          Done
        </Badge>
        <Badge size="sm" tone="not-yet" icon={NotYetIcon}>
          Not yet
        </Badge>
        <Badge size="sm" icon={ListeningIcon}>
          Listening
        </Badge>
        <Badge size="sm" tone="primary" emphasis="strong">
          New
        </Badge>
      </Stack>
      <Card>
        <Stack gap="sm">
          <Stack direction="horizontal" justify="between" gap="sm">
            <Heading level={3}>At the ferry port</Heading>
            <Badge tone="correct" icon={CheckCircleIcon}>
              Done
            </Badge>
          </Stack>
          <Text>Read a short story about Istanbul.</Text>
          <Badge size="sm" icon={ReadingIcon}>
            Reading
          </Badge>
        </Stack>
      </Card>
      <Stack gap="xs">
        <Text tone="soft" size="helper">
          Long text wraps
        </Text>
        <Badge tone="not-yet" icon={NotYetIcon}>
          Öğretmenin bu kitabı yarın sınıfta seninle birlikte yeniden okuyacak
        </Badge>
      </Stack>
    </Stack>
  ),
};
