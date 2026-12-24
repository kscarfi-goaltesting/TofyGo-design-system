import { PrinterIcon, SettingsIcon } from '@tofygo/icons';
import { Button, Card, IconButton, PageHeader, Stack, Surface, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const back = () => {};
const meta = {
  id: 'page-header',
  title: 'Bileşenler/Gezinme/PageHeader',
  component: PageHeader,
  args: { title: 'My passport', onBack: back },
} satisfies Meta<typeof PageHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Ana sayfada geri butonu olmaz. */
export const WithoutBack: Story = { args: { title: 'Hi, Deniz!', onBack: undefined, action: <IconButton icon={SettingsIcon} label="Settings" size="md" /> } };
export const WithDescription: Story = { args: { title: 'Class 4B', description: '24 children, 8 weeks on the road.', action: <IconButton icon={PrinterIcon} label="Print" size="md" /> }, parameters: { audience: 'adult' } };
/** Uzun başlık iki satıra iner; geri butonu ilk satırın hizasında kalır. */
export const LongTitle: Story = { args: { title: 'Bu haftanın okuma ve dinleme raporu', backLabel: 'Geri: Raporlar', action: <IconButton icon={PrinterIcon} label="Yazdır" size="md" /> }, parameters: { audience: 'adult' } };
/** Yazılı buton dar ekranda başlığı sıkıştırmaz, altına iner. */
export const TextAction: Story = {
  args: {
    title: 'Reports for Class 4B',
    description: 'One page for each child.',
    action: (
      <Button size="md" variant="secondary" icon={PrinterIcon}>
        Print all
      </Button>
    ),
  },
  parameters: { audience: 'adult' },
};

/** İki boy, geri butonlu ve butonsuz, uzun başlıklı; renkli yüzeyde. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" align="stretch">
      <PageHeader title="My passport" onBack={back} />
      <PageHeader size="lg" title="Where next?" description="Pick a city on the map." onBack={back} />
      <PageHeader title="Bu haftanın okuma ve dinleme raporu" onBack={back} action={<IconButton icon={PrinterIcon} label="Yazdır" size="md" />} />
      <Surface tone="passport" paw="top-right" rounded>
        <Stack gap="lg" align="stretch">
          <PageHeader title="Istanbul" onBack={back} />
          <Card>
            <Text>Twelve new words.</Text>
          </Card>
        </Stack>
      </Surface>
    </Stack>
  ),
};
