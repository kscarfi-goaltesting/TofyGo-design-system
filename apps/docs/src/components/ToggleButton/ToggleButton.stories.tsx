import { controlSizes } from '@ds/core';
import { BookBookmarkIcon, BookmarkIcon, SlowIcon, SubtitlesIcon, TranslateIcon } from '@ds/icons';
import { Stack, ToggleButton } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'toggle-button',
  title: 'Bileşenler/Eylem/ToggleButton',
  component: ToggleButton,
  args: { icon: SubtitlesIcon, children: 'Captions' },
  parameters: { center: true },
} satisfies Meta<typeof ToggleButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Kenarın yerini dolu zemin, ikonun yerini onay işareti alır. */
export const Selected: Story = { args: { defaultSelected: true } };
/** İkonun açık hâli varsa onay işaretinin yerine o gelir. */
export const SelectedIcon: Story = { args: { icon: BookmarkIcon, selectedIcon: BookBookmarkIcon, defaultSelected: true, children: 'My words' } };
/** Kapalı butonun açık olduğu onay işaretinden yine görünür. */
export const Disabled: Story = {
  render: (args) => (
    <Stack direction="horizontal" gap="xs" wrap>
      <ToggleButton {...args} disabled />
      <ToggleButton {...args} disabled defaultSelected />
    </Stack>
  ),
};
export const FullWidth: Story = { args: { fullWidth: true, defaultSelected: true } };
export const LongText: Story = { args: { icon: TranslateIcon, defaultSelected: true, children: 'Show the meaning of every new word under the picture' } };

/** Her boyun kapalı ve açık hâli, kullanılamayan butonlar, ikonun kendi açık hâli, uzun yazı. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      <Stack gap="sm">
        {controlSizes.filter((size) => size !== 'xs').map((size) => (
          <Stack key={size} direction="horizontal" gap="sm" wrap>
            <ToggleButton size={size} icon={SlowIcon}>
              Slow
            </ToggleButton>
            <ToggleButton size={size} icon={SlowIcon} defaultSelected>
              Slow
            </ToggleButton>
          </Stack>
        ))}
      </Stack>
      <Stack direction="horizontal" gap="sm" wrap>
        <ToggleButton icon={BookmarkIcon} selectedIcon={BookBookmarkIcon}>
          My words
        </ToggleButton>
        <ToggleButton icon={BookmarkIcon} selectedIcon={BookBookmarkIcon} defaultSelected>
          My words
        </ToggleButton>
      </Stack>
      <Stack direction="horizontal" gap="sm" wrap>
        <ToggleButton icon={SubtitlesIcon} disabled>
          Captions
        </ToggleButton>
        <ToggleButton icon={SubtitlesIcon} disabled defaultSelected>
          Captions
        </ToggleButton>
      </Stack>
      <ToggleButton icon={TranslateIcon} fullWidth defaultSelected>
        Show the meaning of every new word under the picture
      </ToggleButton>
      <AdultOnly>
        <Stack direction="horizontal" gap="md" wrap>
          <ToggleButton size="xs" icon={SubtitlesIcon}>
            Captions
          </ToggleButton>
          <ToggleButton size="xs" icon={SubtitlesIcon} defaultSelected>
            Captions
          </ToggleButton>
        </Stack>
      </AdultOnly>
    </Stack>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
