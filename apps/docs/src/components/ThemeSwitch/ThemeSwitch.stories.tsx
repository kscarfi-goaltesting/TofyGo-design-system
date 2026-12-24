import { useState } from 'react';
import { switcherSizes, type ThemeChoice } from '@tofygo/core';
import { Stack, ThemeSwitch, type ThemeSwitchProps } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

function Live(props: Omit<ThemeSwitchProps, 'value' | 'onChange'>) {
  const [theme, setTheme] = useState<ThemeChoice>('auto');
  return <ThemeSwitch {...props} value={theme} onChange={setTheme} />;
}

const meta = {
  id: 'theme-switch',
  title: 'Bileşenler/Form/ThemeSwitch',
  component: ThemeSwitch,
  args: { value: 'auto', onChange: () => {} },
  render: ({ value: _value, onChange: _onChange, ...props }) => <Live {...props} />,
  parameters: { center: true, audience: 'adult' },
} satisfies Meta<typeof ThemeSwitch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Boylar. */
export const Overview: Story = {
  render: () => (
    <Stack>
      {switcherSizes.map((size) => (
        <Live key={size} size={size} label={`Size ${size}`} />
      ))}
    </Stack>
  ),
};
