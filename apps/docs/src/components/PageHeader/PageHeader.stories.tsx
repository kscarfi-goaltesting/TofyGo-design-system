import { FlashcardsIcon, MemoryGameIcon, PrinterIcon, SettingsIcon } from '@ds/icons';
import { Button, Card, CharacterStage, GameCard, Grid, IconButton, PageHeader, SafeAreaScreen, Stack, Surface, Text } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const back = () => {};
const meta = {
  id: 'page-header',
  title: 'Bileşenler/Gezinme/PageHeader',
  component: PageHeader,
  args: { title: 'My passport', onBack: back },
} satisfies Meta<typeof PageHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Ana sayfada geri butonu olmaz. */
export const WithoutBack: Story = { args: { title: 'Hi, Deniz!', onBack: undefined, action: <IconButton icon={SettingsIcon} label="Settings" size="md" /> } };
export const WithDescription: Story = { args: { title: 'Class 4B', description: '24 children, 8 weeks on the road.', action: <IconButton icon={PrinterIcon} label="Print" size="md" /> }, parameters: { audience: 'adult' } };
/** Uzun başlık iki satıra iner; geri butonu ilk satırın hizasında kalır. */
export const LongTitle: Story = { args: { title: 'Bu haftanın okuma ve dinleme raporu', backLabel: 'Geri: Raporlar', action: <IconButton icon={PrinterIcon} label="Yazdır" size="md" /> }, parameters: { audience: 'adult' } };
/** Yazılı buton dar ekranda başlığı sıkıştırmaz, altına iner. */
export const TextAction: Story = {
  args: {
    title: 'Reports for Class 4B',
    description: 'One page for each child.',
    action: (
      <Button size="md" variant="secondary" icon={PrinterIcon}>
        Print all
      </Button>
    ),
  },
  parameters: { audience: 'adult' },
};

/** Çocuğun ana sayfasında karakter başlığın yanındadır, ayakları ilk kartın kenarına basar. */
export const WithCharacter: Story = {
  render: () => (
    <SafeAreaScreen>
      <PageHeader title="Games" description="Play with today’s words." character={<CharacterStage motion="hello" grounded interactive />} />
      <Grid itemWidth="xs" maxColumns={2}>
        <GameCard icon={FlashcardsIcon} title="Flashcards" description="Turn a card." color={1} onPress={back} />
        <GameCard icon={MemoryGameIcon} title="Memory Game" description="Find two cards." color={2} onPress={back} />
      </Grid>
    </SafeAreaScreen>
  ),
  parameters: { bleed: true },
};

const weeks = ['The airport', 'A day in Cairo', 'The night train', 'Lunch in Tokyo', 'The blue boat', 'Lost in the park', 'A letter home', 'The museum', 'Snow in Oslo', 'The last stop'];
/** Uzun sayfada iş elinin altında kalır: kaydırınca başlık ve buton ince bir şeritte durur, açıklamanın yerine seçilen sayı yazar. */
export const Sticky: Story = {
  parameters: { audience: 'adult', bleed: true },
  render: () => (
    <SafeAreaScreen scroll>
      <PageHeader sticky title="Stories" description="Ten stories for this term." note="2 picked" action={<Button size="md">Give to the class</Button>} />
      <Stack gap="lg" align="stretch">
        {weeks.map((title, index) => (
          <Card key={title}>
            <Text strong>{title}</Text>
            <Text tone="soft">{`Week ${index + 1}`}</Text>
          </Card>
        ))}
      </Stack>
    </SafeAreaScreen>
  ),
};

/** İki boy, geri butonlu ve butonsuz, uzun başlıklı; renkli yüzeyde. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" align="stretch">
      <PageHeader title="My passport" onBack={back} />
      <PageHeader size="lg" title="Where next?" description="Pick a city on the map." onBack={back} />
      <PageHeader title="Bu haftanın okuma ve dinleme raporu" onBack={back} action={<IconButton icon={PrinterIcon} label="Yazdır" size="md" />} />
      <Surface tone="brand" rounded>
        <Stack gap="lg" align="stretch">
          <PageHeader title="Istanbul" onBack={back} />
          <Card>
            <Text>Twelve new words.</Text>
          </Card>
        </Stack>
      </Surface>
    </Stack>
  ),
};
