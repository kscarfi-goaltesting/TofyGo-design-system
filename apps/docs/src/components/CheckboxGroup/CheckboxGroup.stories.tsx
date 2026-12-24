import { checkboxSizes } from '@tofygo/core';
import { CameraIcon, LikeIcon, MapPointIcon, MusicIcon } from '@tofygo/icons';
import { Card, CheckboxGroup, Grid, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const likes = [
  { value: 'music', label: 'Songs', icon: MusicIcon },
  { value: 'photos', label: 'Photos', icon: CameraIcon },
  { value: 'maps', label: 'Maps', icon: MapPointIcon },
  { value: 'games', label: 'Games', icon: LikeIcon },
];
const reports = [
  { value: 'week', label: 'Weekly report', description: 'One short email every Sunday.' },
  { value: 'city', label: 'A new city', description: 'When Deniz gets a stamp.' },
  { value: 'news', label: 'TofyGo news' },
];

const meta = {
  id: 'checkbox-group',
  title: 'Bileşenler/Form/CheckboxGroup',
  component: CheckboxGroup,
  args: { label: 'What do you like?', options: likes, defaultValue: ['music'] },
  parameters: { center: true },
} satisfies Meta<typeof CheckboxGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Horizontal: Story = { args: { orientation: 'horizontal' } };
export const NotYet: Story = { args: { label: 'Send me', options: reports, defaultValue: [], status: 'not-yet', message: 'Pick at least one.' }, parameters: { audience: 'adult' } };
/** Boylar, yatay dizi, sonuçlar, salt okunur ve kapalı hâller. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      <Grid itemWidth="md" gap="lg">
        {checkboxSizes.map((size) => (
          <CheckboxGroup key={size} label={`Size ${size}`} size={size} options={likes.slice(0, 3)} defaultValue={['music']} />
        ))}
        <Card>
          <CheckboxGroup label="Send me" description="You can change this later." options={reports} defaultValue={['week', 'city']} />
        </Card>
        <CheckboxGroup label="Not yet" options={likes.slice(0, 3)} status="not-yet" message="Pick one more." defaultValue={['maps']} />
        <CheckboxGroup label="Correct" options={likes.slice(0, 3)} status="correct" message="Good choice." defaultValue={['maps', 'photos']} />
        <CheckboxGroup label="Read only" readOnly options={likes.slice(0, 3)} defaultValue={['maps']} />
        <CheckboxGroup label="Disabled" disabled options={likes.slice(0, 3)} defaultValue={['maps']} />
      </Grid>
      <CheckboxGroup label="Side by side" orientation="horizontal" options={likes.slice(0, 3).map(({ value, label }) => ({ value, label }))} defaultValue={['maps']} />
    </Stack>
  ),
};
