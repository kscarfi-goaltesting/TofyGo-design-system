import { useEffect, useState } from 'react';
import { comboboxSizes, searchItems, type ChoiceOption } from '@ds/core';
import { Combobox, Grid, OverlayPreview, Stack, Text } from '@ds/ui';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const provinces: ChoiceOption[] = ['Adana', 'Ankara', 'Çanakkale', 'Diyarbakır', 'Eskişehir', 'Gaziantep', 'Iğdır', 'Isparta', 'İstanbul', 'İzmir', 'Kahramanmaraş', 'Muğla', 'Nevşehir', 'Rize', 'Sivas', 'Şanlıurfa', 'Trabzon', 'Van'].map((label) => ({ value: label, label }));
const schools: ChoiceOption[] = [
  { value: 'a', label: 'Hill School', description: 'Ankara' },
  { value: 'b', label: 'River School', description: 'Istanbul' },
  { value: 'c', label: 'Garden School', description: 'Izmir' },
  { value: 'd', label: 'Harbour School', description: 'Istanbul' },
];

const meta = {
  id: 'combobox',
  title: 'Bileşenler/Form/Combobox',
  component: Combobox,
  args: { label: 'City', placeholder: 'Type a city', options: provinces },
  parameters: { audience: 'adult' },
} satisfies Meta<typeof Combobox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Chosen: Story = { args: { defaultValue: 'İstanbul' } };
export const WithDescriptions: Story = { args: { label: 'School', placeholder: 'Type a school name', options: schools, defaultValue: 'b' } };

function FromServer() {
  const [query, setQuery] = useState('');
  const [found, setFound] = useState<{ query: string; options: ChoiceOption[] }>({ query: '', options: schools });
  useEffect(() => {
    const answer = setTimeout(() => setFound({ query, options: searchItems(schools, query, (school) => school.label) }), 1400);
    return () => clearTimeout(answer);
  }, [query]);
  return <Combobox label="School" placeholder="Type a school name" options={found.options} onSearch={setQuery} loading={found.query !== query} emptyMessage="No match. Try the first word of the name." />;
}
/** Liste sunucudan gelir: `onSearch` ister, `loading` beklendiğini söyler. Eski sonuçlar yenisi gelene kadar durur. */
export const Server: Story = { render: () => <FromServer /> };

const syllables = ['Ka', 'Lo', 'Mi', 'Ra', 'Te', 'Bu', 'Sa', 'Ne', 'Vo', 'Di'];
/** Bin okul: yüz satır çizilir, kalanı yazdıkça bulunur. */
const manySchools: ChoiceOption[] = Array.from({ length: 1000 }, (_, index) => ({
  value: String(index),
  label: `${syllables[index % 10]}${syllables[Math.floor(index / 10) % 10]!.toLowerCase()}${syllables[Math.floor(index / 100)]!.toLowerCase()} School`,
}));
export const LongList: Story = { args: { label: 'School', placeholder: 'Type a school name', options: manySchools } };
export const Loading: Story = { args: { loading: true, options: [] } };
export const Danger: Story = { args: { status: 'danger', message: 'Choose the city of the school.' } };
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: 'İstanbul' } };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'İstanbul' } };

/** Açık liste, bulunduğu yerde: seçilen satır, boş sonuç ve bekleme. */
export const Open: Story = {
  render: () => (
    <OverlayPreview>
      <Grid itemWidth="md" gap="lg">
        <Stack gap="xs">
          <Combobox label="School" options={schools} defaultValue="b" />
        </Stack>
        <Stack gap="xs">
          <Combobox label="Nothing found" options={[]} emptyMessage="No match. Try the first word of the name." />
        </Stack>
        <Stack gap="xs">
          <Combobox label="Waiting" options={[]} loading />
        </Stack>
      </Grid>
    </OverlayPreview>
  ),
};

/** Boylar ve durumlar. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      {comboboxSizes.map((size) => (
        <Combobox key={size} size={size} label={`Size ${size}`} options={provinces} defaultValue="İzmir" />
      ))}
      <Combobox label="Nothing picked yet" options={provinces} placeholder="Type a city" />
      <Combobox label="Home city" optional description="We use it for the map." options={provinces} placeholder="Type a city" />
      <Stack gap="xs">
        <Text size="helper" tone="soft">
          The label is hidden
        </Text>
        <Combobox label="Hidden label" hideLabel options={provinces} defaultValue="Rize" />
      </Stack>
      <Combobox label="Needs a change" status="danger" message="Choose the city of the school." options={provinces} />
      <Combobox label="Correct" status="correct" message="The school is on the list." options={provinces} defaultValue="Van" />
      <Combobox label="Waiting" loading options={provinces} defaultValue="Van" />
      <Combobox label="Read only" readOnly options={provinces} defaultValue="Sivas" />
      <Combobox label="Disabled" disabled options={provinces} defaultValue="Sivas" />
    </Grid>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
