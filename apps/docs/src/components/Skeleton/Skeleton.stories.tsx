import { useEffect, useState } from 'react';
import { BookIcon } from '@ds/icons';
import { Button, Card, Grid, List, ListItem, Skeleton, Stack, Text } from '@ds/ui';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'skeleton',
  title: 'Bileşenler/Veri ve içerik/Skeleton',
  component: Skeleton,
  args: { label: 'Loading reports' },
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Rows: Story = { args: { kind: 'row', count: 3 } };
/** İçerik gelince hiçbir satır yerinden oynamaz. */
export const Arriving: Story = {
  render: function Arrives() {
    const [ready, setReady] = useState(false);
    useEffect(() => {
      if (ready) return;
      const timer = setTimeout(() => setReady(true), 1500);
      return () => clearTimeout(timer);
    }, [ready]);
    return (
      <Stack gap="sm" align="stretch">
        {ready ? (
          <List>
            <ListItem icon={BookIcon} title="The Night Train" description="Deniz read 3 pages." />
            <ListItem icon={BookIcon} title="A Cat in Istanbul" description="Deniz read 5 pages." />
          </List>
        ) : (
          <Skeleton kind="row" count={2} label="Loading books" />
        )}
        <Button size="md" variant="secondary" onPress={() => setReady(false)}>
          Load again
        </Button>
      </Stack>
    );
  },
};
/** Altı biçim. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      <Grid itemWidth="md">
        <Card>
          <Stack gap="sm">
            <Skeleton kind="image" />
            <Skeleton kind="heading" />
            <Skeleton label="Loading the story" />
            <Skeleton kind="button" />
          </Stack>
        </Card>
        <Card>
          <Stack gap="sm">
            <Stack direction="horizontal" gap="sm" align="center">
              <Skeleton kind="avatar" />
              <Stack grow>
                <Skeleton kind="heading" />
              </Stack>
            </Stack>
            <Skeleton kind="row" count={3} />
          </Stack>
        </Card>
      </Grid>
      <Text size="helper" tone="soft">
        The shapes stay in place. Nothing flashes.
      </Text>
    </Stack>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
