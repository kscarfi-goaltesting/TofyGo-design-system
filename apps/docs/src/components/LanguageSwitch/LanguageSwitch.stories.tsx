import { useState } from 'react';
import { switcherSizes } from '@ds/core';
import { Grid, LanguageSwitch, Stack, type LanguageSwitchProps } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const two = [
  { code: 'en', name: 'English' },
  { code: 'tr', name: 'Türkçe' },
];
const many = [...two, { code: 'de', name: 'Deutsch' }, { code: 'es', name: 'Español' }, { code: 'fr', name: 'Français' }, { code: 'ar', name: 'العربية' }];

function Live(props: Omit<LanguageSwitchProps, 'value' | 'onChange'>) {
  const [code, setCode] = useState('en');
  return <LanguageSwitch {...props} value={code} onChange={setCode} />;
}

const meta = {
  id: 'language-switch',
  title: 'Bileşenler/Form/LanguageSwitch',
  component: LanguageSwitch,
  args: { languages: two, value: 'en', onChange: () => {} },
  render: ({ value: _value, onChange: _onChange, ...props }) => <Live {...props} />,
  parameters: { center: true, audience: 'adult' },
} satisfies Meta<typeof LanguageSwitch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Three: Story = { args: { languages: many.slice(0, 3) } };
/** Dört dilden sonra hepsi yan yana sığmaz, liste olur. */
export const Many: Story = { args: { languages: many } };

/** Hap: çevresindeki butonlar da hapsa. */
export const Pill: Story = { args: { shape: 'pill' } };

/** Boylar, iki hâl ve iki biçim. */
export const Overview: Story = {
  render: () => (
    <Stack>
      {switcherSizes.map((size) => (
        <Live key={size} size={size} label={`Size ${size}`} languages={two} />
      ))}
      <Live shape="pill" label="Pill" languages={two} />
      <Live label="Three languages" languages={many.slice(0, 3)} />
      <Grid itemWidth="md">
        {switcherSizes.map((size) => (
          <Live key={size} size={size} label={`Many, size ${size}`} languages={many} />
        ))}
      </Grid>
    </Stack>
  ),
};
