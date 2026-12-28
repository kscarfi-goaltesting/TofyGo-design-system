import { useState } from 'react';
import { textareaSizes } from '@ds/core';
import { Button, Grid, Stack, Textarea } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'textarea',
  title: 'Bileşenler/Form/Textarea',
  component: Textarea,
  args: { label: 'What did you see?', description: 'Two sentences are enough.', placeholder: 'I saw a…' },
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

const story = 'I saw a tall tower in the morning.\nA white cat sat next to it.';
const long = `${story}\n\nThen we walked to the river. There were two boats and a long bridge. We ate bread and cheese on the bridge.\n\nIn the evening the tower had lights. I counted ten windows. The cat was still there.\n\nWe said good night to the cat.`;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: story } };
export const NotYet: Story = { args: { defaultValue: 'I saw a tower.', status: 'not-yet', message: 'Add one more sentence.' } };
export const Correct: Story = { args: { defaultValue: story, status: 'correct', message: 'Your story has two sentences.' } };
export const WithLimit: Story = { args: { label: 'Note to the class', description: undefined, placeholder: undefined, maxLength: 80, defaultValue: 'Bring your passport on Friday.' }, parameters: { audience: 'adult' } };
export const Full: Story = { args: { maxLength: 60, defaultValue: 'I saw a tall tower. A small white cat sat next to the tower.' } };
/** Sekiz satırdan sonrası alanın içinde kayar. */
export const Long: Story = { args: { defaultValue: long } };
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: story } };
export const Disabled: Story = { args: { disabled: true, defaultValue: story } };

/** Butona basınca sonuç kutunun altından iner. Yazı değişince solar. */
export const Checking: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('I saw a tower.');
    const [checked, setChecked] = useState(false);
    const sentences = value.split('.').filter((part) => part.trim()).length;
    const result = sentences > 1 ? ({ status: 'correct', message: 'Your story has two sentences.' } as const) : ({ status: 'not-yet', message: 'Add one more sentence.' } as const);
    return (
      <Stack>
        <Textarea
          {...args}
          {...(checked && result)}
          value={value}
          onChange={(next) => {
            setValue(next);
            setChecked(false);
          }}
        />
        <Button onPress={() => setChecked(true)}>Check</Button>
      </Stack>
    );
  },
};

/** Boylar ve durumlar. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      {textareaSizes.map((size) => (
        <Textarea key={size} size={size} label={`Size ${size}`} placeholder="I saw a…" />
      ))}
      <Textarea label="One row, then it grows" minRows={1} placeholder="I saw a…" />
      <Textarea label="Filled" description="Two sentences are enough." defaultValue={story} />
      <Textarea label="Not yet" status="not-yet" message="Add one more sentence." defaultValue="I saw a tower." />
      <Textarea label="Correct" status="correct" message="Your story has two sentences." defaultValue={story} />
      <Textarea label="With a limit" optional maxLength={80} defaultValue="I saw a tall tower." />
      <Textarea label="Read only" readOnly defaultValue={story} />
      <Textarea label="Disabled" disabled defaultValue={story} />
      <AdultOnly>
        <Textarea label="Note to the class" status="danger" message="Write the note before you send it." />
      </AdultOnly>
    </Grid>
  ),
};
