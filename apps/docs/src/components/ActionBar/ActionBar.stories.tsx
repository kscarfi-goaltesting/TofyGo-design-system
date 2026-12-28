import { useState } from 'react';
import { ActionBar, Button, Card, CheckboxGroup, Heading, SafeAreaScreen, Stack, Text } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'action-bar',
  title: 'Bileşenler/Gezinme/ActionBar',
  component: ActionBar,
  args: { children: <Button size="lg">Check</Button> },
  parameters: { bleed: true },
} satisfies Meta<typeof ActionBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithSecondary: Story = {
  args: {
    secondary: (
      <Button variant="quiet" size="lg">
        Skip
      </Button>
    ),
  },
};
/** Sığmayan ikincil buton üst satıra çıkar, ana buton altta kalır. */
export const LongLabels: Story = {
  args: {
    children: <Button size="lg">Start the next lesson</Button>,
    secondary: (
      <Button variant="secondary" size="lg">
        Listen to the story again
      </Button>
    ),
  },
};
/** Sayfanın içinde, akışta: zemini ve çizgisi yoktur. */
export const InFlow: Story = { args: { sticky: false } };

/** İçerik altından kayar, buton hep aynı yerdedir. İki platformda da yerini ekranın `footer` alanı verir. */
export const OnAPage: Story = {
  render: () => (
    <SafeAreaScreen
      scroll
      footer={
        <ActionBar
          secondary={
            <Button variant="quiet" size="lg">
              Listen
            </Button>
          }
        >
          <Button size="lg">Continue</Button>
        </ActionBar>
      }
    >
      <Card>
        <Stack>
          <Heading level={1}>The road to the sea</Heading>
          {['Tofy packs a small bag. Inside are a map, an apple and a warm hat.', 'The bus is yellow. The driver says good morning and counts the bags.', 'They pass a farm. Three cows look at the bus and then at the grass.', 'After the bridge the air smells of salt. Tofy closes his eyes.', 'The road turns, and there it is. The sea is bigger than the map.', 'He puts his paws in the water. It is cold, and he laughs.'].map((line) => (
            <Text key={line} size="body">
              {line}
            </Text>
          ))}
        </Stack>
      </Card>
    </SafeAreaScreen>
  ),
};

const books = [
  { value: 'train', label: 'The Night Train' },
  { value: 'cat', label: 'A Cat in Istanbul' },
  { value: 'sea', label: 'The Road to the Sea' },
];
/** Kitap seçilince çubuk alttan gelir, seçim kalmayınca geldiği yoldan gider. */
export const Selecting: Story = {
  render: function Render() {
    const [picked, setPicked] = useState<string[]>([]);
    return (
      <Stack gap="none">
        <Stack padding="md">
          <CheckboxGroup label="Books for the class" options={books} value={picked} onChange={setPicked} />
        </Stack>
        <ActionBar>{picked.length > 0 && <Button size="lg">{picked.length === 1 ? 'Add 1 book' : `Add ${picked.length} books`}</Button>}</ActionBar>
      </Stack>
    );
  },
};

/** Dört düzen alt alta. */
export const Overview: Story = {
  render: () => (
    <Stack>
      <ActionBar sticky={false}>
        <Button size="lg">Check</Button>
      </ActionBar>
      <ActionBar>
        <Button size="lg">Check</Button>
      </ActionBar>
      <ActionBar
        secondary={
          <Button variant="quiet" size="lg">
            Skip
          </Button>
        }
      >
        <Button size="lg">Check</Button>
      </ActionBar>
      <ActionBar
        secondary={
          <Button variant="secondary" size="lg">
            Listen to the story again
          </Button>
        }
      >
        <Button size="lg">Start the next lesson</Button>
      </ActionBar>
    </Stack>
  ),
};
