import { useState } from 'react';
import { controlSizes } from '@ds/core';
import { MailIcon, SearchIcon } from '@ds/icons';
import { Button, Grid, Stack, TextField } from '@ds/ui';
import { AdultOnly, ChildOnly } from '../../adult-only.tsx';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'text-field',
  title: 'Bileşenler/Form/TextField',
  component: TextField,
  args: { label: 'Email', description: 'We send one report a week.', placeholder: 'name@example.com', kind: 'email', icon: MailIcon },
  parameters: { audience: 'adult' },
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Danger: Story = { args: { status: 'danger', message: 'Add the part after the @ sign.', defaultValue: 'name@' } };
export const Correct: Story = { args: { status: 'correct', message: 'This address works.', defaultValue: 'name@example.com' } };
export const WithLimit: Story = { args: { label: 'Class name', kind: 'text', icon: undefined, description: undefined, placeholder: undefined, maxLength: 24, defaultValue: 'Blue Whales' } };
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: 'name@example.com' } };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'name@example.com' } };

/** Butona basınca sonuç kutunun altından iner. Yazı değişince solar. */
export const Checking: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('name@');
    const [checked, setChecked] = useState(false);
    const result = value.endsWith('@') ? ({ status: 'danger', message: 'Add the part after the @ sign.' } as const) : ({ status: 'correct', message: 'This address works.' } as const);
    return (
      <Stack>
        <TextField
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

/** Boylar, sonuçlar, sınır, salt okunur ve kapalı hâller. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      {controlSizes.filter((size) => size !== 'xs').map((size) => (
        <TextField key={size} size={size} label={`Size ${size}`} placeholder="Example" icon={size === 'md' ? SearchIcon : undefined} suffix={size === 'lg' ? 'words' : undefined} />
      ))}
      <TextField label="Needs a change" status="danger" message="Add the part after the @ sign." defaultValue="name@" />
      <TextField label="Correct" status="correct" message="This address works." defaultValue="name@example.com" />
      <TextField label="With a limit" optional maxLength={24} defaultValue="Blue Whales" description="Everyone in the class sees it." />
      <TextField label="Read only" readOnly defaultValue="name@example.com" />
      <TextField label="Disabled" disabled defaultValue="name@example.com" />
      <AdultOnly>
        <TextField size="xs" label="Size xs" placeholder="Example" />
      </AdultOnly>
      <ChildOnly>
        <TextField label="The word you hear" status="not-yet" message="Not yet. One letter is missing." defaultValue="brige" />
      </ChildOnly>
    </Grid>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
