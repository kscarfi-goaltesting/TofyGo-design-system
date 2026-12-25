import { Grid, Label, Stack, TextField } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import type { Meta, StoryObj } from '../../story.ts';
import { BadgeField } from './BadgeField.tsx';

const meta = {
  id: 'label',
  title: 'Bileşenler/Form/Label',
  component: Label,
  args: { children: 'Class badge' },
} satisfies Meta<typeof Label>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Boş bırakılabilen alan. Zorunlu alana yıldız konmaz. */
export const Optional: Story = { args: { optional: true } };
/** Rozet seçici sistemde yoktur, uygulama kurar. Kökü adını `aria-labelledby` ile gösterir. */
export const OwnControl: Story = { render: () => <BadgeField label="Class badge" hint="It stands next to the class name." /> };
/** Uzun ad alt satıra iner, söz adın ardından gelir. */
export const LongName: Story = { args: { children: 'The badge parents and teachers see next to the class name', optional: true } };

/** Kendi kurulan alan hazır alanın üstünde: ad, açıklama ve sonuç ikisinde de aynı yazıdır, aynı yerde durur. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="lg" gap="lg">
      <BadgeField label="Class badge" hint="It stands next to the class name." />
      <TextField label="Class name" description="Everyone in the class sees it." defaultValue="Blue Whales" />
      <BadgeField label="Second badge" optional />
      <TextField label="Room" optional />
      <AdultOnly>
        <Stack gap="lg" align="stretch">
          <BadgeField label="Class badge" hint="It stands next to the class name." badge={null} status="danger" message="Pick one badge." />
          <TextField label="Class name" description="Everyone in the class sees it." status="danger" message="Write the name the class uses." />
        </Stack>
      </AdultOnly>
    </Grid>
  ),
};
