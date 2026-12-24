import type { ReactNode } from 'react';
import { ListeningIcon, ReadingIcon, type IconData } from '@tofygo/icons';
import { Card, Divider, Heading, Icon, Stack, Surface, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'divider',
  title: 'Bileşenler/Yazı ve düzen/Divider',
  component: Divider,
} satisfies Meta<typeof Divider>;
export default meta;
type Story = StoryObj<typeof meta>;

const Row = ({ icon, children }: { icon: IconData; children: ReactNode }) => (
  <Stack direction="horizontal" gap="xs">
    <Icon icon={icon} tone="primary" />
    <Text>{children}</Text>
  </Stack>
);
const Fact = ({ name, value }: { name: string; value: string }) => (
  <Stack gap="none">
    <Text size="helper" tone="soft">
      {name}
    </Text>
    <Text strong>{value}</Text>
  </Stack>
);

export const Default: Story = {
  render: (args) => (
    <Card>
      <Stack gap="sm">
        <Text>Get off at the second stop.</Text>
        <Divider {...args} />
        <Text>Then read the street sign.</Text>
      </Stack>
    </Card>
  ),
};

/** Yan yana iki bilgi. Çizgi dizinin yüksekliğini alır. */
export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => (
    <Card>
      <Stack direction="horizontal" gap="md">
        <Fact name="City" value="Istanbul" />
        <Divider {...args} />
        <Fact name="Pages" value="12" />
      </Stack>
    </Card>
  ),
};

/** İki yön, kartta ve koyu yüzeyde. */
export const Overview: Story = {
  render: () => (
    <Stack gap="sm" horizontalFrom="md">
      <Stack gap="sm" grow>
        <Card>
          <Stack gap="md">
            <Stack gap="xs">
              <Heading level={3}>The night bus</Heading>
              <Text>A bus takes a new road home.</Text>
            </Stack>
            <Divider />
            <Stack direction="horizontal" gap="md">
              <Fact name="City" value="Istanbul" />
              <Divider orientation="vertical" />
              <Fact name="Pages" value="12" />
            </Stack>
          </Stack>
        </Card>
      </Stack>
      <Stack gap="sm" grow>
        <Surface tone="night" rounded>
          <Stack gap="md">
            <Row icon={ReadingIcon}>Read the first page.</Row>
            <Divider />
            <Row icon={ListeningIcon}>Listen to the last page.</Row>
          </Stack>
        </Surface>
      </Stack>
    </Stack>
  ),
};
