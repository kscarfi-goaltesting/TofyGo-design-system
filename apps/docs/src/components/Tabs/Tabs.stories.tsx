import { tabsSizes } from '@ds/core';
import { BookIcon, CityIcon, PassportStampIcon } from '@ds/icons';
import { Card, Grid, ListItem, Stack, Tabs, Text } from '@ds/ui';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const tabs = [
  { id: 'stamps', label: 'Stamps', content: 'Istanbul and London are in your passport.' },
  { id: 'words', label: 'Words', content: 'You know 12 words from Istanbul.' },
  { id: 'days', label: 'Days', content: '23 days on the road.' },
];
const icons = [PassportStampIcon, BookIcon, CityIcon];

const meta = {
  id: 'tabs',
  title: 'Bileşenler/Gezinme/Tabs',
  component: Tabs,
  args: { label: 'My passport', tabs },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithIcons: Story = { args: { tabs: tabs.map((tab, index) => ({ ...tab, icon: icons[index] })), defaultValue: 'words' } };
/** Sığmayan sekme gizlenmez. Satır kayar, kenardaki çizgi devamı olduğunu gösterir. */
export const Many: Story = {
  args: {
    label: 'Cities',
    tabs: ['Istanbul', 'London', 'Tokyo', 'New York', 'Cairo', 'Lisbon', 'Seoul', 'Rio'].map((city) => ({ id: city, label: city, content: `Twelve words from ${city}.` })),
    defaultValue: 'New York',
  },
};
export const DisabledTab: Story = { args: { tabs: tabs.map((tab) => ({ ...tab, disabled: tab.id === 'days' })) } };
export const InCard: Story = {
  render: () => (
    <Card>
      <Tabs
        label="Class 4B"
        tabs={[
          {
            id: 'week',
            label: 'This week',
            content: (
              <Stack gap="none">
                <ListItem title="Reading" description="Four days" />
                <ListItem title="Listening" description="Three days" />
              </Stack>
            ),
          },
          { id: 'all', label: 'All weeks', content: <Text>Eight weeks so far.</Text> },
        ]}
      />
    </Card>
  ),
  parameters: { audience: 'adult' },
};

/** Üç boy, ikonlu, kapalı ve sığmayan sekmeler. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      {tabsSizes.map((size) => (
        <Tabs key={size} label={`My passport, ${size}`} size={size} tabs={tabs} defaultValue="words" />
      ))}
      <Tabs label="With icons" tabs={tabs.map((tab, index) => ({ ...tab, icon: icons[index], disabled: index === 2 }))} />
      <Tabs label="Cities" tabs={['Istanbul', 'London', 'Tokyo', 'New York', 'Cairo', 'Lisbon'].map((city) => ({ id: city, label: city, content: `Twelve words from ${city}.` }))} defaultValue="Tokyo" />
    </Grid>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
