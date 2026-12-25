import { useState } from 'react';
import { chipSizes } from '@ds/core';
import { BookIcon, CatIcon, ListeningIcon, PizzaIcon, RocketIcon, SpeakingIcon } from '@ds/icons';
import { Button, Card, Chip, Stack, Text, type ChipProps } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const topics = [
  { name: 'Animals', icon: CatIcon },
  { name: 'Food', icon: PizzaIcon },
  { name: 'Space', icon: RocketIcon },
];

/** Kaldırılabilen sınıflar. Hepsi gidince geri getiren buton yalnızca örnektedir. */
function Classes({ names, ...chip }: Omit<ChipProps, 'children' | 'onRemove'> & { names: string[] }) {
  const [left, setLeft] = useState(names);
  if (left.length === 0)
    return (
      <Button variant="secondary" size="sm" onPress={() => setLeft(names)}>
        Show again
      </Button>
    );
  return left.map((name) => (
    <Chip key={name} {...chip} onRemove={() => setLeft(left.filter((other) => other !== name))}>
      {name}
    </Chip>
  ));
}

const meta = {
  id: 'chip',
  title: 'Bileşenler/Eylem/Chip',
  component: Chip,
  args: { children: 'Animals', onChange: () => {} },
  parameters: { center: true },
} satisfies Meta<typeof Chip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { defaultSelected: true } };
export const WithIcon: Story = { args: { icon: CatIcon } };
/** Bir süzgeç: birden çok çip seçilebilir. */
export const Filter: Story = {
  render: function Topics() {
    const [on, setOn] = useState<readonly string[]>(['Food']);
    return (
      <Stack gap="sm">
        <Text size="label">What do you like?</Text>
        <Stack direction="horizontal" gap="xs" wrap>
          {topics.map(({ name, icon }) => (
            <Chip key={name} icon={icon} selected={on.includes(name)} onChange={(next) => setOn(next ? [...on, name] : on.filter((topic) => topic !== name))}>
              {name}
            </Chip>
          ))}
        </Stack>
      </Stack>
    );
  },
};
/** Seçim değil, tek seferlik iş. */
export const Action: Story = { args: { onChange: undefined, onPress: () => {}, icon: ListeningIcon, children: 'Listen first' } };
/** Dokunulmayan çip yalnızca okunur, kenarı yoktur. */
export const ReadOnly: Story = { args: { onChange: undefined, icon: BookIcon, children: '12 pages' } };
/** Kaldırılan çip listeden çıkar, yanındakiler yerini alır. */
export const Removable: Story = {
  render: ({ children: _children, onChange: _onChange, ...args }) => (
    <Stack direction="horizontal" gap="xs" wrap>
      <Classes {...args} names={['Class 4B', 'Class 5A']} />
    </Stack>
  ),
  parameters: { audience: 'adult' },
};
export const Disabled: Story = { args: { disabled: true, icon: RocketIcon, children: 'Space' } };
export const LongText: Story = {
  args: { children: 'Things that we saw at the station', defaultSelected: true },
  decorators: [(Story) => <Stack align="start">{Story()}</Stack>],
};

/** Bütün boylar ve durumlar. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      {chipSizes.map((size) => (
        <Stack key={size} gap="sm">
          <Stack direction="horizontal" gap="xs" wrap>
            <Chip size={size} onChange={() => {}}>
              Easy
            </Chip>
            <Chip size={size} defaultSelected>
              Medium
            </Chip>
            <Chip size={size} disabled onChange={() => {}}>
              Hard
            </Chip>
            <Chip size={size} disabled defaultSelected>
              Closed
            </Chip>
          </Stack>
          <Stack direction="horizontal" gap="xs" wrap>
            <Chip size={size} icon={CatIcon} onChange={() => {}}>
              Animals
            </Chip>
            <Chip size={size} icon={PizzaIcon} defaultSelected>
              Food
            </Chip>
            <Chip size={size} icon={SpeakingIcon} onPress={() => {}}>
              Say it
            </Chip>
          </Stack>
          <Stack direction="horizontal" gap="xs" wrap>
            <Chip size={size}>Reading</Chip>
            <Chip size={size} icon={BookIcon}>
              12 pages
            </Chip>
            <Classes size={size} names={['Class 4B']} />
            <Classes size={size} names={['Class 5A']} defaultSelected />
          </Stack>
        </Stack>
      ))}
      <Card>
        <Stack direction="horizontal" gap="xs" wrap>
          <Chip onChange={() => {}}>On a card</Chip>
          <Chip defaultSelected>Things that we saw at the old station</Chip>
        </Stack>
      </Card>
    </Stack>
  ),
};
