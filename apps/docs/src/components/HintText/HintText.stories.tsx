import { HintText, Stack, TextField } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';
import { BadgeField } from '../Label/BadgeField.tsx';

const meta = {
  id: 'hint-text',
  title: 'Bileşenler/Form/HintText',
  component: HintText,
  args: { children: 'It stands next to the class name.' },
} satisfies Meta<typeof HintText>;
export default meta;
type Story = StoryObj<typeof meta>;

const long = 'It stands next to the class name on the report and in the app. You can change it at any time.';

export const Default: Story = {};
/** Rozet seçici sistemde yoktur, uygulama kurar. Kökü açıklamasını `aria-describedby` ile gösterir. */
export const OwnControl: Story = { render: () => <BadgeField label="Class badge" hint="It stands next to the class name." /> };
/** İki cümle de sığar: alt satıra iner, kesilmez. */
export const LongText: Story = { render: () => <BadgeField label="Class badge" hint={long} /> };

/** Kendi kurulan alan hazır alanın üstünde: açıklamaları aynı yazıdır, aynı yerde durur. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" align="stretch">
      <BadgeField label="Class badge" hint="It stands next to the class name." />
      <TextField label="Class name" description="Everyone in the class sees it." defaultValue="Blue Whales" />
      <BadgeField label="Class badge" hint={long} status="correct" message="No other class has this badge." />
    </Stack>
  ),
};
