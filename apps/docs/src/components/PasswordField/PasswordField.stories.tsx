import { useState } from 'react';
import { passwordFieldSizes } from '@ds/core';
import { Grid, PasswordField } from '@ds/ui';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const rulesOf = (text: string) => [
  { id: 'length', label: 'At least 10 letters', met: text.length >= 10 },
  { id: 'number', label: 'One number', met: /\d/.test(text) },
];

const meta = {
  id: 'password-field',
  title: 'Bileşenler/Form/PasswordField',
  component: PasswordField,
  args: { label: 'Password', defaultValue: 'example-text' },
  parameters: { audience: 'adult' },
} satisfies Meta<typeof PasswordField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Kurallar yazdıkça işaretlenir. */
export const NewPassword: Story = {
  args: { label: 'New password', purpose: 'new' },
  render: function Typing({ defaultValue: _, ...args }) {
    const [text, setText] = useState('two trains');
    return <PasswordField {...args} value={text} onChange={setText} rules={rulesOf(text)} />;
  },
};
/** Boylar, kurallar, sonuçlar, salt okunur ve kapalı hâller. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      {passwordFieldSizes.map((size) => (
        <PasswordField key={size} label={`Size ${size}`} size={size} defaultValue="example-text" />
      ))}
      <PasswordField label="New password" purpose="new" description="You use it only on the parent page." defaultValue="two trains" rules={rulesOf('two trains')} />
      <PasswordField label="Needs a change" status="danger" message="This is not your password. Try again." defaultValue="example" />
      <PasswordField label="Correct" status="correct" message="Your new password is ready." defaultValue="example-text" />
      <PasswordField label="Read only" readOnly defaultValue="example-text" />
      <PasswordField label="Disabled" disabled defaultValue="example-text" />
    </Grid>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
