import { Button, Card, LoadingState, Stack } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'loading-state',
  title: 'Bileşenler/Durum/LoadingState',
  component: LoadingState,
  args: {},
  parameters: { center: true, bleed: true },
} satisfies Meta<typeof LoadingState>;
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
      <LoadingState {...args} />
    </Card>
  ),
};

/** İki boy ve iki an. */
export const Overview: Story = {
  parameters: { bleed: false },
  render: () => (
    <Stack gap="md" align="stretch">
      <LoadingState phase="loading" />
      <LoadingState phase="long" action={<Button variant="quiet">Go back</Button>} />
      <Card>
        <LoadingState size="md" phase="loading" />
      </Card>
    </Stack>
  ),
};
