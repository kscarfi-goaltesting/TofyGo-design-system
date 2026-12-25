import { buttonVariants, controlSizes } from '@ds/core';
import { ArrowLeftIcon, BookBookmarkIcon, BookmarkIcon, CloseIcon, ListenIcon, TrashIcon } from '@ds/icons';
import { IconButton, Stack } from '@ds/ui';
import { useState } from 'react';
import { AdultOnly } from '../../adult-only.tsx';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'icon-button',
  title: 'Bileşenler/Eylem/IconButton',
  component: IconButton,
  args: { icon: CloseIcon, label: 'Close' },
  parameters: { center: true },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Listen: Story = { args: { icon: ListenIcon, label: 'Listen', variant: 'primary', shape: 'pill', size: 'xl' } };
export const Playing: Story = { args: { icon: ListenIcon, label: 'Listen', variant: 'primary', shape: 'pill', size: 'xl', playing: true } };
export const Loading: Story = { args: { icon: ListenIcon, label: 'Listen', variant: 'secondary', loading: true } };
export const Disabled: Story = { args: { disabled: true, variant: 'secondary' } };
export const Toggle: Story = {
  args: { icon: BookmarkIcon, selectedIcon: BookBookmarkIcon, label: 'Save this word' },
  render: function Render(args) {
    const [on, setOn] = useState(true);
    return <IconButton {...args} selected={on} onPress={() => setOn(!on)} />;
  },
};

export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      <Stack direction="horizontal" gap="sm" wrap>
        {buttonVariants.filter((variant) => variant !== 'danger').map((variant) => (
          <IconButton key={variant} icon={ListenIcon} label={variant} variant={variant} />
        ))}
      </Stack>
      <Stack direction="horizontal" gap="sm" wrap>
        {controlSizes.filter((size) => size !== 'xs').map((size) => (
          <IconButton key={size} icon={ArrowLeftIcon} label={size} size={size} variant="secondary" />
        ))}
      </Stack>
      <Stack direction="horizontal" gap="sm" wrap>
        <IconButton icon={ListenIcon} label="Listen" variant="primary" shape="pill" size="xl" />
        <IconButton icon={CloseIcon} label="Close" />
        <IconButton icon={BookmarkIcon} selectedIcon={BookBookmarkIcon} label="Save this word" selected />
        <IconButton icon={ListenIcon} label="Loading" variant="secondary" loading />
        <IconButton icon={ListenIcon} label="Disabled" variant="secondary" disabled />
        <IconButton icon={CloseIcon} label="Disabled" disabled />
      </Stack>
      <AdultOnly>
        <Stack direction="horizontal" gap="md" wrap>
          <IconButton icon={TrashIcon} label="danger" variant="danger" />
          <IconButton icon={ArrowLeftIcon} label="xs" size="xs" variant="secondary" />
        </Stack>
      </AdultOnly>
    </Stack>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
