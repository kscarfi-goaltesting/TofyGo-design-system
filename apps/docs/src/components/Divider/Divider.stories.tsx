import { Card, Divider, Grid, Heading, Stack, Surface, Text } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'divider',
  title: 'Bileşenler/Yazı ve düzen/Divider',
  component: Divider,
} satisfies Meta<typeof Divider>;
export default meta;
type Story = StoryObj<typeof meta>;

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
        <Fact name="City" value="Cairo" />
        <Divider {...args} />
        <Fact name="Pages" value="12" />
      </Stack>
    </Card>
  ),
};

const Book = ({ name, about, city, pages }: { name: string; about: string; city: string; pages: string }) => (
  <Stack gap="md">
    <Stack gap="xs">
      <Heading level={3}>{name}</Heading>
      <Text>{about}</Text>
    </Stack>
    <Divider />
    <Stack direction="horizontal" gap="md">
      <Fact name="City" value={city} />
      <Divider orientation="vertical" />
      <Fact name="Pages" value={pages} />
    </Stack>
  </Stack>
);

/** İki yön, kartta ve koyu yüzeyde. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="lg" maxColumns={2}>
      <Card>
        <Book name="The night bus" about="A bus takes a new road home." city="Cairo" pages="12" />
      </Card>
      <Surface tone="finale" rounded padding="md">
        <Book name="The morning ferry" about="A ferry meets the sun at sea." city="Istanbul" pages="16" />
      </Surface>
    </Grid>
  ),
};
