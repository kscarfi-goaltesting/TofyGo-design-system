import { Button, FieldMessage, Grid, HintText, Label, Stack, TextField } from '@ds/ui';
import { useId, useState } from 'react';
import { AdultOnly, ChildOnly } from '../../adult-only.tsx';
import type { Meta, StoryObj } from '../../story.ts';
import { BadgeField } from '../Label/BadgeField.tsx';
import { BadgePicker } from '../Label/BadgePicker.tsx';

const meta = {
  id: 'field-message',
  title: 'Bileşenler/Form/FieldMessage',
  component: FieldMessage,
  args: { children: 'No other class has this badge.', status: 'correct' },
} satisfies Meta<typeof FieldMessage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Seçilen rozet uygundur: sonuç kontrolün altındadır. */
export const Correct: Story = { render: () => <BadgeField label="Class badge" status="correct" message="No other class has this badge." /> };
/** Çocuğun alanı: sarı ikon ve ne yapacağını söyleyen kısa cümle. */
export const NotYet: Story = { render: () => <BadgeField label="Your badge" badge={null} status="not-yet" message="Not yet. Pick one badge first." />, parameters: { audience: 'child' } };
/** Yetişkinin alanı: kırmızı ikon, kırmızı yazı ve ne yapılacağı. */
export const Danger: Story = { render: () => <BadgeField label="Class badge" hint="It stands next to the class name." badge={null} status="danger" message="Pick one badge." />, parameters: { audience: 'adult' } };

/** Boş kaydedilince cümle kontrolün altından iner. Rozet seçilince yerini hemen boşaltır, geldiği yoldan döner. */
export const Checking: Story = {
  render: function Render() {
    const id = useId();
    const [badge, setBadge] = useState<string | null>(null);
    const [asked, setAsked] = useState(false);
    return (
      <Stack align="stretch">
        <Stack gap="xs" align="stretch">
          <Label id={`${id}-label`}>Class badge</Label>
          <HintText id={`${id}-hint`}>It stands next to the class name.</HintText>
          <BadgePicker aria-labelledby={`${id}-label`} aria-describedby={`${id}-hint ${id}-message`} value={badge} onChange={setBadge} />
          <FieldMessage id={`${id}-message`} status="danger">
            {asked && badge === null ? 'Pick one badge.' : undefined}
          </FieldMessage>
        </Stack>
        <Button onPress={() => setAsked(true)}>Save</Button>
      </Stack>
    );
  },
  parameters: { audience: 'adult' },
};

/** Kendi kurulan alan ile hazır alan alt alta: sonuçları aynı ikonla, aynı yerde durur. Yetişkinde kırmızı, çocukta sarıdır. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="lg" gap="xl">
      <BadgeField label="Class badge" hint="It stands next to the class name." status="correct" message="No other class has this badge." />
      <AdultOnly>
        <Stack gap="lg" align="stretch">
          <BadgeField label="Class badge" hint="It stands next to the class name." badge={null} status="danger" message="Pick one badge." />
          <TextField label="Class name" status="danger" message="Write the name the class uses." />
        </Stack>
      </AdultOnly>
      <ChildOnly>
        <BadgeField label="Your badge" badge={null} status="not-yet" message="Not yet. Pick one badge first." />
      </ChildOnly>
      <BadgeField label="Second badge" optional message="Two classes can share a second badge." />
    </Grid>
  ),
};
