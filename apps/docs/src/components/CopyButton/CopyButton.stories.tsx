import { controlSizes } from '@ds/core';
import { AppProvider, CopyButton, Stack, Text } from '@ds/ui';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';
import { Pressed } from './pressed.tsx';

const code = 'RIVER 27';
const link = 'https://example.com/join/4A?code=RIVER27';
/** Telefonda panoyu uygulama verir. Önizlemede iki platform da tarayıcınınkini kullanır. */
const clipboard = (text: string) => navigator.clipboard.writeText(text);

const meta = {
  id: 'copy-button',
  title: 'Bileşenler/Eylem/CopyButton',
  component: CopyButton,
  args: { value: code, label: 'Copy class code' },
  parameters: { center: true, audience: 'adult' },
  decorators: [
    (Story) => (
      <AppProvider clipboard={clipboard}>
        <Story />
      </AppProvider>
    ),
  ],
} satisfies Meta<typeof CopyButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** "Copied" sözü 1,5 saniye durur. Örnek onu tutmak için kendi butonuna basar. */
export const Done: Story = {
  parameters: { audit: { ignore: ['label-content-name-mismatch'], previewOnly: true, why: 'Telefonda butonun adı ayrıca yazılır ve değişmez. "Copied" ad değil, bir an görünen sonuçtur; ayrı duyurulur.' } },
  render: (args) => (
    <Pressed>
      <CopyButton {...args} />
    </Pressed>
  ),
};
/** Pano kapalıysa cümle ve metin altta durur. Cümle kırmızıdır, metin seçili gelir. */
export const Danger: Story = {
  args: { value: link, label: 'Copy invite link' },
  render: (args) => (
    <Pressed refused>
      <CopyButton {...args} />
    </Pressed>
  ),
};
export const Quiet: Story = { args: { variant: 'quiet' } };
export const Disabled: Story = { args: { disabled: true } };
/** Kopyalanan şey hemen yanında yazar. */
export const IconOnly: Story = {
  args: { iconOnly: true },
  render: (args) => (
    <Stack direction="horizontal" gap="xs" align="center">
      <Text size="question">{args.value}</Text>
      <CopyButton {...args} />
    </Stack>
  ),
};
export const LongText: Story = { args: { value: link, label: 'Copy the invite link for the families of class 4A' } };

/** Her boyun yazılı ve yazısız hâli, iki görünüş, kullanılamayan butonlar, uzun yazı, kapalı pano. "Copied" sözü `Done` örneğindedir. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      <Stack gap="md">
        {controlSizes.map((size) => (
          <Stack key={size} direction="horizontal" gap="sm" align="center" wrap>
            <CopyButton size={size} value={code} label="Copy class code" />
            <CopyButton size={size} value={code} label="Copy class code" iconOnly />
          </Stack>
        ))}
      </Stack>
      <Stack direction="horizontal" gap="sm" align="center" wrap>
        <CopyButton variant="quiet" value={link} label="Copy invite link" />
        <CopyButton variant="secondary" value={link} label="Copy invite link" iconOnly />
      </Stack>
      <Stack direction="horizontal" gap="sm" align="center" wrap>
        <CopyButton value={code} label="Copy class code" disabled />
        <CopyButton value={code} label="Copy class code" iconOnly disabled />
        <CopyButton variant="secondary" value={code} label="Copy class code" iconOnly disabled />
      </Stack>
      <CopyButton value={link} label="Copy the invite link for the families of class 4A" />
      <Pressed refused>
        <CopyButton value={link} label="Copy invite link" />
      </Pressed>
      <Pressed refused>
        <Stack direction="horizontal" gap="xs" align="center">
          <Text size="question">{code}</Text>
          <CopyButton value={code} label="Copy class code" iconOnly />
        </Stack>
      </Pressed>
    </Stack>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
