import { Button, OverlayPreview, SkipLink, Stack, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'skip-link',
  title: 'Bileşenler/Gezinme/SkipLink',
  component: SkipLink,
  args: { href: '#content' },
} satisfies Meta<typeof SkipLink>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Tab’a bas: bağlantı üstten iner. Enter odağı içeriğe taşır. */
export const Default: Story = {
  render: (args) => (
    <>
      <SkipLink {...args} />
      <Stack gap="md" align="start">
        <Stack direction="horizontal" gap="xs" wrap>
          <Button size="md" variant="quiet">
            Home
          </Button>
          <Button size="md" variant="quiet">
            Passport
          </Button>
          <Button size="md" variant="quiet">
            Games
          </Button>
        </Stack>
        <Stack id="content" gap="sm" align="start">
          <Text>The first thing on the page.</Text>
          <Button size="md">Start</Button>
        </Stack>
      </Stack>
    </>
  ),
};
/** Klavyeyle gelindiğindeki görünüşü. */
export const Overview: Story = {
  render: (args) => (
    <OverlayPreview>
      <Stack gap="sm" align="start">
        <SkipLink {...args} />
        <SkipLink href="#content">Skip to the report</SkipLink>
      </Stack>
    </OverlayPreview>
  ),
};
