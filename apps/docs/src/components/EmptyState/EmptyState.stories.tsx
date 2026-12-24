import { ChartIcon, PassportIcon } from '@tofygo/icons';
import { Button, Card, EmptyState, Grid, Stack, Surface } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'empty-state',
  title: 'Bileşenler/Veri ve içerik/EmptyState',
  component: EmptyState,
  args: { title: 'No stamps yet. Where first?', icon: PassportIcon, action: <Button>Pick a city</Button> },
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Çocuğun boş ekranı: Tofy oturup bekler. */
export const WithTofy: Story = { args: { icon: undefined, tofy: 'waiting', size: 'lg' } };
/** Kartın içinde. Tofy bir kez bakar ve durur. */
export const PeekIn: Story = { args: { title: 'No words here yet', icon: undefined, tofy: 'peek-in', action: <Button>Play a game</Button> } };
/** Kartın içinde ve bütün ekranda. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md" align="stretch">
      <Surface tone="paper" paw="bottom-right" rounded>
        <EmptyState size="lg" tofy="waiting" title="No stamps yet. Where first?" action={<Button>Pick a city</Button>} />
      </Surface>
      <Grid itemWidth="md">
        <Card>
          <EmptyState title="Your words will be here" />
        </Card>
        <Card>
          <EmptyState
            icon={ChartIcon}
            title="The first report comes on Monday"
            description="Deniz started two days ago."
            action={
              <Button size="md" variant="secondary">
                See today
              </Button>
            }
          />
        </Card>
      </Grid>
    </Stack>
  ),
};
