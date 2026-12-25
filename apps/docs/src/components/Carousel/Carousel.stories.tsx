import type { SurfaceTone } from '@ds/core';
import { Card, Carousel, Heading, Stack, Stamp, Surface, Text, type CityName } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const City = ({ city, name, tone }: { city: CityName; name: string; tone: SurfaceTone }) => (
  <Surface tone={tone} emblem="bottom-right" rounded>
    <Stack gap="md" align="start">
      <Stamp city={city} size="lg" decorative />
      <Heading level={3} size="title">
        {name}
      </Heading>
    </Stack>
  </Surface>
);
const cities = [
  { id: 'istanbul', label: 'Istanbul', content: <City city="istanbul" name="Istanbul" tone="notice" /> },
  { id: 'london', label: 'London', content: <City city="london" name="London" tone="calm" /> },
  { id: 'tokyo', label: 'Tokyo', content: <City city="tokyo" name="Tokyo" tone="play" /> },
  { id: 'cairo', label: 'Cairo', content: <City city="cairo" name="Cairo" tone="success" /> },
  { id: 'new-york', label: 'New York', content: <City city="new-york" name="New York" tone="welcome" /> },
];
const tips = [
  ['listen', 'Listen together', 'Play the word once more and say it with your child.'],
  ['short', 'Keep it short', 'Ten minutes a day is enough for a new city.'],
  ['ask', 'Ask about the city', 'Ask what Tofy saw there today.'],
].map(([id = '', title = '', text = '']) => ({
  id,
  label: title,
  content: (
    <Card size="lg">
      <Stack gap="xs">
        <Heading level={3} size="card">
          {title}
        </Heading>
        <Text>{text}</Text>
      </Stack>
    </Card>
  ),
}));

const meta = {
  id: 'carousel',
  title: 'Bileşenler/Veri ve içerik/Carousel',
  component: Carousel,
  args: { label: 'Cities', items: cities },
} satisfies Meta<typeof Carousel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Yetişkin ekranında: evde yapılabilecekler. */
export const Adult: Story = { args: { label: 'At home', items: tips }, parameters: { audience: 'adult' } };
/** Sekizden çok durakta nokta yerine sayı yazar. */
export const ManyCards: Story = {
  args: { label: 'Cities', items: Array.from({ length: 12 }, (_, index) => ({ ...cities[index % cities.length]!, id: String(index) })) },
};

/** İlk, orta ve son kart; hepsi sığınca butonsuz. */
export const Overview: Story = {
  render: () => (
    <Stack gap="xl" align="stretch">
      <Carousel label="Cities, first" items={cities} />
      <Carousel label="Cities, middle" items={cities} defaultValue={2} />
      <Carousel label="Cities, last" items={cities} defaultValue={4} />
      <Carousel label="One city" items={cities.slice(0, 1)} />
    </Stack>
  ),
};
