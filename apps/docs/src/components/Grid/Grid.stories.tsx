import { Card, Grid, Image, Stack, Text } from '@tofygo/ui';
import { words } from '../../media/index.ts';
import type { Meta, StoryObj } from '../../story.ts';

const list = (['apple', 'umbrella', 'suitcase', 'camera', 'key', 'map', 'bread', 'clock'] as const).map((name) => ({ name, source: words[name] }));
const cards = (count: number) =>
  list.slice(0, count).map(({ name, source }) => (
    <Card key={name} size="md">
      <Stack gap="xs">
        <Image source={source} alt="" ratio="1:1" fit="contain" />
        <Text size="label" align="center">
          {name}
        </Text>
      </Stack>
    </Card>
  ));

const meta = {
  id: 'grid',
  title: 'Bileşenler/Yazı ve düzen/Grid',
  component: Grid,
  args: { children: cards(6), itemWidth: 'xs' },
} satisfies Meta<typeof Grid>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Geniş ekranda da en çok üç sütun. */
export const MaxColumns: Story = { args: { maxColumns: 3 } };
export const WideItems: Story = {
  args: {
    itemWidth: 'lg',
    children: ['Reading', 'Listening', 'Speaking'].map((skill) => (
      <Card key={skill}>
        <Stack gap="xs">
          <Text strong>{skill}</Text>
          <Text tone="soft">Two short tasks, about ten minutes.</Text>
        </Stack>
      </Card>
    )),
  },
};

/** Dört parça genişliği. Sütun sayısını kabın genişliği belirler. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      {(['xs', 'sm', 'md', 'lg'] as const).map((width) => (
        <Stack key={width} gap="xs">
          <Text size="helper" tone="soft">
            {`itemWidth="${width}"`}
          </Text>
          <Grid itemWidth={width}>
            {['One', 'Two', 'Three', 'Four'].map((text) => (
              <Card key={text} size="md">
                <Text>{text}</Text>
              </Card>
            ))}
          </Grid>
        </Stack>
      ))}
    </Stack>
  ),
};
