import { useState } from 'react';
import { Button, Card, FoldCard, Grid, Heading, Stack, Text, Textarea, TextField, type FoldCardProps } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

type LiveProps = Omit<FoldCardProps, 'children' | 'onOpenChange' | 'below'>;

/** Kaydedince katlanan, "Change" ile açılan kart. Altındaki kart her hâlde başka bir işi gösterir. */
function Live({ open: start, ...props }: LiveProps) {
  const [open, setOpen] = useState(start);
  return (
    <FoldCard
      {...props}
      open={open}
      onOpenChange={setOpen}
      below={
        !open && (
          <Card>
            <Stack gap="xs">
              <Heading level={3}>Send it to families</Heading>
              <Text>They read it on Friday.</Text>
            </Stack>
          </Card>
        )
      }
    >
      <Stack align="stretch">
        <TextField label="Title" defaultValue="The school trip" />
        <Textarea label="Note" optional defaultValue="Bring a hat and some water." />
        <Stack direction="horizontal">
          <Button onPress={() => setOpen(false)}>Save the note</Button>
        </Stack>
      </Stack>
    </FoldCard>
  );
}

const meta = {
  id: 'fold-card',
  title: 'Bileşenler/Veri ve içerik/FoldCard',
  component: FoldCard,
  args: { label: 'Note for families', summary: ['The school trip', 'Friday'], open: false, onOpenChange: () => {}, children: <TextField label="Title" defaultValue="The school trip" /> },
  parameters: { audience: 'adult' },
  render: ({ children: _children, onOpenChange: _onOpenChange, below: _below, ...args }) => <Live {...args} />,
} satisfies Meta<typeof FoldCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Katlı hâli: özet, "Change" ve sıradaki iş. */
export const Default: Story = {};
/** Kart doldurulurken açıktır. Kaydedince satıra katlanır. */
export const Open: Story = { args: { open: true } };
/** Dar kapta özetin sözleri alt alta iner. */
export const LongSummary: Story = { args: { summary: ['The school trip to the science museum', 'Friday, October 23', 'Class 4B'] } };

/** Açık ve katlı hâli. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      <Live label="Note for families" summary={['The school trip', 'Friday']} open />
      <Live label="Note for class 4B" summary={['The school trip', 'Friday']} open={false} />
    </Grid>
  ),
};
