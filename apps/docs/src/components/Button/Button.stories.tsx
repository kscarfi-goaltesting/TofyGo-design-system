import { buttonVariants, controlSizes } from '@ds/core';
import { ArrowRightIcon, DownloadIcon, ListenIcon, TrashIcon } from '@ds/icons';
import { Button, Stack, Surface, Text } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'button',
  title: 'Bileşenler/Eylem/Button',
  component: Button,
  args: { children: 'Continue' },
  parameters: { center: true },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary', children: 'Listen', icon: ListenIcon } };
export const Quiet: Story = { args: { variant: 'quiet', children: 'Skip' } };
export const Accent: Story = {
  args: { variant: 'accent', children: 'Press' },
  render: (args) => (
    <Surface tone="brand" rounded>
      <Button {...args} />
    </Surface>
  ),
};
export const Danger: Story = { args: { variant: 'danger', children: 'Delete account', icon: TrashIcon }, parameters: { audience: 'adult' } };
export const WithIcon: Story = { args: { icon: ArrowRightIcon, iconPosition: 'end', children: 'Next' } };
export const Loading: Story = { args: { loading: true, loadingLabel: 'Saving…', children: 'Save' } };
export const Disabled: Story = { args: { disabled: true } };
export const FullWidth: Story = { args: { fullWidth: true } };

/** Bütün görünümler, boylar ve durumlar. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      <Stack direction="horizontal" gap="sm" wrap>
        {buttonVariants.filter((variant) => variant !== 'danger').map((variant) => (
          <Button key={variant} variant={variant}>
            {variant}
          </Button>
        ))}
      </Stack>
      <Stack direction="horizontal" gap="sm" wrap>
        {controlSizes.filter((size) => size !== 'xs').map((size) => (
          <Button key={size} size={size}>
            {size}
          </Button>
        ))}
      </Stack>
      <Stack direction="horizontal" gap="sm" wrap>
        <Button icon={ListenIcon}>Listen</Button>
        <Button icon={ArrowRightIcon} iconPosition="end">
          Next
        </Button>
        <Button variant="secondary" icon={DownloadIcon}>
          Download
        </Button>
        <Button variant="quiet" disabled>
          Quiet, disabled
        </Button>
        <Button disabled>Disabled</Button>
        <Button loading>Loading</Button>
        <Button loading loadingLabel="Saving…" variant="secondary">
          Save
        </Button>
      </Stack>
      <Button fullWidth>Full width</Button>
      <Stack gap="sm">
        <Text tone="soft" size="helper">
          Long text wraps
        </Text>
        <Button>Open the passport page and press your very first stamp</Button>
      </Stack>
      <AdultOnly>
        <Stack direction="horizontal" gap="sm" wrap>
          <Button variant="danger" icon={TrashIcon}>
            Delete class 4B
          </Button>
          <Button size="xs">xs</Button>
        </Stack>
      </AdultOnly>
    </Stack>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
