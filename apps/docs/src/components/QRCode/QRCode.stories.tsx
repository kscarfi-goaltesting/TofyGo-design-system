import { qrCodeSizes } from '@ds/core';
import { Card, Heading, QRCode, Stack, Text } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

/** Örnek adres: kimseye ait değildir, okutulunca boş bir sayfa açılır. */
const link = 'https://example.com/join/4A?code=RIVER27';
const tooLong = `${link}${'&from=poster'.repeat(60)}`;

const meta = {
  id: 'qrcode',
  title: 'Bileşenler/Veri ve içerik/QRCode',
  component: QRCode,
  args: { value: link, label: 'Scan to join class 4A', caption: 'RIVER 27' },
  parameters: { audience: 'adult' },
} satisfies Meta<typeof QRCode>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Baskıda `Q`: kâğıt kirlense de okunur, kareler biraz sıklaşır. */
export const ForPrint: Story = { args: { level: 'Q', size: 'lg' } };
/** Elle yazılacak bir kod yoksa: uygulamayı indirme bağlantısı. */
export const WithoutCaption: Story = { args: { value: 'https://example.com/app', label: 'Scan to get the app', caption: undefined } };
/** Kod gelene kadar yeri ayrılır. */
export const Empty: Story = { args: { value: '', caption: undefined } };
/** Bağlantı koda sığmazsa yanlış kod çizilmez, ne yapılacağı yazar. */
export const TooLong: Story = { args: { value: tooLong } };

/** Üç boy, iki hata payı, alt yazısız, boş ve sığmayan. */
export const Overview: Story = {
  render: (args) => (
    <Stack gap="md" align="stretch">
      <Card>
        <Stack direction="horizontal" gap="md" align="start" wrap>
          {qrCodeSizes.map((size) => (
            <QRCode key={size} {...args} size={size} />
          ))}
        </Stack>
      </Card>
      <Card>
        <Stack direction="horizontal" gap="md" align="center" wrap>
          <QRCode {...args} level="Q" />
          <Stack gap="xs">
            <Heading level={3}>Join class 4A</Heading>
            <Text>Open the camera and point it at the code.</Text>
          </Stack>
        </Stack>
      </Card>
      <Stack direction="horizontal" gap="md" align="start" wrap>
        <QRCode {...args} caption={undefined} size="sm" />
        <QRCode {...args} caption={undefined} size="sm" value="" />
        <QRCode {...args} size="sm" value={tooLong} />
        <QRCode {...args} caption={undefined} value={tooLong} />
      </Stack>
    </Stack>
  ),
};
