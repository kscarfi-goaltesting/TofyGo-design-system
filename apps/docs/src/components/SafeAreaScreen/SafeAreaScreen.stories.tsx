import { useState } from 'react';
import { GamepadIcon, HomeIcon, MyJourneyIcon, PassportIcon } from '@ds/icons';
import { ActionBar, Button, Card, Heading, NavigationBar, PageHeader, SafeAreaScreen, Stack, Text } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const items = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'journey', label: 'Journey', icon: MyJourneyIcon },
  { id: 'games', label: 'Games', icon: GamepadIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon },
];
function Tabs() {
  const [page, setPage] = useState('home');
  return <NavigationBar label="Main" items={items} value={page} onChange={setPage} />;
}
const cities = ['Istanbul', 'Cairo', 'Paris', 'Tokyo', 'Lima', 'Oslo', 'Rome', 'Delhi'];

const meta = {
  id: 'safe-area-screen',
  title: 'Bileşenler/Yazı ve düzen/SafeAreaScreen',
  component: SafeAreaScreen,
  args: {
    children: (
      <>
        <PageHeader title="My passport" onBack={() => {}} />
        <Card>
          <Text>Three stamps so far.</Text>
        </Card>
      </>
    ),
  },
  parameters: { bleed: true },
} satisfies Meta<typeof SafeAreaScreen>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Uygulamanın kapağı: markanın büyük yüzeyi ekranın tamamını kaplar, dev iz yalnız burada durur. Pay yüzeyin içindedir. */
export const BrandScreen: Story = {
  args: {
    tone: 'brand',
    emblem: 'bottom-right',
    children: (
      <Stack gap="lg" align="stretch">
        <Heading level={1} size="display">Welcome to Istanbul!</Heading>
        <Text>Your first word is waiting.</Text>
        <Button fullWidth>Start</Button>
      </Stack>
    ),
  },
};
/** Dev izin parmakları pencere olur: bir günün dört şehri. Verilen şehir kendi saatinin parmağındadır. */
export const CityEmblem: Story = {
  args: {
    emblem: 'bottom-right',
    city: 'istanbul',
    children: (
      <>
        <PageHeader title="Istanbul" onBack={() => {}} />
        <Card>
          <Text>Your first word is waiting.</Text>
        </Card>
      </>
    ),
  },
};
/** Alt menü ekranın kenarına kadar uzanır, güvenli payı kendi bırakır. */
export const Overview: Story = {
  args: {
    footer: <Tabs />,
    children: (
      <>
        <PageHeader size="lg" title="Hi, Deniz!" />
        <Card>
          <Stack gap="sm" align="stretch">
            <Heading level={2} size="card">
              Istanbul
            </Heading>
            <Text>Four words are waiting for you.</Text>
            <Button>Let’s go</Button>
          </Stack>
        </Card>
      </>
    ),
  },
};
const cityList = (
  <>
    <PageHeader title="My cities" />
    {cities.map((city) => (
      <Card key={city}>
        <Heading level={2} size="card">
          {city}
        </Heading>
      </Card>
    ))}
  </>
);
/** Uzun içerik kayar, alt menü yerinde durur. */
export const Scrolling: Story = { args: { scroll: true, footer: <Tabs />, children: cityList } };
/** Ana buton alt menünün üstünde durur. İçerik kayarken ikisi de yerinde kalır. */
export const TwoBars: Story = {
  args: {
    scroll: true,
    footer: (
      <>
        <ActionBar>
          <Button>Start the next city</Button>
        </ActionBar>
        <Tabs />
      </>
    ),
    children: cityList,
  },
};
