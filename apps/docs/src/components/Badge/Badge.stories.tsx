import { badgeTones } from '@tofygo/core';
import { BookIcon, CheckCircleIcon, InfoIcon, ListeningIcon, NotYetIcon, ReadingIcon, StarIcon, TrashIcon, WifiOffIcon } from '@tofygo/icons';
import { Badge, Card, Heading, Stack, Surface, Text } from '@tofygo/ui';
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
export const Critical: Story = { args: { tone: 'critical', icon: TrashIcon, children: 'Deleted' }, parameters: { audience: 'adult' } };
/** Renkli yüzeyde etiket yüzeyin temasını alır. */
export const OnSurface: Story = {
  render: () => (
    <Surface tone="passport" rounded>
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

/** Bütün görünümler ve boylar. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      {(['subtle', 'strong'] as const).map((emphasis) => (
        <Stack key={emphasis} direction="horizontal" gap="xs" wrap>
          {badgeTones.map((tone) => (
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
