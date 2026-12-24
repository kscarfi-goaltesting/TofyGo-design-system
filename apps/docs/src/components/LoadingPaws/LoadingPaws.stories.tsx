import { Button, Card, LoadingPaws, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'loading-paws',
  title: 'Bileşenler/Durum/LoadingPaws',
  component: LoadingPaws,
  args: {},
  parameters: { center: true, bleed: true },
} satisfies Meta<typeof LoadingPaws>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Gerçek saatle: ilk saniye boştur, sonra parmaklar, sekizinci saniyede yardım gelir. */
export const Default: Story = {};
/** Birinci saniyeden sonraki hâli. */
export const Loading: Story = { args: { phase: 'loading' } };
/** Sekizinci saniyeden sonraki hâli: ne yapılabileceği yazar. Parmaklar yerinden oynamaz. */
export const Long: Story = { args: { phase: 'long', action: <Button variant="quiet">Go back</Button> } };
/** Yetişkin ekranında kartın içinde. */
export const InCard: Story = {
  args: { size: 'md', title: 'Making the report…', longMessage: 'Still working. The report will be here when you come back.', phase: 'long' },
  parameters: { audience: 'adult', bleed: false },
  render: (args) => (
    <Card>
      <LoadingPaws {...args} />
    </Card>
  ),
};

/** İki boy ve iki an. */
export const Overview: Story = {
  parameters: { bleed: false },
  render: () => (
    <Stack gap="md" align="stretch">
      <LoadingPaws phase="loading" />
      <LoadingPaws phase="long" action={<Button variant="quiet">Go back</Button>} />
      <Card>
        <LoadingPaws size="md" phase="loading" />
      </Card>
    </Stack>
  ),
};
