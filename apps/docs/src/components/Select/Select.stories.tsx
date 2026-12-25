import { controlSizes, type ChoiceOption } from '@ds/core';
import { CityIcon, HomeIcon, MoonIcon } from '@ds/icons';
import { Card, Grid, OverlayPreview, Select, Stack, Text } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const cities: ChoiceOption[] = ['Istanbul', 'London', 'Tokyo', 'New York', 'Cairo', 'Lisbon'].map((label) => ({ value: label, label }));
const places: ChoiceOption[] = [
  { value: 'home', label: 'At home', icon: HomeIcon },
  { value: 'city', label: 'In the city', icon: CityIcon },
  { value: 'bed', label: 'Before bed', icon: MoonIcon },
];
const levels: ChoiceOption[] = [
  { value: 'step', label: 'First step', description: 'Single words and short sounds' },
  { value: 'road', label: 'On the road', description: 'Short sentences' },
  { value: 'far', label: 'Far away', description: 'Opens next term', disabled: true },
];
/** Türkiye'nin illeri: uzun listede harf yazarak seçme. */
const provinces: ChoiceOption[] = ['Adana', 'Ankara', 'Çanakkale', 'Diyarbakır', 'Eskişehir', 'Gaziantep', 'Iğdır', 'Isparta', 'İstanbul', 'İzmir', 'Kahramanmaraş', 'Muğla', 'Nevşehir', 'Rize', 'Sivas', 'Şanlıurfa', 'Trabzon', 'Van'].map((label) => ({ value: label, label }));

const meta = {
  id: 'select',
  title: 'Bileşenler/Form/Select',
  component: Select,
  args: { label: 'Your city', placeholder: 'Pick a city', options: cities },
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Chosen: Story = { args: { defaultValue: 'Istanbul' } };
export const WithIcons: Story = { args: { label: 'Where do you listen?', options: places, defaultValue: 'home' } };
export const WithDescriptions: Story = { args: { label: 'Level', options: levels, defaultValue: 'step' }, parameters: { audience: 'adult' } };
/** Liste kayar, seçili satır görünür açılır. Harfe basınca o harfle başlayan satıra gidilir. */
export const Long: Story = { args: { label: 'İl', placeholder: 'İl seç', options: provinces, defaultValue: 'Şanlıurfa' }, parameters: { audience: 'adult' } };
export const NotYet: Story = { args: { status: 'not-yet', message: 'Pick a city to go on.' } };
export const Danger: Story = { args: { label: 'Level', options: levels, placeholder: 'Pick a level', status: 'danger', message: 'Pick a level to go on.' }, parameters: { audience: 'adult' } };
export const Correct: Story = { args: { status: 'correct', message: 'Your next stop is ready.', defaultValue: 'London' } };
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: 'London' } };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'London' } };

/** Açık liste, bulunduğu yerde çizilir: seçilen satır, ikonlar, açıklamalar ve kapalı satır. */
export const Open: Story = {
  render: () => (
    <OverlayPreview>
      <Grid itemWidth="md" gap="lg">
        <Stack gap="xs">
          <Select label="Your city" options={cities} defaultValue="Tokyo" />
        </Stack>
        <Stack gap="xs">
          <Select label="Where do you listen?" options={places} defaultValue="home" size="lg" />
        </Stack>
        <Stack gap="xs">
          <Select label="Level" options={levels} defaultValue="step" size="sm" />
        </Stack>
      </Grid>
    </OverlayPreview>
  ),
};
/** Yetişkin formunda, öteki alanların yanında. */
export const InCard: Story = {
  render: () => (
    <Card>
      <Stack>
        <Select label="Class" options={['Class 4A', 'Class 4B'].map((label) => ({ value: label, label }))} defaultValue="Class 4B" />
        <Select label="Level" options={levels} description="You can change it any time." />
        <Text tone="soft">Every child in the class sees the same level.</Text>
      </Stack>
    </Card>
  ),
  parameters: { audience: 'adult' },
};

/** Boylar ve durumlar. */
export const Overview: Story = {
  parameters: { audit: { ignore: ['word'], why: 'İki kat yazıda il adı alandan uzun: bölünmeden sığmaz.' } },
  render: () => (
    <Stack gap="lg">
      <Grid itemWidth="md" gap="lg">
        {controlSizes.filter((size) => size !== 'xs').map((size) => (
          <Select key={size} size={size} label={`Size ${size}`} options={places} defaultValue="home" />
        ))}
        <Select label="Nothing picked yet" options={cities} placeholder="Pick a city" />
        <Select label="Home city" optional description="We use it for the map." options={cities} placeholder="Pick a city" />
        <Stack gap="xs">
          <Text size="helper" tone="soft">
            The label is hidden
          </Text>
          <Select label="Hidden label" hideLabel options={cities} defaultValue="Cairo" />
        </Stack>
        <Select label="Not yet" status="not-yet" message="Pick a city to go on." options={cities} />
        <Select label="Correct" status="correct" message="Your next stop is ready." options={cities} defaultValue="London" />
        <Select label="Read only" readOnly options={cities} defaultValue="London" />
        <Select label="Disabled" disabled options={cities} defaultValue="London" />
        <Select label="Long value" options={[{ value: 'long', label: 'Kahramanmaraş ile Diyarbakır arasındaki bütün duraklar ve öğrencileri' }]} defaultValue="long" />
      </Grid>
      <AdultOnly>
        <Grid itemWidth="md" gap="lg">
          <Select size="xs" label="Size xs" options={places} defaultValue="home" />
          <Select label="City of the school" placeholder="Pick a city" status="danger" message="Pick a city to go on." options={cities} />
        </Grid>
      </AdultOnly>
    </Stack>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
