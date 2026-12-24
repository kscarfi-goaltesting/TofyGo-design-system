import { Card, Collapsible, Grid, Heading, Stack, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const story = 'The train left at nine. Deniz had a small suitcase, a ticket and a map. It was a long way to Istanbul.';

const meta = {
  id: 'collapsible',
  title: 'Bileşenler/Veri ve içerik/Collapsible',
  component: Collapsible,
  args: { label: 'Show the text', openLabel: 'Hide the text', children: story },
} satisfies Meta<typeof Collapsible>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
/** Yazı değişmezse açık olduğunu ok ve ekran okuyucu söyler. */
export const SameLabel: Story = { args: { label: 'How we count days', openLabel: undefined, children: 'A day counts when one task is done.' }, parameters: { audience: 'adult' } };
export const InCard: Story = {
  render: (args) => (
    <Card>
      <Stack gap="xs">
        <Heading level={3}>A long way home</Heading>
        <Text>Listen first. Then read along.</Text>
        <Collapsible {...args} />
      </Stack>
    </Card>
  ),
};

/** Kapalı ve açık hâli. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      <Collapsible label="Show the text" openLabel="Hide the text">
        {story}
      </Collapsible>
      <Collapsible label="Show the text" openLabel="Hide the text" defaultOpen>
        {story}
      </Collapsible>
    </Grid>
  ),
};
