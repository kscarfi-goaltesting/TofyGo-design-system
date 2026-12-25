import { ChartIcon, PassportIcon } from '@ds/icons';
import { Button, Card, EmptyState, Grid, Stack, Surface } from '@ds/ui';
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
export const WithCharacter: Story = { args: { icon: undefined, character: 'empty', size: 'lg' } };
/** Boş kelime defteri: Tofy bir kez bakar ve durur. */
export const PeekIn: Story = { args: { title: 'No words here yet', icon: undefined, character: 'peek-in', action: <Button>Play a game</Button> } };
/** Kartın içinde ve bütün ekranda. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md" align="stretch">
      <Surface tone="record" emblem="bottom-right" rounded>
        <EmptyState size="lg" character="empty" title="No stamps yet. Where first?" action={<Button>Pick a city</Button>} />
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
