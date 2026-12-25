import { searchFieldSizes } from '@ds/core';
import { Grid, SearchField, Stack, Text } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'search-field',
  title: 'Bileşenler/Form/SearchField',
  component: SearchField,
  args: { label: 'Search words', placeholder: 'Type a word' },
} satisfies Meta<typeof SearchField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: 'bridge', resultCount: 2 } };
/** Büyüteç, bir saniyeden uzun aramada yerini patiye bırakır. */
export const Loading: Story = { args: { defaultValue: 'bridge', loading: true } };
export const Empty: Story = { args: { defaultValue: 'brdige', resultCount: 0 } };
export const OwnEmptyMessage: Story = {
  args: { label: 'Search students', placeholder: undefined, defaultValue: 'Denyz', resultCount: 0, emptyMessage: 'No match. Try the first three letters.' },
  parameters: { audience: 'adult' },
};
export const HiddenLabel: Story = { args: { hideLabel: true } };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'bridge' } };

/** Boylar ve durumlar. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      {searchFieldSizes.filter((size) => size !== 'xs').map((size) => (
        <SearchField key={size} size={size} label={`Size ${size}`} defaultValue="bridge" />
      ))}
      <SearchField label="Nothing typed yet" placeholder="Type a word" />
      <Stack gap="xs">
        <Text size="helper" tone="soft">
          The label is hidden
        </Text>
        <SearchField label="Hidden label" hideLabel placeholder="Type a word" />
      </Stack>
      <SearchField label="Searching" defaultValue="bridge" loading />
      <SearchField label="No match" defaultValue="brdige" resultCount={0} />
      <SearchField label="Disabled" disabled defaultValue="bridge" />
      <SearchField label="Disabled, nothing typed" disabled placeholder="Type a word" />
      <AdultOnly>
        <SearchField size="xs" label="Size xs" defaultValue="bridge" />
      </AdultOnly>
    </Grid>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
